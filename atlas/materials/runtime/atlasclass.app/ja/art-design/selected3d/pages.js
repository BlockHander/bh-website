// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the Course and Exam Description's own words.
import * as M from './model.js';
import { ST } from './world.js';

// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const CED = "AP Art and Design CED (2026)";
const F = k => M.FIELDS.find(f => f.key === k);
const fieldTable = `<table class="data"><tr><th>作品ごと</th><th>上限</th></tr>${M.FIELDS.map(f => `<tr><td>${f.name}</td><td>${f.max}</td></tr>`).join('')}<tr><td>5つの欄すべて</td><td>${M.PER_WORK}</td></tr></table>`;
const exTable = `<table class="data"><tr><th>欄</th><th>仮の記入例</th><th>使用</th></tr>${M.FIELDS.map(f => `<tr><td>${f.name}</td><td>${M.EXAMPLE[f.key]}</td><td>${M.LEN[f.key]} / ${f.max}</td></tr>`).join('')}</table>`;
const rubricTable = `<table class="data"><tr><th></th><th>B. 技能</th><th>C. 素材、技法、アイデア</th></tr>${M.RUBRIC.map(r => `<tr><td>${r.pt}</td><td>${r.skill}</td><td>${r.rel}</td></tr>`).join('')}</table>`;
const TP = M.TWIG.plain, TS = M.TWIG.specific;
const deg = d => `${Math.round(d)}°`;

