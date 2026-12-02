// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the AP Art and Design Course and Exam
// Description (effective Fall 2026) in its own words.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const [A, B, C, D] = M.ROWS, P1 = M.DRAFTS[0], P2 = M.DRAFTS[1], EX = M.PLAN[M.EX_I];
const rules = row => `<ul>${row.gates.map((g, i) => `<li>${g.q.replace(/ AND /g, ' <b>and</b> ')} いいえなら<b>${g.no}</b>。${i === row.gates.length - 1 ? " はいなら<b>3</b>。" : ''}</li>`).join('')}</ul>`;
const fieldTable = `<table class="data"><tr><th>各画像の欄</th><th>制限</th><th>画像${M.EX_I + 1}(仮の例)</th></tr>${M.FIELDS.map(([n, max]) => `<tr><td>${n}</td><td>${max}文字</td><td>${M.EX_LEN[n]}</td></tr>`).join('')}<tr><td>サイズ(高さ × 幅 × 奥行き)</td><td>単位はin</td><td>${M.sizeStr(EX)}</td></tr></table>`;
const planTable = `<table class="data"><tr><th></th><th>画像(仮の例)</th><th>種類</th><th>サイズ</th></tr>${M.PLAN.map((p, i) => `<tr><td>${i + 1}</td><td>${p.what}</td><td>${p.kind}</td><td>${M.sizeStr(p)}</td></tr>`).join('')}</table>`;
const rowTable = `<table class="data"><tr><th>行</th><th>基準</th><th>技能</th><th>配点</th><th>得点</th></tr>${M.ROWS.map(r => `<tr><td>${r.key}</td><td>${r.name}</td><td>${r.skills}</td><td>${pc(r.weight)}</td><td>1–3</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第5章", title: "Sustained Investigation", sub: "練習、実験、修正を採点する",
    body: `
      <p class="lede">AP 3-D Art and Designの得点の大きい方の半分は、素材を使った1つの長い研究です。自分で決めた1つの問いに導かれた${M.N_IMAGES}枚の画像で示します。</p>
      ${q("Sustained Investigation is work united by a single guiding inquiry. It involves practice, experimentation, and revision using materials, processes, and ideas.", "CED、Sustained Investigationのセクション")}
      <p>筆記試験はありません。ポートフォリオは2つのセクションからなり、<b>Sustained Investigation</b>は総得点の${pc(M.SHARE.si)}、<b>Selected Works</b>は${pc(M.SHARE.sw)}です(第6章)。Sustained Investigationでは「15 digital images of works of art and process documentation that demonstrate sustained investigation through practice, experimentation, and revision.」の提出が求められます。</p>
      <p>図では、架空の探究の${M.N_IMAGES}枚の画像が1枚ずつ掛かり、赤い糸、つまり探究がそのすべてを貫いています。完成した作品もあれば、制作過程の記録(青いカード:試作やスケッチ)もあり、2枚はクローズアップのディテールです。</p>
      <p>この章では、画像ごとに何を提出し何を書くか、<b>練習</b>・<b>実験</b>・<b>修正</b>とは何か、画像をどう並べるか、2つの記述プロンプト、4つのルーブリックの行とその判定ルール、そして作者性とAIのルールを扱います。</p>
      <p>制作は1学年より長くかかってもかまいません。CEDには「portfolio works may be produced in art classes or on the student’s own time and may cover a period of time longer than a single school year.」とあります。</p>`,
    cam: { target: [ST.wall, 6.6, 0], az: -3, el: 4, dist: 84 }, lit: 'thread', look: {}, scene: 'wall',
    fig: "15枚の画像、一つの問い",
  },
  {
    kicker: "SI", title: "提出するものと、画像ごとに書くこと", sub: "15枚の画像、材料、技法、デジタルツール、サイズ、出典の明記",
    body: `
      <p class="lede">AP 3-D Art and DesignのSustained Investigationでは、次のことを示す${M.N_IMAGES}枚のデジタル画像を提出します。</p>
      <ul>
        <li>練習、実験、修正を通じたSustained Investigation</li>
        <li>材料、技法、アイデアのSustained Investigation</li>
        <li>材料、技法、アイデアの統合</li>
        <li>立体の技能</li>
      </ul>
      <p><b>画像ごと</b>に5つの欄を書きます。字数制限にはスペースも含まれます。図では、架空の探究の画像${M.EX_I + 1}についてこれらの欄を埋め、作品を3本の赤い棒で測っています。</p>
      ${fieldTable}
      <p>最も広い余地があるのは技法の欄で、ここでは${M.FIELDS[1][1]}文字、Selected Worksでは${M.SW_PROCESSES}文字です。何をどの順にしたかを、必要なら数字(部品の数、角度)を添えて書きましょう。</p>
      ${q("For images that document process or show detail, students should enter “N/A” for size … For digital and virtual work, students should enter the size of the intended visual display.", "CED、AP 3-D Art and Designポートフォリオ試験")}
      <p>既存の出典資料を使った場合は、該当する文章の欄でその出典を特定し、明記しなければなりません。CEDはさらに「Documentation should make clear the student’s role in developing, manipulating, and transforming materials and processes throughout the investigation.」と求めています。</p>`,
    cam: { target: [ST.fields + 0.5, 3.8, 0], az: -8, el: 8, dist: 60 }, lit: 'card', look: {}, scene: 'fields',
    fig: "画像ごとに5つの欄",
  },
  {
    kicker: '5.2', title: "演習", sub: "同じ材料、技法、アイデアを何度も繰り返す",
    body: `
      <p class="lede">The first of the three activities the whole section is scored on.</p>
      ${q("Practice is repeatedly using a material, process, or idea over a period of time. Practice should support learning and development.", 'CED')}
      <p>In the figure, a made-up student builds the same coil vessel ${M.WOB.length} times, ${M.COILS} coils each. The newest attempt is red. The coils wander less each time: about ±${M.WOB[0]} mm on the first attempt, ±${M.WOB[M.WOB.length - 1]} mm on the last.</p>
      <p>Practice in 3-D work looks like this: the same joint glued ten times until it holds, a run of cylinders thrown on the wheel, a weld bead laid over and over. On its own it can look like repetition. What makes it evidence is <b>visible change</b>: line the attempts up so a viewer can see the skill develop.</p>
      <p>The CED lists what practice, experimentation and revision can do: ‘Develop understanding of and skills using particular components’, ‘Lead to refinement, distillation, elaboration, and discovery’, and ‘Guide and further investigation, leading to discovery, transformation, and in-depth exploration’.</p>`,
    cam: { target: [ST.practice, 2.4, 0], az: -6, el: 14, dist: 66 }, lit: 'attempt', look: {}, scene: 'practice',
    fig: "同じ器を5回",
  },
  {
    kicker: '5.3', title: "実験", sub: "もし…したら?",
    body: `
      <p class="lede">練習は繰り返すこと、実験は何かを変えて何が起きるかを確かめることです。</p>
      ${q("Experimentation is testing a material, process, or idea. An experiment can begin with a question as simple as <i>What if . . . ?</i> Experimenting involves trying something different. Results can be surprising, sparking new ways of thinking about and using components.", 'CED')}
      <p>図では、単純に積み重ねた形が3通りに試され、青いコピー(対照)はそのまま残ります。</p>
      <ul>${M.TESTS.map(t => `<li><b>${t.q}</b>${t.key === 'layer' ? " 層が離れ、形は宙に浮く面の集まりになる。" : t.key === 'void' ? " 栓が抜けて、占めない空間が量塊を貫く。" : ` 各層は少しずつ多く回り、上端では${t.deg}°になって、ブロックはひねりになる。`}</li>`).join('')}</ul>
      <p>できるだけ一度に1つだけ変えると、結果の原因がわかります。失敗してもテストは残しましょう。失敗が新しい方向につながれば、強い視覚的な根拠になります。立体作品の実験では、材料(同じ形を粘土、針金、厚紙で)、技法(組み立てではなく彫る)、アイデア(同じ形を人間のスケールで)を試します。</p>`,
    cam: { target: [ST.experiment + 0.2, 2.6, 0], az: -6, el: 14, dist: 66 }, lit: 'tests', look: {}, scene: 'experiment',
    fig: "もし…したら?",
  },
  {
    kicker: '5.4', title: "見直し", sub: "現状と望ましい状態を一致させる",
    body: `
      <p class="lede">Revision is the third activity: changing a work, or an idea, after looking hard at it.</p>
      ${q("Practice and experimentation often include revision to modify, clarify, or reimagine works and ideas. Revision can be spontaneous, quick changes made during the working process. Revision can be methodical, complex, substantial changes made after stopping to evaluate work. Revision is often based on bringing together actual and desired states of work. It can include consideration of relationships of materials, processes, and ideas.", 'CED')}
      <p>In the figure, the red stack is the <b>actual state</b> of a work: it leans. The blue ghost is the <b>desired state</b>: the same blocks balanced. First come three <b>spontaneous</b> revisions, small nudges made while working, each closing about ${pc(M.QUICK)} of the gap. Then the work stops to be evaluated, and one <b>methodical</b> revision, a substantial change, brings the two together.</p>
      <p>To show revision in the portfolio, show both states: the version before and the version after, or a process image of the change being made. The CED adds that ‘Feedback on practice, experimentation, and revision can provide insight about the effects of those activities’: a critique is often what starts a methodical revision.</p>`,
    cam: { target: [ST.revise, 3.2, 0], az: -8, el: 10, dist: 46 }, lit: 'actual', look: {}, scene: 'revise',
    fig: "現状、そして望ましい状態",
  },
  {
    kicker: '5.5', title: "15枚の画像を通して探究がどう展開するか", sub: "順序、制作過程の記録、ディテール",
    body: `
      <p class="lede">The ${M.N_IMAGES} images are read together, so their order is part of the argument.</p>
      ${q("There is no required order; images should be presented to best demonstrate sustained investigation through practice, experimentation, and revision using materials, processes, and ideas.", "CED、Sustained Investigationのセクションについての追加情報")}
      <p>In the figure, the made-up investigation is laid out in the studio in the order it is submitted: ${M.COUNT.work} works, ${M.COUNT.process} process images (blue) and ${M.COUNT.detail} details (ink lenses). The column grows, twists, leans, is rebalanced and finally hangs from a single wire.</p>
      ${planTable}
      <ul>
        <li><b>Process documentation</b> ‘may include any studies or exploratory materials the student used, provided they clearly demonstrate the student’s authorship and development of ideas, materials, and processes.’ The rubric reads it with the same criteria as finished works.</li>
        <li><b>Details</b> ‘should be submitted only when it is important to see a close-up view of a work as evidence of practice, experimentation, and revision or of skillful synthesis of materials, processes, and ideas.’ Here: the creases, and where the column meets its base.</li>
      </ul>
      <p>The CED says documentation ‘should include visual evidence of practice, experimentation, and revision and of their effects.’ A sequence that shows cause and then effect (the load test, then the stronger column) does that.</p>`,
    cam: { target: [ST.path, 2.6, 0], az: -2, el: 16, dist: 100 }, lit: 'cursor', look: {}, scene: 'path',
    fig: "順に追う探究",
  },
  {
    kicker: '5.6', title: "記述プロンプト1:探究", sub: `スペースを含めて${M.PROMPT_MAX}文字`,
    body: `
      <p class="lede">The first of two written responses for the whole section. It feeds row A of the rubric.</p>
      ${q("Identify the inquiry that guided your sustained investigation. Explain how you used tools, research, and experimentation (including digital or AI-assisted ideation, if applicable) to develop and refine this inquiry. If AI tools were used, describe how they expanded your questioning, reflection, or conceptual understanding, not how they generated outcomes. (850 characters maximum, including spaces)", "CED、記述プロンプト1")}
      <p>The rubric defines <b>inquiry</b> as ‘the intentional process of questioning to guide exploration and discovery over time’, and a <b>theme</b> as ‘the subject of a body of work’. A theme (‘nature’, ‘my family’) is not an inquiry. The made-up investigation’s inquiry is a question you can only answer by making things:</p>
      ${q(M.INQUIRY, "探究の例(仮の例)")}
      <p>The CED suggests you ‘Reflect on the questions or inquiry that were initially formulated, and on how they changed as the sustained investigation took place’ and ‘Use clear, concise words to identify questions or inquiry that guided the work’. The CED notes the inquiry ‘is typically formulated at the beginning of portfolio development’ and based on ‘their own experiences and ideas’.</p>
      <p>In the figure (red meter, one block per ${M.CELL} characters): a first draft of ${P1.draft} characters is ${P1.draft - M.PROMPT_MAX} over the limit, and is cut to ${P1.final}.</p>`,
    cam: { target: [ST.writing, 3.6, 0], az: -4, el: 8, dist: 58 }, lit: 'prompt1', look: {}, scene: 'writing',
    fig: "プロンプト1、収まるよう切り詰める",
  },
  {
    kicker: '5.7', title: "記述プロンプト2:どう展開したか", sub: `スペースを含めて${M.PROMPT_MAX}文字`,
    body: `
      <p class="lede">The second response explains the development the images show. It feeds row B.</p>
      ${q("Describe ways your sustained investigation developed through practice, experimentation, and revision. Include how you may have used digital tools or AI for ideation, research, experimentation, or revision to support your creative process. Describe how your reflection and decision-making guided these tools, emphasizing authorship and ethical use. (850 characters maximum, including spaces)", "CED、記述プロンプト2")}
      <p>The CED gives a plan for it:</p>
      ${q("Consider writing about what was done, how it was done (practice, experimentation, and revision in relation to questions), and why it was done (to conduct a sustained investigation through art and design)", 'CED')}
      <ul>
        <li>Name the activity: which images are practice, which experiments, which revisions.</li>
        <li>Point at the images by number, so the writing and the visual evidence meet (‘Consider connections between the words within the description and visual evidence’).</li>
        <li>If you used digital tools or AI, say what you decided, not what the tool made.</li>
      </ul>
      <p>‘Responses are not evaluated for correct spelling, grammar, or punctuation.’ They are evaluated for whether they are related to the images and address the prompt.</p>
      <p>In the figure (blue meter): a draft of ${P2.draft} characters, ${P2.draft - M.PROMPT_MAX} over, revised to ${P2.final}.</p>`,
    cam: { target: [ST.writing, 3.0, 0], az: 4, el: 8, dist: 58 }, lit: 'prompt2', look: {}, scene: 'writing',
    fig: "プロンプト2、収まるよう切り詰める",
  },
  {
    kicker: "SI", title: "行A：問い", sub: `セクションの${pc(A.weight)}、文章と視覚的な根拠`,
    body: `
      <p class="lede">行Aは、本物の探究があるか、それが作品に表れているかを問います。</p>
      <table class="data"><tr><th>1</th><th>2</th><th>3</th></tr><tr><td>Written evidence does not identify an inquiry.</td><td>Written evidence identifies an inquiry AND Visual evidence demonstrates exploration of the inquiry.</td><td>Written evidence identifies an inquiry, AND Visual evidence demonstrates the inquiry, AND The inquiry guides the development of the sustained investigation.</td></tr></table>
      <p>プロンプト1のあとに順に読む判定ルールです。</p>
      ${rules(A)}
      ${q("テーマやトピックを挙げているだけの問いや文は、問いではない。", "CED、行Aの判定ルール")}
      <p>図では、ルーブリックの各行は関門の並ぶレーンで、判定ルール1つにつき関門が1つあります。架空のポートフォリオ(赤)がレーンを歩き、最初の「いいえ」で関門に棒が下り、ポートフォリオはそのルールの得点になります。3つのポートフォリオが順に走り、1、2、3で終わります。</p>
      <p>「Guides」には独自の定義があります。「the inquiry leads the process of making works of art and design through directed experimentation, compositional choices, material decisions, or conceptual deepening resulting in visible change」。画像全体にわたる目に見える変化が、2を3に押し上げます。</p>`,
    cam: { target: [ST.rubric, 8.8, 0], az: -3, el: 6, dist: 76 }, lit: 'rowA', look: {}, scene: 'rubric',
    fig: "行A:関門",
  },
  {
    kicker: "SI", title: "行B:練習、実験、修正", sub: `セクションの${pc(B.weight)}、文章と視覚的な根拠`,
    body: `
      <p class="lede">行Bは展開そのものを採点します。まず画像、次にプロンプト2です。</p>
      <table class="data"><tr><th>1</th><th>2</th><th>3</th></tr><tr><td>Visual evidence of practice, experimentation, and revision does not relate to a sustained investigation.</td><td>Visual and written evidence of practice, experimentation, and revision relates to a sustained investigation.</td><td>Visual evidence of practice, experimentation, and revision demonstrates development of the sustained investigation. AND Written evidence describes ways the sustained investigation developed through practice, experimentation, and revision.</td></tr></table>
      <p>判定ルールです。</p>
      ${rules(B)}
      <p>視覚的な根拠も文章による根拠も、2回確認されます。探究に関係しない文章は、画像が優れていても行を1に留めます。3には、展開を示す画像と、それを述べる文章の両方が必要です。</p>
      <p>展開(development)は「the furthering or advancing of an inquiry in a sustained investigation (through in-depth exploration of materials, processes, and ideas)」です。まったく変わらない15点の優れた作品では、それは示せません。</p>`,
    cam: { target: [ST.rubric, 7.6, 0], az: -3, el: 6, dist: 76 }, lit: 'rowB', look: {}, scene: 'rubric',
    fig: "行B:関門",
  },
  {
    kicker: "SI", title: "行CとD:統合と3-Dの技能", sub: `セクションの${pc(C.weight)}と${pc(D.weight)}、視覚的な根拠`,
    body: `
      <p class="lede">最後の2つの行は画像から読まれます。</p>
      <p><b>行C:材料、技法、アイデア。</b>1:「Little to no evidence of visual relationships among materials, processes, and ideas.」2:「Visual relationships among materials, processes, and ideas are evident.」3:「Visual relationships among materials, processes, and ideas are evident and demonstrate synthesis.」</p>
      ${rules(C)}
      ${q("In this row, written evidence is not scored but reading student responses may inform the evidence of visual relationships.", "CED、行Cの判定ルール")}
      <p><b>統合(synthesis)</b>は「the integration of materials, processes, and ideas as demonstrated through intentional student decisions and manipulation into a unified result.」です。例では、折る技法、紙、そして重さのなさというアイデアがすべて同じ方向を向いています。</p>
      <p><b>行D:3-Dの技能。</b>1:「Visual evidence of rudimentary and moderate」の技能、2:「moderate and good」、3:「good and advanced」。ルーブリック自身の言葉では、rudimentaryは「emerging or undeveloped」、moderateは「adequate」、goodは「proficient」、advancedは「highly developed」です。</p>
      ${rules(D)}
      <p>3-Dの技能とは「the application of three-dimensional elements and principles」で、第1章と第2章で扱った一覧です。図では、行CとDがそれぞれのポートフォリオをそれぞれの関門に通します。</p>`,
    cam: { target: [ST.rubric, 5.0, 0], az: -3, el: 6, dist: 76 }, lit: 'rowC', look: {}, scene: 'rubric',
    fig: "行CとD",
  },
  {
    kicker: "SI", title: "4つの行をまとめて", sub: "各行を1~3で個別に採点し、重みをかける",
    body: `
      <p class="lede">採点者は各行を別々に採点します。4つの得点が一致するとは限りません。</p>
      ${q("When applying the rubric, score each row independently using the rubric criteria, decision rules, and the preponderance of evidence.", "CED、Sustained Investigationのルーブリック、採点の一般的な注意")}
      <ul>
        <li>「Portfolios may include both finished works and process documentation; evaluate all images using the same criteria.」</li>
        <li>「Begin with score point 1 and apply decision rules as written.」</li>
        <li>「Scores may differ across rows.」</li>
      </ul>
      <p>各行の重みは同じではありません。「The final score for the Sustained Investigation section is calculated based on the relative weight of each of the four scoring criteria」。</p>
      ${rowTable}
      <p>行BとCを合わせると${pc(B.weight + C.weight)}で、展開と統合は、探究の文や技能だけよりも重みがあります。図では4つのレーンが同時に走り、同じポートフォリオが行ごとに違う得点になることもあります。</p>
      <p>行の得点とSelected Worksの得点が、1~5の最終的なAPのスコアにどう換算されるかはCollege Boardが公表していないので、ここでは換算を示しません。</p>`,
    cam: { target: [ST.rubric, 6.8, 0], az: 0, el: 4, dist: 82 }, lit: 'sheet', look: {}, scene: 'rubric',
    fig: "4つの行、4つの得点",
  },
  {
    kicker: "SI", title: "作者性とAIの方針", sub: "許されること、許されないこと、明記すべきこと",
    body: `
      <p class="lede">2026年秋から、ルーブリックはAIを使ってよい場面と使えない場面を明記しています。</p>
      <p><b>許されること</b></p>
      <ul>
        <li>「Generative AI may be used in the early stages of the artistic process (e.g., research, ideation, practice, experimentation, and revision).」</li>
        <li>「Non-generative AI may be used to edit student-authored images in all stages of the artistic process.」</li>
      </ul>
      <p><b>許されないこと</b></p>
      <ul>
        <li>「Use of generative AI tools to create final submitted artwork is prohibited.」</li>
        <li>編集ソフトに組み込まれた生成AI機能も、最終的に提出する作品では禁止です。新しい内容を生成したり挿入したりする機能はすべて生成AIとみなされます。</li>
      </ul>
      <p>図では、生成ツール(青)が初期段階を順に訪れますが、生徒だけが作る最終作品(赤)の手前で止められます。</p>
      <p><b>明記と説明。</b>「Any use of preexisting source material—including imagery generated by tools or systems—must be cited.」2つのプロンプトはどちらもAIをどう使ったかを問います。「AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.」最終作品に生成AIの画像があると、採点者は「do not credit it as evidence and score only the student-authored portions of the images」とし、「Process documentation alone does not establish authorship of the images」とされています。</p>
      <p>提出時には、次の内容を証明します。</p>
      ${q("私は、このポートフォリオのすべての作品が自分で制作したものであり、これらの画像が実際の作品を正確に表していることを、ここに宣言します。", "CED、AP Art and Design Student Artistic Integrity Agreement")}
      <p>同じ作品を複数のAP Art and Design Portfolio Examに提出することはできません。最終的に提出する作品に生成AIツールを使うことは、College Boardがスコアを取り消すことがある違反の1つです。</p>`,
    cam: { target: [ST.ai, 4.8, 0], az: -4, el: 10, dist: 74 }, lit: 'final', look: {}, scene: 'ai',
    fig: "AIは過程に、作品には使わない",
  },
  {
    kicker: "SI", title: "Sustained Investigation を1ページで", sub: "作るもの、書くもの、確かめること",
    body: `
      <p class="lede">${M.N_IMAGES}枚の画像、${M.PROMPT_MAX}文字の2つのプロンプト、4つの行で、ポートフォリオの${pc(M.SHARE.si)}です。</p>
      <ul>
        <li><b>探究</b>:材料、技法、アイデアについての、作ってみなければ答えられない問い。テーマではありません。ふつうは最初に決め、進めながら磨きます。</li>
        <li><b>練習</b>(繰り返す)、<b>実験</b>(もし…したら?)、<b>修正</b>(自発的または計画的、現状から望ましい状態へ):3つとも目に見えるようにします。</li>
        <li><b>画像</b>:作品と制作過程の記録を、展開が最もよく伝わる順に。ディテールはクローズアップが根拠になるときだけ。</li>
        <li><b>画像ごと</b>:材料${M.FIELDS[0][1]}、技法${M.FIELDS[1][1]}、デジタルツール${M.FIELDS[2][1]}、出典の明記${M.FIELDS[3][1]}文字。サイズは高さ × 幅 × 奥行き(in)、制作過程とディテールの画像はN/A。</li>
        <li><b>プロンプト1</b>は探究を特定し(行A)、<b>プロンプト2</b>は展開を述べます(行B)。</li>
        <li><b>ルーブリック</b>:A ${pc(A.weight)}、B ${pc(B.weight)}、C ${pc(C.weight)}、D ${pc(D.weight)}。各行は1~3で、得点1から始めて個別に採点されます。</li>
        <li><b>作者性</b>:最終作品に生成AIは使わない。既存の素材はAIの画像も含めてすべて明記し、目に見えて変える。</li>
      </ul>
      <p>作品は毎年8月に開くAP Digital Portfolioからアップロードします。1点ずつ、よい光で、ピントを合わせ、無地の背景で撮影しましょう。CEDは「unclear, out of focus, lacking in contrast and detail, distorted, too light or dark, incomplete, ambiguous, and/or include distracting backgrounds do not support success」と警告しています。2027年の期限は${M.DEADLINE}です。</p>`,
    cam: { target: [ST.wall, 6.6, 0], az: 3, el: 4, dist: 84 }, lit: 'images', look: {}, scene: 'wall',
    fig: "探究の全体",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const wallK = s => M.wallCount(M.U(s, 'wall'));
const rub = (s, row) => { const { k, u } = M.rubAt(s); return M.tokenAt(row, k, u); };
const rowPlate = row => ({ text: `行${row.key}、${row.name}:判定ルール1つにつき関門が1つ。最初の「いいえ」でポートフォリオはそのルールの得点になり、すべての関門を通れば3。`, facts: s => { const t = rub(s, row); return [['weight', pc(row.weight)], ['skills', row.skills], ["このポートフォリオ", t.drop > 0.9 ? `${t.sc}` : "ルールを順に歩く"]]; } });
export const PLATES = {
  wall: { text: "Sustained Investigationのセクション:15枚のデジタル画像をまとめて読む。", facts: () => [['images', `${M.N_IMAGES}`], ["ポートフォリオに占める割合", pc(M.SHARE.si)], ['prompts', `2つ、各${M.PROMPT_MAX}文字`]] },
  images: { text: "架空の探究の画像:作品、制作過程の記録(青いカード)、ディテール(インクのレンズ)。", facts: s => [["ここまでの枚数", `${wallK(s)} of ${M.N_IMAGES}`], ['works', `${M.COUNT.work}`], ['process', `${M.COUNT.process}`], ['details', `${M.COUNT.detail}`]] },
  thread: { text: "探究:探究全体をまとめる1つの導きの問い。ここではすべての画像を貫く糸として描いている。", facts: () => [["探究(仮の例)", M.INQUIRY]] },
  work: { text: `例の画像${M.EX_I + 1}:${EX.what}。`, facts: () => [['size', M.sizeStr(EX)], ['materials', M.EXAMPLE['Materials used']]] },
  size: { text: "サイズ:高さ × 幅 × 奥行き、単位はin。制作過程とディテールの画像は「N/A」。デジタルまたは仮想の作品は、意図した展示のサイズ。", facts: () => [["高 × 幅 × 奥", M.sizeStr(EX)]] },
  card: { text: "各画像の文章の欄と、その制限(スペースを含む文字数)。", facts: s => { const w = M.fieldsU(M.U(s, 'fields')); return M.FIELDS.map(([n, max]) => [n, `${Math.round(M.EX_LEN[n] * w)} / ${max}`]); } },
  attempts: { text: "同じコイル状の器の、これまでの試み:練習の記録。", facts: () => [["ぶれ、最初から最後まで", M.WOB.map(w => `±${w}`).join(', ') + ' mm']] },
  attempt: { text: 'The attempt being built now. Practice is repeatedly using a material, process or idea over time.', facts: s => { const a = M.pracAt(M.U(s, 'practice')); return [['attempt', `${a.k + 1} of ${M.WOB.length}`], ['coils', `${a.coils} of ${M.COILS}`], ['wobble', `±${M.WOB[a.k]} mm`]]; } },
  control: { text: "対照:形を変えずに残し、各テストを出発点と比べられるようにする。", facts: () => [['layers', '6']] },
  tests: { text: 'Three experiments, each testing one change.', facts: s => [['now', M.TESTS[M.testAt(s).k].q]] },
  actual: { text: 'The actual state of the work, being revised toward the desired state.', facts: s => { const u = M.U(s, 'revise'); return [['now', M.reviseStep(u)], ['gap', pc(M.gapOf(u))]]; } },
  desired: { text: "望ましい状態:作品がこうありたい姿。修正は現状と望ましい状態を一致させる。", facts: () => [["素早い変更", `それぞれ差の${pc(M.QUICK)}を縮める`]] },
  floor: { text: "提出する順に並べた、探究の例。決まった順序はない。", facts: () => [['images', `${M.N_IMAGES}`]] },
  works: { text: "作品:柱は大きくなり、ひねられ、傾き、釣り合いを直され、最後に1本の針金から吊るされる。", facts: () => [['works', `${M.COUNT.work}`], ['largest', M.sizeStr(M.PLAN[M.N_IMAGES - 1])]] },
  process: { text: "制作過程の記録:作品がどう展開したか、誰が作ったかを示す試作、スケッチ、習作。", facts: () => [['images', `${M.COUNT.process}`], ['size', 'N/A']] },
  details: { text: "ディテール:クローズアップ。近くで見ること自体が根拠になる場合だけ使う。", facts: () => [['images', `${M.COUNT.detail}`], ['size', 'N/A']] },
  cursor: { text: "いま見ている画像。順に歩いている。", facts: s => { const p = M.PLAN[M.pathAt(M.U(s, 'path'))]; return [['image', p.what], ['kind', p.kind], ['size', M.sizeStr(p)]]; } },
  prompt1: { text: "記述プロンプト1:探究と、それをどう展開し磨いたかを特定する。1ブロック=50文字。", facts: s => [['now', `${M.charsAt(P1, M.U(s, 'writing'))} characters`], ["初稿 → 最終稿", `${P1.draft} → ${P1.final}`]] },
  prompt2: { text: "記述プロンプト2:練習、実験、修正を通じて探究がどう展開したか。", facts: s => [['now', `${M.charsAt(P2, M.U(s, 'writing'))} characters`], ["初稿 → 最終稿", `${P2.draft} → ${P2.final}`]] },
  limit: { text: "各プロンプトの制限(スペースを含む)。それを超えたインクのブロックは収まらない。", facts: () => [['limit', `${M.PROMPT_MAX} characters`]] },
  sheet: { text: "Sustained Investigationのルーブリック:4つの行を1~3で個別に採点し、重みをかけてセクションの得点にする。", facts: () => M.ROWS.map(r => [`${r.key} ${r.name}`, pc(r.weight)]) },
  rowA: rowPlate(A), rowB: rowPlate(B), rowC: rowPlate(C), rowD: rowPlate(D),
  stages: { text: "初期段階。生成AIを使ってよい(明記と説明は必要)。", facts: () => [['stages', M.STAGES.join(', ')]] },
  final: { text: "最終的に提出する作品:生徒自身が作る。編集ツール内の機能であっても、生成AIが作ってはならない。", facts: () => [['attestation', "すべて自分で作った作品"]] },
  barrier: { text: "ルール:最終的に提出する作品を生成AIツールで作ることは禁止されている。", facts: () => [["見つかった場合", "評価されない。生徒自身が作った部分だけが採点される"]] },
  genai: { text: "生成AIツール。初期段階を順に訪れる。", facts: s => { const k = M.aiAt(s).k; return [['now', k < M.STAGES.length ? `${M.STAGES[k]}:可` : "最終作品:不可"]]; } },
};
