// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const of = k => M.WORDS1.filter(([, x]) => x === k).map(([w]) => w).join(', ');

export const PAGES = [
  {
    kicker: "第7章", title: "文法と言葉", sub: "ことばがどう組み合わさるか",
    body: `
      <p class="lede">ことばは、ブロックのようです。組み合わせて、文をつくります。</p>
      <p><b>${M.SENT0.map(w => w[0]).join(' ').replace(' .', '.')}</b>では、frog ということばが「だれ」を表します。jumps ということばは、カエルが何をするかを表します。</p>
      <p>この章では、ことばの種類と、よい文の組み立て方を学びます。</p>`,
    cam: cam('open', 18, { dy: 0.3, el: 8 }), lit: 'verb0', look: {}, scene: 'open',
    fig: "ブロックでできた文",
  },
  {
    kicker: "7.1 · 幼稚園と1年生", title: "名詞と動詞", sub: "ものの名前を表すことばと、動きを表すことば",
    body: `
      <p class="lede"><b>名詞</b>は、人、場所、ものの名前です：${of('noun')}。</p>
      <p><b>動詞</b>は、動きで、あなたがすることです：${of('verb')}。</p>
      <p>それぞれのことばが、トレーに入るところを見ましょう。</p>`,
    cam: cam('sort', 24, { dy: 0.2 }), lit: 'verbs1', look: {}, scene: 'sort',
    fig: "名詞と動詞を分ける",
  },
  {
    kicker: "7.2 · 幼稚園と1年生", title: "複数", sub: "-s や -es をつける",
    body: `
      <p class="lede">2つ以上を表すときは、ふつう <b>-s</b> をつけます：${M.PL2.filter(([, e]) => e === 's').map(([w]) => `${w}, ${w}s`).join('; ')}。</p>
      <p>ことばが s、x、ch、sh で終わるときは、<b>-es</b> をつけます：${M.PL2.filter(([, e]) => e === 'es').map(([w]) => `${w}, ${w}es`).join('; ')}。</p>
      <p>boxes と言ってみましょう。終わりに、よぶんな音が聞こえます。</p>`,
    cam: cam('plural', 22, { dy: 0.1 }), lit: 'end22', look: {}, scene: 'plural',
    fig: "1つと、2つ以上",
  },
  {
    kicker: "7.3 · 幼稚園と1年生", title: "大文字と文末の記号", sub: "文を直す",
    body: `
      <p class="lede"><b>大文字</b>を使うところ：</p>
      <ul class="rules">
        <li>文のはじめのことば</li>
        <li>人の名前（Sam など）</li>
        <li>曜日（Monday など）</li>
        <li>ことば I</li>
      </ul>
      <p>ものごとを伝える文は、<b>ピリオド</b>で終わります：<b>${M.FIXED3.join(' ')}${M.END3}</b></p>`,
    cam: cam('caps', 24, { dy: 0.2 }), lit: 'end3', look: {}, scene: 'caps',
    fig: "大文字と文末の記号を直す",
  },
  {
    kicker: "7.4 · 1・2年生", title: "完全な文", sub: "「だれ・なに」の部分と「どうする」の部分",
    body: `
      <p class="lede">完全な文には、2つの部分があります。</p>
      <p><b>「だれ・なに」の部分</b>は、だれか、なにかを表します。<b>「どうする」の部分</b>は、それがすることを表します。</p>
      <ul class="rules">${M.SENT4.map(([a, b]) => `<li><b>${a}</b> ${b}</li>`).join('')}</ul>
      <p>“${M.SENT4[0][0]}” だけでは、文ではありません。鳥は何をするのでしょう。</p>`,
    cam: cam('sentences', 24, { dy: 0.2 }), lit: 'telling40', look: {}, scene: 'sentences',
    fig: "文を組み立てる",
  },
  {
    kicker: "7.5 · 1・2年生", title: "ことばの部分", sub: "もとのことばから新しいことば",
    body: `
      <p class="lede"><b>接頭辞</b>は、ことばのはじめにつきます。ことばの意味を変えます。</p>
      <ul class="rules">${M.PARTS5.filter(([p]) => M.PREFIX5.includes(p)).map(([p, w, m]) => `<li><b>${p}</b> + ${w} = <b>${p}${w}</b>: ${m}</li>`).join('')}</ul>
      <p>2つの小さなことばが、1つの新しいことばになることもあります。これを<b>複合語</b>といいます：</p>
      <ul class="rules">${M.PARTS5.filter(([p]) => !M.PREFIX5.includes(p)).map(([p, w, m]) => `<li>${p} + ${w} = <b>${p}${w}</b>: ${m}</li>`).join('')}</ul>`,
    cam: cam('wordparts', 26, { dx: 1.2, dy: 0.2 }), lit: 'part50', look: {}, scene: 'wordparts',
    fig: "接頭辞と複合語",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  the0: { text: "“The” は名詞の前に来る。", facts: () => [['kind', "小さなことば"]] },
  noun0: { text: "“frog” は名詞：文が「だれ」について言っているか。", facts: () => [['kind', 'noun']] },
  verb0: { text: "“jumps” は動詞：カエルがすること。", facts: () => [['kind', 'verb']] },
  end0: { text: "ピリオドが文を終わらせる。", facts: () => [['mark', '.']] },
  nouns1: { text: "名詞は、人、場所、ものの名前。", facts: () => [['nouns', of('noun')]] },
  verbs1: { text: "動詞は動き。", facts: () => [['verbs', of('verb')]] },
  words1: { text: "分けることば。", facts: s => [['sorted', `${M.sort1(s.c)} of ${M.WORDS1.length}`]] },
  ...each(M.PL2, ([w, e], r) => [[`word2${r}`, { text: `1つの${w}。`, facts: () => [['one', w], ['more', `${w}${e}`]] }], [`end2${r}`, { text: `2つ以上のときは -${e} をつける。`, facts: () => [['ending', `-${e}`]] }]]),
  sent3: { text: "直した文。", facts: () => M.CAPS3.map(j => [M.FIXED3[j].replace(',', ''), M.WHY3[j]]) },
  end3: { text: "ピリオドは、ものごとを伝える文を終わらせる。", facts: () => [["文末の記号", M.END3]] },
  ...each(M.SENT4, ([a, b], r) => [[`naming4${r}`, { text: `${a}：「だれ・なに」の部分。`, facts: () => [['tells', "だれ・なに"]] }], [`telling4${r}`, { text: `${b.replace('.', '')}：「どうする」の部分。`, facts: () => [['tells', "どうする"]] }]]),
  ...each(M.PARTS5, ([p, w, m], r) => [[`base5${r}`, { text: `ことば ${w}。`, facts: () => [['word', w]] }], [`part5${r}`, { text: `${p}${w}: ${m}.`, facts: () => [["新しい言葉", `${p}${w}`]] }]]),
};
