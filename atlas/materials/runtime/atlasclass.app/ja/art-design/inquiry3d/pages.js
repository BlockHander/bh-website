// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the College Board's own words (AP Art and Design
// Course and Exam Description, effective Fall 2026). Students, works, questions and viewers are hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const P = M.PATH, Q = M.QS, T = M.QS[M.TOP];
const rankTable = `<table class="data"><tr><th>順位</th><th>問い</th><th>評価</th><th>合計</th></tr>${M.ORDER.map((i, r) => `<tr><td>${r + 1}</td><td>${Q[i].q}</td><td>${Q[i].r.join(' + ')}</td><td>${Q[i].pot}</td></tr>`).join('')}</table>`;
const pathTable = `<table class="data"><tr><th>作品</th><th>開口部</th><th>そこから生まれた問い</th></tr>${P.map((w, k) => `<tr><td>${k + 1}</td><td>${pc(M.removed(w.v))}</td><td>${w.q}</td></tr>`).join('')}</table>`;
const tradTable = `<table class="data"><tr><th>伝統</th><th>作り方</th><th>生徒の作品</th></tr>${M.TRAD.map(d => `<tr><td>${d.name}</td><td>${d.how}</td><td>${d.rel}: ${d.why}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第4章", title: "探究と調査", sub: "問い、記録、文脈、伝統",
    body: `
      <p class="lede">AP 3-D のポートフォリオは、どれも生徒が不思議に思ったことから始まります。College Board はこの不思議を<b>探究(inquiry)</b>、それに導かれる作品群を<b>継続的探究(sustained investigation)</b>と呼びます。</p>
      ${q(`Inquiry: ${M.TERMS.inquiry}`, "CED、AP Art and Design ルーブリックの用語")}
      <p>図は、ある仮想の生徒の探究の流れです。最初の作品は、ずっしりした塊と1つの問い、「もし開口部をあけたら？」です。答えが出るたびに新しい問いが生まれ、作品ごとに塊の開口部は広がり、正面の ${pc(M.removed(P[0].v))} から ${pc(M.removed(P[P.length - 1].v))} になります。赤い糸が探究で、すべての作品を通り抜けて1つの探究に結びつけています。</p>
      <p>この章は、Big Idea 1「<b>素材、プロセス、アイデアを探究する</b>」と、Big Idea 2 の始まりを扱います。体験がどのように記録された問いになるか、テーマが探究ではない理由、問いのつくり方と順位づけ、探究が練習・実験・修正をどう導くか、文脈が解釈にどう影響するか、作品を美術やデザインの伝統とどう結びつけるか、素材・プロセス・アイデアの選び方、そしてフィードバックによる作品の評価です。</p>
      <p>これは筆記試験ではありません。Sustained Investigation(${M.SI.images} 枚の画像)を作る方法であり、そのルーブリックの row A「探究(Inquiry)」で採点されます。</p>`,
    cam: { target: [ST.path, 1.6, 0], az: -50, el: 16, dist: 54 }, lit: 'thread', look: {}, scene: 'path',
    fig: "6つの作品を貫く1つの探究",
  },
  {
    kicker: '4.1', title: "体験が問いを呼ぶ", sub: "何が、芸術家やデザイナーが「なぜ・どう・何を」作るかを方向づけるのか",
    body: `
      <p class="lede">探究は、作る前に始まっています。自分に起きたことを、問いたくなるほどよく見つめたときです。</p>
      ${q("An experience is an event or occurrence. Experiences include interacting with actual surroundings; imagining abstract and fictional concepts; communication; and research. Reflecting on experiences often sparks questions and inspires investigation.", 'CED')}
      <p>図では、赤い立体が体験です。${M.EXPERIENCE}。手に取ると、彫刻家が取り組める問いが浮かびます。なぜ穴があると重い石が軽く見えるのか。塊をわざと削って開いたらどうなるか。こうした問いが、冒頭の探究の出発点でした。</p>
      <ul>
        <li><b>実際の身のまわり</b>: 散歩、毎日通り過ぎる建物、台所の道具、祖母の布のたたみ方。</li>
        <li><b>想像</b>: 生き物、存在しえない場所、重さや不在といった抽象的な考え。</li>
        <li><b>コミュニケーション</b>: 会話、物語、メッセージ、講評。</li>
        <li><b>リサーチ</b>: 読書、美術館の訪問、他分野の専門家との対話。</li>
      </ul>
      <p>CED は出発点をはっきり述べています。生徒は ‘should formulate their inquiry based on their own experiences and ideas.’ 課題リストから借りた探究には、その裏づけとなる体験がなく、それは作品に表れがちです。</p>`,
    cam: { target: [ST.doc, 1.8, 0.4], az: -10, el: 16, dist: 38 }, lit: 'experience', look: {}, scene: 'doc',
    fig: "体験",
  },
  {
    kicker: '4.2', title: "ドキュメント", sub: "情報を記録して、資料にする",
    body: `
      <p class="lede">記録しない体験は薄れていきます。ドキュメンテーションにすれば、あとで戻り、比べ、積み上げられる素材になります。</p>
      ${q("Documentation is recording information. Documentation takes many formats, including images (e.g., drawings, photos, diagrams, videos), samples of materials, models, verbal description, and sound.", 'CED')}
      <p>図では、石が ${M.FORMATS.length} 通りの方法で順に記録されます(青): ${M.FORMATS.join(', ')}。そのあと記録が1つの山に集まります。CED はどの種類の記録についても同じ一文を繰り返します。‘becomes a resource for the artist/designer’、そして ‘can be shared with viewers; it can be presented as a work and/or as part of a sustained investigation.’</p>
      <p>3-D の生徒にとっては実用的な話です。粘土の簡単な模型はスケッチよりも立体をよく記録でき、石を三方向から撮った写真は奥行きを、すり減った表面の見本は質感を記録します。制作過程の記録も、${M.SI.images} 枚の Sustained Investigation の画像に含められます。</p>
      <p>同じ学習目標から、さらに3つの用語です。</p>
      ${q("Viewers are people who look at a work of art or design (the artist or designer who made the work is also a viewer).", 'CED')}
      ${q("Interpretation is understanding based on personal experiences and perspectives.", 'CED')}
      ${q("Feedback is information about how someone responds to a work of art or design.", 'CED')}`,
    cam: { target: [ST.doc, 1.4, 0], az: 12, el: 24, dist: 46 }, lit: 'docs', look: {}, scene: 'doc',
    fig: "記録する6つの方法",
  },
  {
    kicker: "SI", title: "テーマではなく、探究", sub: "row A の最初の判断基準",
    body: `
      <p class="lede">row A で点を落とす最も多い原因は、発見を促す問いではなく、題材の名前を挙げてしまうことです。</p>
      ${q(`Does the written evidence identify an inquiry by describing discovery and exploration? (${M.NOT_INQUIRY})`, "Sustained Investigation ルーブリック、row A、判断基準")}
      <p>答えがいいえなら、作品がどう見えても row A は1点です。ルーブリックの用語を見るとその線引きがはっきりします。<b>テーマ(theme)</b>は ‘${M.TERMS.theme}’、<b>探索(exploration)</b>は ‘${M.TERMS.exploration}’ です。</p>
      <p>図(どちらの列も仮の例)では、青い列がテーマ ‘${M.THEME.name}’ です。${M.THEME.works.join(', ')}。どれもバランスについてですが、前の作品から生まれたものはなく、順番を入れ替えられます。赤い列が探究 ‘${M.INQ.q}’ です。各作品は、底面の ${pc(M.INQ.contact[0])} から ${pc(M.INQ.contact[M.INQ.contact.length - 1])} へと、より小さな面で立つことでこの問いに答え、前よりさらに傾いています。順番に意味があるのは、各作品が前の作品から生徒が学んだことだからです。</p>
      <ul>
        <li>テーマ: ‘My investigation is about nature.’ 探究: ‘How can a form built from leaves keep its shape as they dry?’</li>
        <li>テーマ: ‘Identity.’ 探究: ‘What if a portrait were made only of objects a person carries every day?’</li>
      </ul>
      <p>row A の最初のプロンプトを原文のまま示します(スペースを含め最大 ${M.SI.prompt} 文字)。</p>
      ${q(M.PROMPT1, "Sustained Investigation、記述プロンプト 1")}`,
    cam: { target: [ST.theme, 1.6, 0], az: -6, el: 30, dist: 56 }, lit: 'inquiryrow', look: {}, scene: 'theme',
    fig: "テーマと探究",
  },
  {
    kicker: '4.4', title: "問いをつくり、順位をつける", sub: "もし、どう、なぜ。そして、どれが最も発見の余地が大きいか",
    body: `
      <p class="lede">A good inquiry is usually chosen, not found: write many questions, sort them, and keep the one with the most room to grow.</p>
      <p>The CED lists ways to identify an inquiry. Among them:</p>
      <ul>
        <li>‘Open-ended queries that begin with what if, how, why’</li>
        <li>‘Organizing questions by grouping similar ones together’</li>
        <li>‘Evaluating and ranking questions according to their potential for discovery’</li>
        <li>‘Exchanging constructive feedback about clarity and the potential for each other’s questions to inspire in-depth investigation over time’</li>
      </ul>
      <p>In the figure, a hypothetical student writes ${Q.length} questions about shelter. They are grouped by how they open (${M.STEMS.map(s => `‘${s}’`).join(', ')}), then three classmates rate each one’s potential, 1 to 5, and the totals rank them:</p>
      ${rankTable}
      <p>‘${T.q}’ ranks first with ${T.pot} of ${3 * 5}: it can be answered many ways, in many materials, and each answer suggests the next. ‘${Q[3].q}’ ranks last: it has one answer, a technique, and when it is solved the investigation is over.</p>`,
    cam: { target: [ST.rank, 2.2, 0], az: -4, el: 14, dist: 46 }, lit: 'chosen', look: {}, scene: 'rank',
    fig: "問いのグループ分けと順位づけ",
  },
  {
    kicker: '4.5', title: "探究が調査を導くしくみ", sub: "問い、練習、実験、修正、学び",
    body: `
      <p class="lede">An inquiry earns its place by steering the work: deciding what you try next, what you change, and what you ask after.</p>
      ${q("A sustained investigation through art and design is an inquiry-based, in-depth study of materials, processes, and ideas done over time. … A question is words used to find information. Questions can be as simple as asking who, what, when, where, why, how, what if, and why not.", 'CED')}
      ${q("Sustained investigation is guided by questions or inquiry. It involves research: discovering or verifying information.", 'CED')}
      <p>In the figure, the inquiry (red) travels round the stations: ${M.STATIONS.join(', ')}. Each time round the center work gains a course, and each station leaves a record (blue). The CED names what to record: ‘questions, lines of inquiry, investigative processes (e.g., practice, experimentation, revision), and outcomes (e.g., learning about materials, processes, and ideas and asking more questions).’</p>
      <p>Row A’s top score turns on exactly this: ‘The inquiry guides the development of the sustained investigation.’ The rubric defines <b>guides</b>: ‘${M.TERMS.guides}.’ Visible change is the test: a reader should see each work answer something.</p>
      <p>Research counts too, and it need not be about art. Research can be indirect (‘examining how a designer’s work shows evidence of inquiry’) or direct, ‘for example, talking with a physicist about questions they asked and how they investigated those questions.’</p>`,
    cam: { target: [ST.cycle, 1.4, 0], az: -8, el: 30, dist: 46 }, lit: 'token', look: {}, scene: 'cycle',
    fig: "探究が、周回ごとに導く",
  },
  {
    kicker: '4.6', title: "問いは磨かれる", sub: "各作品が1つの問いに答え、次の問いを投げかける",
    body: `
      <p class="lede">探究は最初に立てますが、固定されたものではなく、探究を進めるうちに変わっていきます。</p>
      ${q("Questions are continually formulated, documented (visually and with writing), developed, and evaluated throughout a sustained investigation. Investigation and making often inspire more questions. Learning and discovery during the investigation can lead to refinement of questions.", 'CED')}
      <p>CED のポートフォリオのページも同じことを述べています。探究は ‘is typically formulated at the beginning of portfolio development’ であり、‘further developed by students throughout the sustained investigation.’ とされます。</p>
      <p>冒頭の6つの作品(仮の例)について、各塊の正面のうち開いた割合と、それぞれが残した問いを示します。</p>
      ${pathTable}
      <p>最後の列を上から読んでください。最初の問いは物(塊)についてで、最後の問いは関係(枠と空洞)についてです。この移り変わりが探究の発見であり、プロンプト 1 が説明を求めていることです。つまり、探究をどう発展させ、磨いたかです。図では、作品が1つ立ち上がるたびに、作品の上の問いが変わります。</p>`,
    cam: { target: [ST.path + 1.0, 1.6, 0], az: 48, el: 14, dist: 54 }, lit: 'works', look: {}, scene: 'path',
    fig: "作品ごとに磨かれる問い",
  },
  {
    kicker: '4.7', title: "コンテクスト", sub: "いつ、どこで、どのように、なぜ、だれが",
    body: `
      <p class="lede">彫刻が1点だけで見られることはありません。どこに立っているか、どのくらいの大きさか、だれがだれのために作ったかで、意味は変わります。</p>
      ${q("コンテクストとは、作品がいつ、どこで、どのように、なぜ、誰によってつくられ、見られたかという情報である。コンテクストは、つくり手と見る人が作品をどう解釈するかに影響する。", 'CED')}
      <p>図(仮の例)では、同じアーチ(赤)を2通りに見ます。ギャラリーの台座の上で小さいときは ‘${M.CTX[0].reads[0]}’ や ‘${M.CTX[0].reads[1]}’ に見えます。屋外で ${M.CTX[1].scale} 倍の大きさ、${M.CTX[1].where.replace(/^outdoors in a park, /, '')}になると ‘${M.CTX[1].reads[0]}’ になり、鑑賞者がその中を歩いて通ります。形は何も変わっていません。変わったのは文脈(青)です。</p>
      <ul>
        <li><b>いつ</b>と<b>どこで</b>: 制作した年、制作した場所、展示された場所。</li>
        <li><b>どのように</b>: 素材とプロセス、それらが生むスケールと環境。</li>
        <li><b>なぜ</b>と<b>だれが</b>: 作者の目的、そしてだれのために作られたか。</li>
      </ul>
      <p>3-D の作品では、文脈にまわりの空間も含まれます。台座は作品を切り離して見るものにし、床や地面は作品を鑑賞者のあいだに置きます。</p>`,
    cam: { target: [ST.context, 2.4, 0], az: -14, el: 14, dist: 50 }, lit: 'work', look: {}, scene: 'context',
    fig: "1つの作品、2つの文脈",
  },
  {
    kicker: '4.8', title: "鑑賞者と解釈", sub: "人が作品に持ち込むものと、それを知る方法",
    body: `
      <p class="lede">Viewers do not read a work the way its maker intended. They read it through themselves.</p>
      ${q("The materials, processes, and ideas used to make a work of art or design influence the artist or designer making the work, and these components influence viewer interpretations. People associate what they perceive in a work with their own experiences, affecting their interpretation.", 'CED')}
      <p>In the figure, each viewer (blue) brings a reading. None of them is wrong; each is evidence of what the work does.</p>
      ${q("By investigating how viewers interpret art and design based on materials, processes, and ideas, artists and designers can develop understanding of how people respond to work, including work that they make.", 'CED')}
      <p>So ask. The CED’s example is a sculptor’s: ‘talking with viewers to learn how they interpret a specific material used in a sculpture’. Say a hypothetical student builds a nest of rusted wire and hears ‘abandoned’ from three viewers out of four, though she meant ‘protected’. She can keep the wire and change the form, or keep the form and change the material: either way the next work is guided by what she learned, and the conversation is documentation.</p>
      <p>Remember: the maker is a viewer too. Coming back to your own work after a week is one of the simplest ways to see it as others do.</p>`,
    cam: { target: [ST.context, 1.4, 1.2], az: 18, el: 20, dist: 40 }, lit: 'viewers', look: {}, scene: 'context',
    fig: "鑑賞者が持ち込むもの",
  },
  {
    kicker: '4.9', title: "美術とデザインの伝統", sub: "比べて、それに沿うか、挑むか",
    body: `
      <p class="lede">Every way of making form has a history. Knowing it lets you choose your place in it.</p>
      ${q("Artists and designers make work in the context of art and design traditions established throughout history by diverse cultures around the world.", 'CED')}
      <p>Artists connect their work with traditions ‘by comparing materials, processes, and ideas they use with those used by artists and designers who work in different contexts, from the artist or designer working next to them to prehistoric cave painters.’</p>
      <p>In the figure, a hypothetical student’s open coils (red) are compared with four generic traditions, one at a time:</p>
      ${tradTable}
      ${q("When artists and designers relate their work to art and design traditions, they can decide whether to align with or challenge those traditions. Documenting influences of art and design traditions on work can demonstrate integrity by acknowledging references and influences.", 'CED')}
      <p>The comparison is not a history report. Its use is decisions: the student keeps the coil’s ring-on-ring building, and rejects the vessel’s closed wall, because her inquiry is about the space inside.</p>`,
    cam: { target: [ST.trad, 1.6, 0.4], az: -6, el: 28, dist: 56 }, lit: 'compare', look: {}, scene: 'trad',
    fig: "沿うか、挑むか",
  },
  {
    kicker: '4.10', title: "素材、プロセス、アイデアを選ぶ", sub: "本来の性質と解釈された性質、1つの選択が次の選択を呼ぶ",
    body: `
      <p class="lede">Choosing a material is never only a practical choice: what it is, and what it means, come with it.</p>
      ${q("Selection can be spontaneous, open to experimentation and discovery, or strategic, focused on a question, hypothesis, or goal. Artists and designers consider inherent (observable, physical) and interpreted (determined by context, including personal and cultural perspectives of the artist/designer and viewers) attributes.", 'CED')}
      <p>In the figure, a material is picked (red) and its attributes appear: wire is <b>inherently</b> ${M.PICKS[0].inherent}; it is <b>interpreted</b> as ${M.PICKS[0].interpreted}. Then it raises questions about the other two rows (blue), as the CED describes: ‘selecting a material to investigate can lead to questions about processes: how can the material be used? and ideas: what concepts and connotations are associated with the material?’</p>
      <p>Even this small table of ${M.SEL.materials.length} materials, ${M.SEL.processes.length} processes and ${M.SEL.ideas.length} ideas gives ${M.SEL.materials.length} × ${M.SEL.processes.length} × ${M.SEL.ideas.length} = ${M.COMBOS} combinations. An inquiry is what narrows them: wire, bent, about tension; paper, folded, about shelter.</p>
      ${q("Investigating materials, processes, and ideas beyond those traditionally used to make art and design can expand possibilities for thinking and making.", 'CED')}
      <p>Record the choices and the reasons: they are the raw material of the Materials (${M.SI.materials} characters) and Processes (${M.SI.processes} characters) fields for each Sustained Investigation image.</p>`,
    cam: { target: [ST.select, 0.8, 0], az: -4, el: 38, dist: 46 }, lit: 'pick', look: {}, scene: 'select',
    fig: "1つの選択と、そこから生まれる問い",
  },
  {
    kicker: '4.11', title: "評価、講評、フィードバック", sub: "構成要素、つながり、視覚的な証拠",
    body: `
      <p class="lede">Evaluation is not ‘do I like it’. It is comparing the work with criteria, using what can be seen in it.</p>
      ${q("Works of art and design can be interpreted through the process of evaluation: using evidence to compare work with specific criteria, such as the artist’s or designer’s goals for making the work.", 'CED')}
      <p>The figure runs the CED’s method on a hypothetical work: ${M.EVAL.join(' → ')}.</p>
      <ul>
        <li>Identify the <b>${M.COMP.join(', ')}</b> individually (red), pointing to visual evidence for each.</li>
        <li>Look at their connections: ${M.COMP.length} components make ${M.LINKS} pairs. Are the relationships clear and strong? ‘Do additional viewers interpret the relationships similarly?’</li>
        <li>Consider ‘how connections among the components could be strengthened to show synthesis: integration or coalescence of materials, processes, and ideas.’</li>
      </ul>
      <p>In the critique, ${M.VIEWERS} classmates point to the same weak connection (blue): the ring floats apart from the rest. The revision brings it to rest on the upright, and the connection is strengthened.</p>
      ${q("Evaluative decisions about relationships of materials, processes, and ideas of a work, whether made by the artist/designer or a viewer, should be supported by visual evidence within the work.", 'CED')}
      <p>Evaluation can be informal, as you work, or formal, ‘with feedback from peer reviews, group critique, a teacher, mentor, or client’. The portfolio rubric scores the same relationships: row C asks whether visual relationships among materials, processes and ideas are evident and demonstrate synthesis.</p>`,
    cam: { target: [ST.evaluate, 2.4, 0], az: -10, el: 18, dist: 40 }, lit: 'links', look: {}, scene: 'evaluate',
    fig: "つながりを評価する",
  },
  {
    kicker: '4.12', title: "問いと探究のまとめ", sub: "問いに基づく、時間をかけた深い学び",
    body: `
      <p class="lede">An investigation is a chain: experience, question, work, what you learned, the next question.</p>
      <ul>
        <li><b>Experiences</b>: events, surroundings, imagination, communication, research. Reflecting on them sparks questions.</li>
        <li><b>Documentation</b>: images, samples, models, verbal description, sound. It becomes a resource and can be part of the investigation.</li>
        <li><b>Inquiry, not theme</b> (row A): ‘${M.NOT_INQUIRY}’ An inquiry describes discovery and exploration.</li>
        <li><b>Questions</b>: open-ended (what if, how, why), grouped, ranked by potential for discovery, refined as you learn.</li>
        <li><b>Guiding</b> (row A at 3 points): the inquiry leads making and results in visible change.</li>
        <li><b>Context and interpretation</b>: when, where, how, why, by whom; viewers read through their own experiences, so ask them.</li>
        <li><b>Traditions</b>: compare materials, processes and ideas; align or challenge; acknowledge influences.</li>
        <li><b>Selection</b>: inherent and interpreted attributes; one choice raises questions about the others.</li>
        <li><b>Evaluation</b>: components, connections, synthesis, all supported by visual evidence.</li>
      </ul>
      <p>The figure returns to the opener’s six works. Next chapter: how the ${M.SI.images} images and two ${M.SI.prompt}-character prompts of the Sustained Investigation are scored.</p>`,
    cam: { target: [ST.path, 1.4, 0], az: -32, el: 28, dist: 60 }, lit: 'thread', look: {}, scene: 'path',
    fig: "探究の全体",
  },
];