export const PAGES = [
  {
    kicker: "第6章", title: "Selected Works と作品の提示", sub: "2つの視点、統合、文章による証拠",
    body: `
      <p class="lede">Selected Worksの部分は、AP 3-D Art and Designのポートフォリオ得点の${M.pc(M.SW.weight)}です。完成作品${M.SW.works}点を、それぞれ${M.SW.views}つの視点から撮影し、画像は全部で${M.IMAGES}枚になります。</p>
      ${q("This section of the AP Art and Design Portfolio Exams offers students the opportunity to make and present final works of art and design with minimal constraints. Each work is expected to demonstrate skillful synthesis of materials, processes, and ideas.", `${CED}、Selected Works Section`)}
      <p>Sustained Investigation（${M.pc(M.SI.weight)}、画像${M.SI.images}枚、第5章）が1つの探究から育った一連の作品を見せるのに対し、Selected Worksは最もよく仕上がった作品を見せます。図では、カメラが5つの架空の作品を順に2つの視点から撮り、${M.IMAGES}枚の画像がボードを埋めていきます。上が視点1（赤）、下が視点2（青）です。</p>
      <p>作品ごとに、短い5つの欄も書きます。視覚的に明らかなアイデア、素材、技法、使ったデジタルツール、画像の出典です。5つの作品はまとめて、1つのルーブリックで1から5まで総合的に採点されます。</p>
      <p>この章は、作業する順に進みます。5点を選ぶこと、それぞれを2つの視点から撮ること、きれいに撮影すること、欄を書くこと、統合とは何か、ルーブリックと判定ルールのしくみ、芸術的誠実さ、そして提出です。</p>`,
    cam: { target: [ST.shelf, 4.6, 0], az: -6, el: 10, dist: 72 }, lit: 'camera', look: {}, scene: 'shelf',
    fig: "5つの作品、それぞれ2つの視点",
  },
  {
    kicker: "SW", title: "5つを選ぶ", sub: "関連している、関連していない、または両方",
    body: `
      <p class="lede">統合と3-Dの技能を最もよく示す作品を五つ選びます。五つが互いに属し合っている必要はありません。</p>
      ${q("Students should carefully select works that best demonstrate their skillful synthesis of materials, processes, and ideas. The submission can be a group of related works, unrelated works, or a combination of related and unrelated works. These works may also be submitted in the Sustained Investigation section, but they don’t have to be.", `${CED}、Selected Works Section`)}
      <p>図は三つのパターンを順に見せます。ねじれた一つの立体（赤）の五つのバリエーション、共通点のない五つの作品、そして同じまとまりの三つと別の二つです。青いタグは、Sustained Investigationにも使われている作品を示します。使ってもよいですが、必須ではありません。</p>
      <ul>
        <li><b>どんな素材でもよい。</b>‘There is no preferred (or unacceptable) material, process, idea, style, or content as long as the work is the student’s original creation.’ CEDは、具象または非具象の彫刻、建築模型、金工、陶芸、ガラス工芸、インスタレーション、パフォーマンス、アッサンブラージュ、3-Dの布や繊維の作品を例に挙げています。映像や映画から取った静止画も認められます。</li>
        <li><b>まず3-Dの技能。</b>3-Dのポートフォリオには関連するドローイング（彫刻のコンセプト画、平面図）を入れてもかまいませんが、この部分についてCEDは、ポートフォリオは ‘are more likely to be successful if divergent forms demonstrate synthesis of materials, processes, and ideas using skills related to the designated portfolio type.’ と述べています。</li>
        <li><b>ルーブリックに合わせて選ぶ。</b>弱い作品が一つあると、総合得点が下がります。いちばん好きな五つや、いちばん長く取り組んだ五つではなく、素材、技法、アイデアが最もはっきり結びつき、制作が最も優れている五つを選びましょう。</li>
      </ul>`,
    cam: { target: [ST.choose, 2.0, 0], az: -8, el: 14, dist: 50 }, lit: 'family', look: {}, scene: 'choose',
    fig: "関連している、関連していない、または両方",
  },
  {
    kicker: "SW", title: "各作品の2つの視点", sub: "丸彫りの立体を1枚の写真では見せられない理由",
    body: `
      <p class="lede">A drawing can be read from one side; a sculpture cannot. That is why the 3-D portfolio asks for ‘digital images of two views each of five works (10 images total)’.</p>
      <p>The figure’s invented work hides most of itself. From view 1 (red), square to the front, you see a flat plane and nothing else. The sphere and the arm behind it exist only for a viewer who walks around.</p>
      <p>View 2 (blue) swings around the work. At ${deg(M.VIEW.near)} from view 1 it is almost the same picture: a face turned ${deg(M.VIEW.near)} from the camera shows only sin ${deg(M.VIEW.near)} ≈ ${M.pc(M.sideShare(M.VIEW.near))} of its true depth. At ${deg(M.VIEW.far)}, the side shows ${M.pc(M.sideShare(M.VIEW.far))} of its depth, and the hidden parts appear.</p>
      <ul>
        <li><b>Pick views that add information.</b> The second view should show what the first cannot: depth, the back, a void, how the parts join. Views about a quarter turn apart usually do this; a work whose back is its point may need views nearer 180° apart.</li>
        <li><b>Show the whole work in each view.</b> A close-up of a detail (the grey camera) is not a second view of the work: it uses up an image and shows less of the form.</li>
        <li><b>Think like the viewer.</b> Presenting is part of the work: ‘The artist or designer has the power to affect how materials, processes, and ideas within a work are perceived, based on decisions they make about how they present or display the work’.</li>
      </ul>`,
    cam: { target: [ST.views, 2.0, 2.0], az: 34, el: 30, dist: 46 }, lit: 'view2', look: {}, scene: 'views',
    fig: "視点2は作品のまわりを回る",
  },
  {
    kicker: '6.3', title: "3-D作品を撮影する", sub: "照明、ピント、明瞭さ、無地の背景",
    body: `
      <p class="lede">採点者が見るのは写真だけです。得点に関しては、写真が作品そのものです。</p>
      ${q("アートとデザインの作品と、ポートフォリオ用の制作過程の記録をデジタルで撮影するときは、各画像の明るさ、ピント、全体の鮮明さを確認し、見やすさを確保することが重要である。", CED)}
      ${q("Images that are unclear, out of focus, lacking in contrast and detail, distorted, too light or dark, incomplete, ambiguous, and/or include distracting backgrounds do not support success with the AP Art and Design Portfolio Exams.", `${CED}、Photographing Artwork`)}
      <p>図は手順を順に見せます。作品の後ろの雑然としたもの（灰色）が、一枚の無地の面に変わります。フレーム（赤）が狭まり、作品はまだ全体が入ったまま、幅の${M.pc(M.PHOTO.work / M.PHOTO.wide)}ではなく${M.pc(M.PHOTO.work / M.PHOTO.tight)}を占めるようになります。そのあと、光、ピント、明瞭さを確認します。</p>
      <ul>
        <li><b>光</b>は片側から、やわらかく当てます。光と影で立体が見えるようにします。正面からの平らな光だと、3-D作品が平らに見えます。</li>
        <li><b>ピント</b>は作品に合わせ、立体の全体がシャープになるようにします。三脚とタイマーで手ぶれを防ぎます。</li>
        <li><b>無地の背景</b>：壁か、曲げて立てた1枚の紙。無彩色に近い一色で、ほかには何も写さない。</li>
        <li><b>全体を、ゆがみなく</b>：カメラを作品と同じ高さに置き、レンズで引き伸ばされないよう十分に離れる。</li>
      </ul>
      <p>CEDはまた、高解像度のファイルで編集してから、提出の規格に合うコピーを保存すること、画像を複数の場所に保管することも勧めています。</p>`,
    cam: { target: [ST.photo, 2.6, 0.5], az: -26, el: 14, dist: 42 }, lit: 'frame', look: {}, scene: 'photo',
    fig: "明瞭に、フレームいっぱいに、確認する",
  },
  {
    kicker: "SW", title: "文章の欄", sub: "作品ごとに短い5つの答え、文字数には厳しい上限",
    body: `
      <p class="lede">五つの作品それぞれについて、視覚的に明らかなアイデア、素材と技法、さらにデジタルツールと画像の出典を文章で書きます。上限は、スペースを含む文字数で数えます。</p>
      ${fieldTable}
      <p>作品ごとに最大${M.PER_WORK}字、${M.SW.works}作品全体で${M.ALL_WORKS}字です。ここでは技法に${F('processes').max}字が認められる一方、Sustained Investigationでは画像1枚につき${M.SI_PROCESSES}字なので、注意しましょう。</p>
      <p>図では、各棒が上限と同じ長さで、赤い部分は、架空の折りたたんだ段ボールの彫刻についての、ある架空の生徒の記入です。</p>
      ${exTable}
      <ul>
        <li><b>何が評価されるか。</b>‘The most successful responses in terms of assessment are those that are clearly related to the images of work submitted, that directly and completely address the prompts, and that provide further evidence of skillful synthesis of materials, processes, and ideas shown in the work. Responses are not evaluated for correct spelling, grammar, or punctuation.’</li>
        <li><b>アイデアは見えなければならない。</b>欄の名前は ‘Idea(s) visually evident’ です。作品に表れていない背景の話ではなく、鑑賞者が作品に見て取れるアイデアを書きましょう。</li>
        <li><b>AIは素材ではない。</b>ルーブリックの用語集には ‘AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.’ とあります。</li>
      </ul>`,
    cam: { target: [ST.fields - 1.4, 3.2, 0], az: 0, el: 6, dist: 46 }, lit: 'typed', look: {}, scene: 'fields',
    fig: "5つの欄、5つの上限",
  },
  {
    kicker: '6.5', title: "素材と技法を書く", sub: "鑑賞者には見えないことを、具体的な言葉で",
    body: `
      <p class="lede">The CED defines the three things you write about: ‘Materials are physical substances that artists and designers use to make works of art and design. Processes are physical and conceptual activities including applications involved with making works of art and design. Ideas are concepts used to make works of art and design’.</p>
      ${q("When writing about materials, processes, and ideas used, it’s important to make strong connections between visual evidence seen in the work and the words used in writing. It may be helpful to avoid giving information that’s visually obvious and less important, instead focusing on more important and less visible aspects of the components used. For example, when identifying materials, processes, and ideas within a drawing of a tree that was made using a piece of charred twig and paper found on the ground, instead of identifying materials as “charcoal on paper” and process as “drawing,” the artist could identify materials as “burned twig on found paper” and processes as “foraging, burning, recycling, and observational drawing.”", CED)}
      <p>The figure draws the CED’s example: the burned end of a twig (red) draws a tree on found paper, and the plain words are struck out for the specific ones. ‘${TS.materials}’ is ${TS.materials.length} characters against ‘${TP.materials}’ at ${TP.materials.length}; ‘${TS.processes}’ is ${TS.processes.length} against ${TP.processes.length}. Both still fit easily in the ${F('materials').max}- and ${F('processes').max}-character fields, and the specific words tell an evaluator what the photograph cannot.</p>
      <p>For a 3-D work, the same move: not ‘clay’ but where the clay came from and how it was prepared; not ‘sculpture’ but the joining, carving, firing or folding you did, in the order that matters.</p>
      <ul>
        <li>Begin by ‘carefully and methodically observing the work’; then ‘use clear, concise words to provide essential information’.</li>
        <li>Name the decisions, not only the steps: why this material for this idea.</li>
      </ul>`,
    cam: { target: [ST.twig, 1.4, 0.4], az: -10, el: 42, dist: 30 }, lit: 'twig', look: {}, scene: 'twig',
    fig: "拾った紙に焼いた小枝",
  },
  {
    kicker: '6.6', title: "統合", sub: "無関係、関係、統合",
    body: `
      <p class="lede">Synthesis is the word the whole section is scored on.</p>
      ${q("芸術作品やデザイン作品をつくるために使う素材・工程・アイデアは、作品の中で視覚的に関連がなかったり、つながっていなかったりすることがあります。関連していたり、つながっていたりすることも、統合されていることもあります。芸術作品やデザイン作品の素材・工程・アイデアの統合は、これらの要素が一体化や融合している視覚的な証拠によって示されます。", CED)}
      <p>The figure runs the three stages: a material, a process and an idea (blue) standing apart; then lined up and touching, related; then fused into one form (red) where you can no longer take one away without losing the work. The rubric’s glossary defines synthesis as ‘the integration of materials, processes, and ideas as demonstrated through intentional student decisions and manipulation into a unified result’, and the CED as ‘the effect of combined components being greater than the effect of individual ones’.</p>
      <p>The CED’s own example: ‘a student investigating negative human impacts on the environment using digital photography might transition to using an anthotype process, making ephemeral images with plant-based photosensitive materials as a way to synthesize idea, material, and process.’ The fading material carries the idea.</p>
      <p>Criterion C of the rubric reads the same scale:</p>
      <table class="data"><tr><th>stage</th><th>rubric C</th><th>score points</th></tr>${M.SYN.map(s => `<tr><td>${s.name}</td><td>${s.c}</td><td>${s.pts}</td></tr>`).join('')}</table>
      <p>(C at 3 is ‘Evident, but unclear or inconsistently demonstrated’, at 4 plainly ‘Evident’.) A test in the studio: ask whether a different material or process would change the idea. If it would not, they are only related.</p>`,
    cam: { target: [ST.synth, 1.8, 0], az: -8, el: 16, dist: 32 }, lit: 'unified', look: {}, scene: 'synth',
    fig: "離れている、関連している、一つ",
  },
  {
    kicker: "SW", title: "1から5のルーブリック", sub: "文章による証拠、3-Dの技能、素材・技法・アイデア",
    body: `
      <p class="lede">‘The five works will be evaluated collectively and holistically’ on three criteria at once, and earn one score from 1 to 5.</p>
      <ul>
        <li><b>A. Written Evidence</b>: at 1 and 2, ‘${M.RUBRIC[0].A}’; at 3 to 5, ‘${M.RUBRIC[4].A}’</li>
        <li><b>B. 2-D/3-D/Drawing Skills</b>: from ‘${M.RUBRIC[0].B}’ at 1 to ‘${M.RUBRIC[4].B}’ at 5.</li>
        <li><b>C. Materials, Processes, and Ideas</b>: from ‘${M.RUBRIC[0].C}’ to ‘${M.RUBRIC[4].C}’</li>
      </ul>
      <p>The decision rules name each level of B and C:</p>
      ${rubricTable}
      <p>The glossary translates: rudimentary is ‘emerging or undeveloped’, moderate is ‘adequate’, good is ‘proficient’ and advanced is ‘highly developed’.</p>
      <p>‘When applying the rubric, award scores based on the preponderance of evidence’ (the glossary: ‘more than half’), and ‘The response may not meet all criteria.’ In the figure the score points are steps, and the red marker climbs to the step its evidence reaches: in the first hypothetical portfolio, the column 4 descriptions fit best, so it stops at 4. How the section scores combine into the AP score is not published, so this chapter does not convert.</p>`,
    cam: { target: [ST.rubric, 3.8, 0], az: -18, el: 12, dist: 44 }, lit: 'marker', look: {}, scene: 'rubric',
    fig: "5つの段",
  },
  {
    kicker: "SW", title: "判断の規則", sub: "文章が得点を2に抑えるとき",
    body: `
      <p class="lede">二つのルールにより、すばらしい作品でも文章が得点を抑えることがあります。</p>
      ${q("If the written evidence does not identify materials, processes, and ideas, the portfolio is only eligible for score points 1 and 2.", `${CED}、Selected Works rubric, decision rule A`)}
      ${q("If written evidence is completely unrelated to the works, the maximum possible score is 2.", `${CED}、Selected Works rubric, General Scoring Notes`)}
      <p>図は三つの架空のポートフォリオを見せます。灰色の玉は視覚的な証拠が合う列を、赤いマーカーはそのポートフォリオが届く最高の得点を示します。ルールが当てはまると、2と3のあいだに青い壁が立ちます。</p>
      <table class="data"><tr><th>架空のポートフォリオ</th><th>視覚的な証拠</th><th>届く得点</th></tr>${M.CASES.map(c => `<tr><td>${c.name}</td><td>${c.level}</td><td>${M.best(c)}</td></tr>`).join('')}</table>
      <p>ルールは逆向きにも働きます。‘If the written evidence identifies materials, processes, and ideas, the portfolio is eligible for all five score points.’ 作品ごとに三つすべてを、画像とはっきり結びつけて書くことは、ポートフォリオの中でもっとも安上がりな得点の守り方です。</p>
      <p><b>AIと作者性。</b>‘Automated imagery is not evidence of skill.’ ルーブリックが生成AIを認めるのは、早い段階だけです。‘Generative AI may be used in the early stages of the artistic process (e.g., research, ideation, practice, experimentation, and revision)’、そして ‘Non-generative AI may be used to edit student-authored images in all stages of the artistic process.’ 認められないのは ‘Use of generative AI tools to create final submitted artwork is prohibited’ で、‘generative AI features embedded in digital editing tools’ も含みます。最終作品に生成された画像があると、採点者は ‘do not credit it as evidence and score only the student-authored portions of the images.’</p>`,
    cam: { target: [ST.rubric - 1.0, 3.8, 0], az: 14, el: 10, dist: 42 }, lit: 'cap', look: {}, scene: 'rubric',
    fig: "2での上限",
  },
  {
    kicker: "SW", title: "芸術的誠実さ", sub: "出典を示し、変換し、一度だけ提出する",
    body: `
      <p class="lede">‘All submitted work must be the student’s original creation.’ 出典を使うことは認められますが、写すことは認められません。</p>
      ${q("Any use of preexisting source material—including imagery generated by tools or systems—must be cited and observably transformed through the student’s own practice, experimentation, and revision. Final submitted work must reflect the student’s authorship.", `${CED}、Selected Works Section`)}
      <p>図はそのルールを見せます。既存の画像（青）を引用し、そこから層ごとに新しい立体（赤）を組み上げ、はっきりと別の三次元の作品になるまで進めます。既存の素材を使う作品は、次のことが必要です。</p>
      <ul>
        <li>‘Give full credit to any preexisting work’（画像の出典の欄、${F('citation').max}字）。</li>
        <li>‘Extend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision.’</li>
      </ul>
      <p><b>作品ごとにポートフォリオは一つ。</b>‘The same artwork may not be submitted for more than one AP Art and Design Portfolio Exam. Redesigning or repurposing artwork submitted to another AP Art and Design Portfolio Exam is not considered new work.’ 同じ作品を、3-Dのポートフォリオの二つの部分の両方に入れることはできますが、2-DやDrawingのポートフォリオにも入れることはできません。翌年以降の再提出は、まったく別の作品でなければなりません。</p>
      <p><b>誓約。</b>提出するとき、あなたは次のことを誓約します。</p>
      ${q(M.ATTEST, `${CED}、Artistic Integrity Agreement`)}
      <p>既存の作品の出典を示さないこと、最終作品に生成AIツールを使うこと、他人の作品を自分のものとして出すことは、College Boardが得点を取り消す原因になりえます。</p>`,
    cam: { target: [ST.integrity - 0.6, 2.6, 0], az: -10, el: 10, dist: 34 }, lit: 'transformed', look: {}, scene: 'integrity',
    fig: "出典を示し、そして変換する",
  },
  {
    kicker: "SW", title: "提出する", sub: "AP Digital Portfolioと期限",
    body: `
      <p class="lede">‘Students upload and submit their work through the AP Digital Portfolio (${M.SUBMIT.site}). Work is submitted digitally only. The AP Digital Portfolio opens in ${M.SUBMIT.opens} each year.’</p>
      <p>The figure uploads the ${M.IMAGES} images: view 1 (red) and view 2 (blue) of each of the five works. For the 2027 exam, final submission is due by <b>${M.SUBMIT.due}, ${M.SUBMIT.time}</b>.</p>
      <ul>
        <li><b>Upload as you finish.</b> Leave the last week for checking, not for photographing.</li>
        <li><b>Check every pair.</b> Each work has its two views, both whole, both sharp, on a plain background, and its five fields, each under its limit and clearly about the images.</li>
        <li><b>Read your writing back.</b> ‘Writing about the works is also part of the presentation. Writing should be carefully reviewed to ensure that it clearly conveys ideas in response to the prompts’.</li>
        <li><b>Keep the originals.</b> High-resolution files, stored in more than one place.</li>
      </ul>`,
    cam: { target: [ST.submit - 1.2, 2.8, 0], az: -8, el: 12, dist: 40 }, lit: 'uploads', look: {}, scene: 'submit',
    fig: "10枚の画像をアップロード",
  },
  {
    kicker: "SW", title: "まとめ：Selected Works", sub: "この部分を1ページで",
    body: `
      <p class="lede">${M.SW.works}作品 × ${M.SW.views}視点 = ${M.IMAGES}枚の画像で、ポートフォリオの${M.pc(M.SW.weight)}にあたり、まとめて1から5で採点されます。</p>
      <ul>
        <li>統合と3-Dの技能を最もよく示す五つの作品を<b>選ぶ</b>。関連あり、関連なし、またはその両方。Sustained Investigationにも入れてよい。</li>
      <li>それぞれの作品を<b>二つの視点</b>で。どちらも全体を写し、違う情報（奥行き、背面、空洞）が見えるように選ぶ。たいてい4分の1回転ほどずらす。細部は視点ではない。</li>
        <li>見やすさのために<b>撮影する</b>：照明、ピント、全体の明瞭さ、無地の背景、作品がフレームいっぱい。</li>
        <li>作品ごとに五つの欄を<b>書く</b>：視覚的に明らかなアイデア${F('ideas').max}、素材${F('materials').max}、技法${F('processes').max}、デジタルツール${F('tools').max}、画像の出典${F('citation').max}字。具体的に：‘${TP.materials}’ ではなく ‘${TS.materials}’。</li>
        <li><b>統合</b>：関連なし、関連あり、統合された。ルーブリックCは、ほとんどない状態から ‘evident and demonstrate synthesis’ まで。</li>
        <li><b>ルーブリック</b>：A 文章による証拠、B 3-Dの技能、C 素材・技法・アイデア。証拠の大半（preponderance）で判断する。素材・技法・アイデアを示さない文章や、まったく無関係な文章は、得点を${M.CAP}に抑える。</li>
        <li><b>誠実さ</b>：出典はすべて示して目に見える形で変換する。最終作品に生成AIは使わない。作品ごとにポートフォリオは一つ。誓約。</li>
        <li>${M.SUBMIT.due}、${M.SUBMIT.time}までにAP Digital Portfolioで<b>提出する</b>。</li>
      </ul>`,
    cam: { target: [ST.shelf, 4.6, 0], az: 8, el: 14, dist: 70 }, lit: 'works', look: {}, scene: 'shelf',
    fig: "Selected Works",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const shot = s => M.shotAt(s);
const set = s => M.SETS[M.setAt(s).k];
const v2 = s => M.view2(M.U(s, 'views'));
const fld = s => M.FIELDS[Math.min(M.fieldAt(s).k, M.FIELDS.length - 1)];
const kase = s => M.CASES[M.caseAt(s).k];
const tw = s => M.twigU(M.U(s, 'twig')).swap < 0.5 ? TP : TS;
export const PLATES = {
  works: { text: "架空の五つの作品、それぞれ違う立体：積み重ね、アーチ、ねじれ、穴あき、回転。Selected Worksでは、関連があっても、なくても、その両方でもかまいません。", facts: () => [['works', `${M.SW.works}`], ["視点ずつ", `${M.SW.views}`], ["得点の割合", M.pc(M.SW.weight)]] },
  images: { text: "10枚の画像：各作品の二つの視点。上が視点1、下が視点2で、カメラが見たとおり。", facts: s => [['taken', `${shot(s).taken} of ${M.IMAGES}`]] },
  camera: { text: "カメラは斜め3/4の角度から視点1を撮り、作品のまわりを4分の1回転して視点2を撮る。", facts: s => { const a = shot(s); return a.k < M.SW.works ? [['work', `${a.k + 1} of ${M.SW.works}`], ['angle', deg(M.shotAz(a.u))], ["視点の差", deg(M.SHOT.a2 - M.SHOT.a1)]] : [["画像すべて", `${M.IMAGES}`]]; } },
  plinths: { text: "五つの枠：Selected Worksはちょうど五つの作品。", facts: () => [['works', `${M.SW.works}`]] },
  family: { text: "関連する作品のまとまり：高さとねじれを変えた、一つのねじれた立体。関連があってもよいが、必須ではない。", facts: s => [['now', set(s).name], ["同じまとまり", `${set(s).fam.reduce((a, b) => a + b)} of ${M.SW.works}`]] },
  others: { text: "関連のない作品：それぞれが独自の形とアイデア。関連のない作品の提出も、関連するまとまりと同じく有効。", facts: s => [['now', set(s).name], ['unrelated', `${set(s).fam.filter(f => !f).length} of ${M.SW.works}`]] },
  sitag: { text: "Sustained Investigationの部分にも提出された作品：そうでもよいが、そうでなくてもよい。", facts: s => [["SIにも", `${set(s).si.length}`]] },
  subject: { text: "自分を隠す架空の作品：正面からは平らな面だけ。球と腕はその後ろにある。", facts: () => [['parts', "手前の面、球、腕"]] },
  view1: { text: "視点1、正面に正対：面だけが見え、その後ろは見えない。", facts: () => [['angle', '0°']] },
  view2: { text: "視点2、作品のまわりを回った位置。カメラからdだけ傾いた面は、本当の奥行きのsin dだけ見える。", facts: s => [["視点1から", deg(v2(s))], ["見える側面", M.pc(M.sideShare(v2(s)))]] },
  detail: { text: "細部のショット：作品の一部の接写。作品全体の2つ目の視点ではない。", facts: () => [['use', "二つの視点には入らない"]] },
  sweep: { text: "作品の後ろと下に、一枚の無地でむらのない面。作品と競合するものがない。", facts: () => [['tone', "無彩色に近い一色"]] },
  clutter: { text: "気が散る背景：CEDは、成功を支えない欠点の一つに ‘distracting backgrounds’ を挙げている。", facts: s => [['now', M.photoU(M.U(s, 'photo')).clear > 0.5 ? 'cleared' : "写り込み"]] },
  frame: { text: "写真のフレーム：作品全体が中に入り、いっぱいに広がり、どこも切れていない。", facts: s => [["作品が占める", `幅の${M.pc(M.fill(M.U(s, 'photo')))}`], ['step', M.photoStep(M.U(s, 'photo'))]] },
  photowork: { text: "撮影される作品。全体を、低い台座の上に。", facts: () => [['check', "照明、ピント、全体の明瞭さ"]] },
  photocam: { text: "カメラは作品と同じ高さで正対し、作品がゆがまないようにしている。", facts: () => [['height', "作品の中央"]] },
  limits: { text: "作品ごとの五つの欄。それぞれ上限の文字数（スペース含む）と同じ長さ。", facts: () => [...M.FIELDS.map(f => [f.name, `${f.max}`]), ["作品ごと", `${M.PER_WORK}`]] },
  typed: { text: "ある架空の生徒の、ある架空の作品についての記入を、欄ごとに入力したもの。", facts: s => { const f = fld(s); return [['field', f.name], ['used', `${M.LEN[f.key]} of ${f.max}`]]; } },
  sheet: { text: 'Paper found on the ground, and the drawing of a tree made on it: the CED’s example.', facts: () => [['plainly', TP.materials], ['specifically', TS.materials]] },
  twig: { text: "先が焼けた小枝を、木炭として使う。‘Burned twig’ は ‘charcoal’ が隠すことを伝える。", facts: s => [['materials', `${tw(s).materials} (${tw(s).materials.length})`], ['processes', `${tw(s).processes} (${tw(s).processes.length})`]] },
  synthbase: { text: "三つの要素が立つ土台。", facts: () => [['components', "素材、工程、アイデア"]] },
  components: { text: "素材、技法、アイデア。離れていれば関連なし。並んで触れていれば関連あり。", facts: s => { const t = M.SYN[M.synStage(M.U(s, 'synth'))]; return [['now', t.name], ["ルーブリックC", t.c]]; } },
  unified: { text: "統合された作品：三つが一つの結果に統合され、全体が部分より大きい。", facts: s => { const t = M.SYN[M.synStage(M.U(s, 'synth'))]; return [['now', t.name], ["得点", t.pts]]; } },
  steps: { text: "Selected Worksのルーブリックの5つの得点。それぞれに技能の水準がある。", facts: () => M.RUBRIC.map(r => [`${r.pt}`, `${r.skill}; ${r.rel.toLowerCase()}`]) },
  marker: { text: "この架空のポートフォリオが、ルーブリックと判定ルールのもとで届く最高の得点。", facts: s => { const c = kase(s); return [['portfolio', c.name], ["届く得点", `${M.best(c)}`]]; } },
  evidence: { text: "視覚的な証拠だけならポートフォリオがどこに位置するか：記述が最もよく合う列。", facts: s => [['column', `${kase(s).level}`]] },
  cap: { text: "判定ルール：素材、技法、アイデアを示さない文章、または作品とまったく無関係な文章は、得点を2に抑える。", facts: s => [["今は当てはまる", M.capped(kase(s)) ? 'yes' : 'no'], ['cap', `${M.CAP}`]] },
  source: { text: "既存の画像：画像の出典の欄で、十分に出典を示さなければならない。", facts: () => [['citation', `${F('citation').max} characters`]] },
  transformed: { text: "生徒の作品：出典が、実践、試行、修正を通して、新しい三次元の立体へと目に見える形で変換されたもの。", facts: s => [["組み上げた層", `${Math.round(M.integU(M.U(s, 'integrity')).rise * M.LAYERS)} of ${M.LAYERS}`]] },
  portfolio: { text: "AP Digital Portfolio。作品のアップロードと提出はここで、デジタルのみ。", facts: () => [['site', M.SUBMIT.site], ['opens', M.SUBMIT.opens], ['due', `${M.SUBMIT.due}, ${M.SUBMIT.time}`]] },
  uploads: { text: "10枚の画像：五つの作品、それぞれ二つの視点。", facts: s => [['uploaded', `${M.uploaded(M.U(s, 'submit'))} of ${M.IMAGES}`]] },
};
