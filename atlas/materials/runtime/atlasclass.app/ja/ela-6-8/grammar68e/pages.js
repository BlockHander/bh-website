// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every example sentence comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const [dep, ind] = M.CLAUSES;

export const PAGES = [
  {
    kicker: "第8章", title: "文法と文", sub: "文の組み立て方",
    body: `
      <p class="lede">文法は、言葉を文にするきまりです。きまりを知っていると、ぐうぜんではなく、考えて文を組み立てられます。</p>
      <p>この章では、文を、節に、種類に、言葉のはたらきに分けます。図は、1つの文から始まります。</p>
      ${q(M.SENTENCE)}`,
    cam: { target: [ST.clause, -0.4, 0], az: 0, el: 8, dist: 64 }, lit: 'independent', look: {}, scene: 'clause',
    fig: "1つの文、2つの節",
  },
  {
    kicker: "8.1 · 7年生", title: "句と節", sub: "主語と動詞がある言葉のまとまりと、ない言葉のまとまり",
    body: `
      <p class="lede"><b>節</b>（クローズ）は、主語と動詞がある言葉のまとまりです。<b>句</b>（フレーズ）は、その組がない言葉のまとまりです。</p>
      <p>“${M.SENTENCE}”には、節が2つあります。“${ind.text}”は<b>独立節</b>です。${ind.why}。“${dep.text}”は<b>従属節</b>です。${dep.why}。<i>when, because, although, if</i>や<i>since</i>のような言葉が、従属節を始めます。</p>
      <p>句はくわしい情報をくわえますが、それだけでは文になりません。${M.PHRASES.map(p => `“${p}”`).join(', ')}。従属節だけでは<b>文のかけら</b>（フラグメント）になります。“When the bell rang.” 独立節につなげましょう。</p>`,
    cam: { target: [ST.clause, -0.4, 0], az: -6, el: 10, dist: 58 }, lit: 'pairs', look: {}, scene: 'clause',
    fig: "動詞とむすばれた主語",
  },
  {
    kicker: "8.2 · 7年生", title: "文の4つの種類", sub: "単文、重文、複文、重複文",
    body: `
      <p class="lede">文は、ふくんでいる節で名前がつきます。</p>
      <table class="data"><tr><th>種類</th><th>節</th><th>例</th></tr>${M.TYPES.map(t => `<tr><td>${t.name}</td><td>${t.parts.map(p => p === 'I' ? 'independent' : 'dependent').join(' + ')}</td><td>${t.ex}</td></tr>`).join('')}</table>
      <p>2つの独立節は、コンマと等位接続詞（<i>${M.FANBOYS.join(', ')}</i>）か、セミコロンでつなぎます。コンマだけでつなぐと、<b>コンマスプライス</b>になります。4つの種類をまぜると、文章が読みやすくなり、考えどうしの関係を見せられます。</p>`,
    cam: { target: [ST.types - 1.4, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'typeshown', look: {}, scene: 'types',
    fig: "ふくまれる節でわけた文",
  },
  {
    kicker: "8.3 · 8年生", title: "準動詞", sub: "動名詞、分詞、不定詞",
    body: `
      <p class="lede"><b>準動詞</b>は、動詞の形で、ほかの品詞としてはたらくものです。</p>
      ${M.VERBALS.map(v => `<p><b>${v.name}</b>（“${v.form}”）は、${v.job}としてはたらきます。${v.ex}</p>`).join('')}
      <p>動名詞と現在分詞は、見た目が同じです（どちらも<i>-ing</i>でおわります）。はたらきでくべつします。動名詞はものの名前をあらわします（“Swimming is…”）。分詞は名詞を説明します（“the swimming dog”）。</p>`,
    cam: { target: [ST.verbals, -0.4, 0], az: 0, el: 6, dist: 53 }, lit: 'verbal', look: {}, scene: 'verbals',
    fig: "1つの動詞、3つのはたらき",
  },
  {
    kicker: "8.4 · 8年生", title: "能動態と受動態", sub: "だれが動作をするか、だれが先に来るか",
    body: `
      <p class="lede"><b>能動態</b>では、主語が動作をします。<b>受動態</b>では、主語が動作を受けます。</p>
      ${q(`Active: ${M.ACTIVE.join(' ')}`)}${q(`Passive: ${M.PASSIVE.join(' ')}`)}
      <p>受動態は、<i>be</i>の形と過去分詞（<i>was chased</i>）を使い、動作をする人は“by”の句に動くか、きえます。“The window was broken.” だれによって、でしょう。</p>
      <p>能動態のほうが、たいていわかりやすく、力強いです。受動態は、動作をした人がわからないときやどうでもよいとき（“The museum was built in 1902”）、または動作を受けたものに読む人の目を向けたいときに使います。</p>`,
    cam: { target: [ST.voice, 0.4, 0], az: 0, el: 10, dist: 42 }, lit: 'doer', look: {}, scene: 'voice',
    fig: "動作をする人が動く",
  },
  {
    kicker: "8.5 · 7年生", title: "場所をまちがえた修飾語", sub: "まちがった場所にある説明の言葉",
    body: `
      <p class="lede"><b>修飾語</b>は、ほかの言葉を説明します。説明する言葉のすぐとなりに置かないと、文が思ってもいないことを言ってしまいます。</p>
      ${q(`${M.WRONG.join(' ')}`)}
      <p>ここでは、“driving to school”が“a deer”のとなりにあるので、シカが運転しているように見えます。運転していた人のとなりへ動かしましょう。</p>
      ${q(`${M.RIGHT.join(' ')}`)}
      <p><b>ぶらさがった修飾語</b>は、文の中に説明する相手がまったくありません。“Walking home, the rain started.”（雨は歩いていません。）だれがしたのかを入れて直します。“Walking home, I got caught in the rain.”</p>`,
    cam: { target: [ST.modifier, 0.4, 0], az: 0, el: 10, dist: 42 }, lit: 'modifier', look: {}, scene: 'modifier',
    fig: "修飾語を動かす",
  },
];

export const PLATES = {
  dependent: { text: "従属節。主語と動詞はあるが、まとまった考えではない。", facts: () => [['clause', dep.text]] },
  independent: { text: "独立節。まとまった考え。", facts: () => [['clause', ind.text]] },
  pairs: { text: "どの節も、主語がその動詞とむすばれている。", facts: () => [['dependent', "bell / rang"], ['independent', "students / left"]] },
  clauses: { text: "節のブロック。高いのは独立節、低いのは従属節。", facts: () => M.TYPES.map(t => [t.name, t.parts.map(p => p === 'I' ? 'independent' : 'dependent').join(' + ')]) },
  typeshown: { text: "しめされている文の種類。", facts: s => { const t = M.TYPES[M.typeAt(M.U(s, 'types'))]; return [['type', t.name], ['example', t.ex]]; } },
  verb: { text: `動詞“${M.VERB}”。`, facts: () => [] },
  jobs: { text: "準動詞ができる3つのはたらき。", facts: () => M.VERBALS.map(v => [v.name, v.job]) },
  verbal: { text: "はたらきをする形の動詞。", facts: s => { const v = M.VERBALS[M.verbalAt(M.U(s, 'verbals'))]; return [['verbal', v.name], ['form', v.form]]; } },
  doer: { text: "動作をする人。the dog。", facts: s => [['voice', M.voiceU(M.U(s, 'voice')) > 0.5 ? 'passive' : 'active']] },
  receiver: { text: "動作を受けるもの。the ball。", facts: () => [] },
  verbpart: { text: "動詞。能動態では“chased”、受動態では“was chased”。", facts: () => [] },
  words: { text: "文のほかの部分。", facts: () => [] },
  modifier: { text: "修飾語“driving to school”。", facts: s => [['describes', M.fixU(M.U(s, 'modifier')) > 0.5 ? "I（正しい）" : "a deer（まちがい）"]] },
  target: { text: "修飾語がつながる言葉。", facts: () => [] },
};