// the breakdown for each assembly: what it is, and live facts
const rk = s => M.rankStep(M.U(s, 'rank')), pk = s => M.PICKS[M.turn(s, 'select', M.PICKS.length).k], tr = s => M.TRAD[M.turn(s, 'trad', M.TRAD.length).k];
export const PLATES = {
  floor: { text: "6つの台座が1列に並ぶ。作品の順番が、探究の順番。", facts: () => [['works', `${P.length}`]] },
  works: { text: "仮の作品6点。それぞれ四角い開口部のある塊で、開口部は前の作品より広い。", facts: s => { const k = M.pathK(M.U(s, 'path')); return [['work', `${k + 1} of ${P.length}`], ['opened', pc(M.removed(P[k].v))], ["その問い", P[k].q]]; } },
  thread: { text: "探究: 時間をかけて探索と発見を導く、意図的な問いかけのプロセス。すべての作品を貫く。", facts: s => [["現在質問中", P[M.pathK(M.U(s, 'path'))].q]] },
  table: { text: "作業台: 体験の記録を置き、見返す場所。", facts: () => [['records', `${M.FORMATS.length}`]] },
  experience: { text: 'An experience: an event or occurrence. Here, a stone worn through by water, found on a walk; hypothetical.', facts: () => [['kinds', "身のまわり、想像、コミュニケーション、リサーチ"]] },
  docs: { text: 'Documentation: recording information. It becomes a resource and can be shared with viewers.', facts: s => { const n = Math.min(Math.floor(M.docAt(M.U(s, 'doc')).n), M.FORMATS.length); return [['recorded', `${n} of ${M.FORMATS.length}`], ['formats', M.FORMATS.join(', ')]]; } },
  plinths: { text: "4つの台座が2列: 奥がテーマ、手前が探究。", facts: () => [["1列あたりの作品数", '4']] },
  themerow: { text: `テーマ: ‘${M.THEME.name}’。1つの題材の4作品で、順番に意味はない。テーマだけでは探究にならない。`, facts: () => [['works', M.THEME.works.join(', ')], ["行A", "探究が見きわめられないと1点"]] },
  inquiryrow: { text: `探究: ‘${M.INQ.q}’ 各作品は、底面の接地を減らし、さらに傾くことでこれに答える。`, facts: () => [["接地している底面", M.INQ.contact.map(pc).join(' → ')]] },
  rankfloor: { text: "問いを分類する場所。", facts: () => [['questions', `${Q.length}`]] },
  cards: { text: 'Six questions from a hypothetical student, about shelter, each beginning with what if, how or why.', facts: s => [['now', rk(s)]] },
  chosen: { text: "発見の可能性で最も高く評価された問い。探究を導く。", facts: () => [['question', T.q], ['ratings', `${T.r.join(' + ')} = ${T.pot}`]] },
  ranks: { text: "各列は、3人のクラスメイトの評価の合計で、その問いの発見の可能性。", facts: () => M.ORDER.map((i, r) => [`${r + 1}`, `${Q[i].pot}: ${Q[i].short}`]) },
  ring: { text: 'The stations of an investigation: questions, practice, experimentation, revision, and outcomes that raise more questions.', facts: s => { const c = M.cycleAt(s); return [['station', M.STATIONS[c.k]], ["周回", `${c.lap + 1} of ${M.LAPS}`]]; } },
  growing: { text: "周回ごとに変わる作品。目に見える変化が、探究が導いていることをルーブリックが見る方法。", facts: s => { const c = M.cycleAt(s); return [['courses', `${Math.min(c.lap + (c.x >= 3.6 ? 1 : 0), M.LAPS)}`]]; } },
  token: { text: "探究が、ステーションからステーションへ探究を導く。", facts: s => [['at', M.STATIONS[M.cycleAt(s).k]]] },
  record: { text: "各ステーションに残される記録。ドキュメンテーションは芸術家の資料になる。", facts: () => [["1周あたり", `${M.STATIONS.length}`]] },
  context: { text: "コンテクスト：作品がいつ、どこで、どのように、なぜ、誰によってつくられ、見られたか。", facts: s => [['now', M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1].where]] },
  work: { text: "仮の1つのアーチ、形はそのまま。違うのは置かれた場所と大きさだけ。", facts: s => { const c = M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1]; return [['scale', `×${c.scale}`], ['viewed', c.where]]; } },
  viewers: { text: 'Viewers associate what they perceive with their own experiences. Their readings are evidence of what the work does.', facts: s => { const c = M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1]; return [['readings', c.reads.map(r => `‘${r}’`).join(', ')]]; } },
  traditions: { text: "形を作る一般的な4つの伝統。多くの文化と時代で行われてきた。", facts: () => M.TRAD.map(d => [d.name, d.how]) },
  mine: { text: "仮の生徒の作品: 3本の棒で離して保たれた開いたコイル。内側の空間も形の一部になる。", facts: () => [['built', "輪を重ねて、何も取り除かない"]] },
  compare: { text: 'A comparison of materials, processes and ideas, which lets the student decide to align with or challenge a tradition.', facts: s => { const d = tr(s); return [['with', d.name], ['decision', d.rel], ['why', d.why]]; } },
  studiotable: { text: "スタジオの机に3列で並ぶ: 素材、プロセス、アイデア。", facts: () => [['combinations', `${M.COMBOS}`]] },
  samples: { text: "素材見本。それぞれに、本来の性質(観察できる物理的なもの)と、解釈された性質(文脈で決まるもの)がある。", facts: () => [['materials', M.SEL.materials.join(', ')]] },
  processes: { text: "プロセス: 作品を作るための行動と決定。", facts: () => [['processes', M.SEL.processes.join(', ')]] },
  ideas: { text: "アイデア: 作品を作るのに用いた概念。見た目や文章に表れる。", facts: () => [['ideas', M.SEL.ideas.join(', ')]] },
  pick: { text: 'A selection. Choosing one component leads to questions about the others.', facts: s => { const p = pk(s); return [['material', M.SEL.materials[p.m]], ['inherent', p.inherent], ['interpreted', p.interpreted]]; } },
  asks: { text: "素材が呼ぶ問い: どう使えるか(プロセス)。何を連想させるか(アイデア)。", facts: s => { const p = pk(s); return [['process', M.SEL.processes[p.p]], ['idea', M.SEL.ideas[p.i]]]; } },
  critique: { text: `A group critique: ${M.VIEWERS} classmates give feedback, one formal kind of evaluation.`, facts: s => [['step', M.evalStep(M.U(s, 'evaluate'))]] },
  piece: { text: "仮の作品: 板、支柱、そして最初は離れて浮いている輪。", facts: s => [['ring', M.evalAt(M.U(s, 'evaluate')).rev > 0.5 ? "支柱の上に載っている" : "離れて浮いている"]] },
  parts3: { text: 'Components, identified individually with visual evidence for each.', facts: () => [['components', M.COMP.join(', ')]] },
  links: { text: "構成要素どうしの関係。弱いつながりを強めると、作品は統合へ近づく。", facts: s => [['pairs', `${M.LINKS}`], ["弱いつながり", M.evalAt(M.U(s, 'evaluate')).rev > 0.5 ? 'strengthened' : "アイデアと素材"]] },
};
