// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The article and every sentence quoted come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const article = M.ARTICLE.map(p => q(p.join(' '))).join('');
const S = i => M.SENTENCES[i];

export const PAGES = [
  {
    kicker: "第4章", title: "説明文を読む", sub: "中心的な考え、根拠、構成",
    body: `
      <p class="lede">説明文は、世の中のしくみを説明する文章です。うまく読むには、いちばん大事な点、それを支える事実、そして書き手が情報をどう組み立てたかを見つけます。</p>
      <p>この章では、短い記事「${M.TITLE}」を読みます。</p>
      ${article}`,
    cam: { target: [ST.dance + 0.2, 0, 0], az: -10, el: 12, dist: 50 }, lit: 'waggle', look: {}, scene: 'dance',
    fig: "The waggle dance, and the flight it points to",
  },
  {
    kicker: "4.1 · 6年生", title: "中心的な考えと、それを支える事柄", sub: "その文章がおもに何について書いているか",
    body: `
      <p class="lede"><b>中心的な考え</b>（主題）は、文章でいちばん大事な点です。<b>それを支える事柄</b>は、その考えを広げる事実、例、説明のことです。</p>
      <p>この記事の中心的な考え：「${M.CENTRAL}」あとの段落は、どれもこれを支えています。${M.DETAILS.map(d => d.text).join('; ')}。</p>
      <p>中心的な考えを見つけるには、どの段落にも共通することは何かを考えます。最初の段落が手がかりになることがよくあります（“She has told them where to go with a dance”）。次に確かめます。それぞれの事柄は、その考えを説明するのに役立っていますか。役立たないなら、中心的な考えの一部ではありません。</p>`,
    cam: { target: [ST.central, 0.2, 0], az: -6, el: 8, dist: 40 }, lit: 'idea', look: {}, scene: 'central',
    fig: "4本の支えをもつ中心的な考え",
  },
  {
    kicker: "4.2 · 7年生", title: "本文からの根拠を示す", sub: "いちばん強い支えを引用する",
    body: `
      <p class="lede">文章についての主張には、<b>根拠</b>が必要です。それが正しいと示す、本文のことばです。根拠には、強いものと弱いものがあります。</p>
      <p>主張：「${M.CLAIM}」図では、3つの文を順に試します。</p>
      <p>「${S(M.EVIDENCE[0].s)}」は<b>いちばん強い</b>根拠です。${M.EVIDENCE[0].why}。「${S(M.EVIDENCE[1].s)}」は<b>ある程度</b>支えになります。${M.EVIDENCE[1].why}。「${S(M.EVIDENCE[2].s)}」は<b>的はずれ</b>です。${M.EVIDENCE[2].why}。</p>
      <p>根拠を示すには、本文のことばをそのまま引用符に入れて、それが主張をどう支えるかを言います。1つでは足りないときは、いくつか使いましょう。</p>`,
    cam: { target: [ST.cite + 1.6, -0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'evidence', look: {}, scene: 'cite',
    fig: "3つの文、1つの主張",
  },
  {
    kicker: "4.3 · 6年生", title: "文章の構成", sub: "書き手が情報を組み立てるしかた",
    body: `
      <p class="lede"><b>文章構成</b>は、書き手が考えを組み立てるときの型です。よく使われる型は5つあります。</p>
      <table class="data"><tr><th>構成</th><th>目印になることば</th></tr>${M.STRUCTURES.map(s => `<tr><td>${s.name}</td><td><i>${s.signal}</i></td></tr>`).join('')}</table>
      <p>「${M.TITLE}」はおもに<b>描写</b>です。ダンスと、その各部分の意味を説明しています。その中で、2つ目の段落は<b>順序</b>を使っています（“Then she circles back”）。書き手は、いくつかの構成を混ぜることがよくあります。いちばん多くを占める構成を答えましょう。</p>
      <p>構成がわかると、ノートがとりやすくなります。順序は番号つきのリストに、比較は2列の表になります。</p>`,
    cam: { target: [ST.structures, 0, 0], az: 0, el: 8, dist: 48 }, lit: 'pointer', look: {}, scene: 'structures',
    fig: "5つの構成",
  },
  {
    kicker: "4.4 · 8年生", title: "段落が考えを組み立てるしくみ", sub: "どの文にも役割がある",
    body: `
      <p class="lede">よくできた段落では、どの文も、1つの大事な考えを広げる役割をもっています。</p>
      ${q(M.ARTICLE[M.PARA].join(' '))}
      <p>${M.ARTICLE[M.PARA].map((t, i) => `${M.ROLES[i].role}は、「${t}」で、${M.ROLES[i].does}。`).join(' ')}</p>
      <p>段落を分析するときは、それぞれの文が何を加えているかを言いましょう。考えを述べていますか。用語を定義していますか。例をあげていますか。原因を説明していますか。1文をぬいてみて、段落から何がなくなるか確かめましょう。</p>`,
    cam: { target: [ST.para, 0.2, 0], az: 0, el: 8, dist: 44 }, lit: 'topic', look: {}, scene: 'para',
    fig: "積み重なる3つの文",
  },
  {
    kicker: "4.5 · 6年生", title: "文章と図・写真をあわせて読む", sub: "ことばで言えないことを図が伝える",
    body: `
      <p class="lede">説明文には、よく<b>文章の工夫</b>が加えられます。見出し、写真、キャプション、地図、図などです。どれも、ことばだけでは伝わらない情報を加えます。</p>
      <p>この図は、記事のための図解です。左はハチの巣。ハチの waggle run（尻ふり走行）は、真上から右に${M.ANGLE}°かたむいています。右は、上から見た地面。花は、太陽から右に${M.ANGLE}°の方向にあります。文章では2つの角が等しいと言っていますが、図を見ると、それがわかります。</p>
      <p>図を使うときは、文章とあわせて読みます。それぞれの部分は何を表していて、どの文を説明しているでしょうか。ここでは、図は1つの文を説明しています。「${S(8)}」</p>
      <p>記事は、これを解き明かした科学者、カール・フォン・フリッシュで終わります。彼は${M.NOBEL.prize}年に${M.NOBEL.with.join(' and ')}とともに${M.NOBEL.year}ノーベル賞を受賞しました。</p>`,
    cam: { target: [ST.dance + 0.2, 0, 0], az: -18, el: 16, dist: 44 }, lit: 'flight', look: {}, scene: 'dance',
    fig: "ダンスの図解",
  },
];

export const PLATES = {
  comb: { text: "ハチの巣：暗い巣箱の中の、まっすぐ立った壁。その上で、真上は太陽を表します。", facts: () => [] },
  waggle: { text: "尻ふり走行：真上からの角度が、飛ぶ方向の太陽からの角度です。", facts: () => [['angle', `真上から右へ${M.ANGLE}°`]] },
  bee: { text: "ダンスをするハチ。まっすぐ進みながら体をふり、輪をえがいてもどります。", facts: s => { const b = M.bee(M.U(s, 'dance')); return [['now', b.run ? "尻ふり走行" : `もどりの輪、${b.side < 0 ? 'left' : 'right'}`]]; } },
  field: { text: "外を上から見たところ：巣箱、太陽の方向、花。", facts: () => [['flowers', `太陽から右へ${M.ANGLE}°`]] },
  flight: { text: "ダンスが伝える飛行。", facts: () => [['direction', `太陽から右へ${M.ANGLE}°`], ['distance', "走行の長さで示される"]] },
  pillars: { text: "支える事柄。あとの段落から1つずつ。", facts: () => M.DETAILS.map(d => [`paragraph ${d.para + 1}`, d.text]) },
  idea: { text: "記事全体の中心的な考え。", facts: () => [['idea', M.CENTRAL]] },
  article: { text: "記事。1文につき1本の棒。", facts: () => [['sentences', `${M.SENTENCES.length}`], ['paragraphs', `${M.ARTICLE.length}`]] },
  claim: { text: "根拠が必要な、記事についての主張。", facts: () => [['claim', M.CLAIM]] },
  evidence: { text: "根拠として出された文。いちばん強いものから的はずれなものまで。", facts: s => { const e = M.EVIDENCE[M.citeAt(M.U(s, 'cite'))]; return [["これ", e.strength]]; } },
  shapes: { text: "5つの文章構成。それぞれ、部分の形として描いています。", facts: () => [] },
  pointer: { text: "示している構成。", facts: s => { const st = M.STRUCTURES[M.structAt(M.U(s, 'structures'))]; return [['structure', st.name], ["合図のことば", st.signal]]; } },
  paragraph: { text: "3つ目の段落。文が順に積み重なっています。", facts: () => [['sentences', `${M.ARTICLE[M.PARA].length}`]] },
  topic: { text: "話題の文：段落が広げる考え。", facts: () => [['sentence', M.ARTICLE[M.PARA][0]]] },
};
