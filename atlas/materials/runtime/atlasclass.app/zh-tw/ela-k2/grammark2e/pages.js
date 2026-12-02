// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const of = k => M.WORDS1.filter(([, x]) => x === k).map(([w]) => w).join(', ');

export const PAGES = [
  {
    kicker: "第 7 章", title: "文法與字詞", sub: "字如何一起運作",
    body: `
      <p class="lede">字就像積木。我們把它們拼在一起,做成句子。</p>
      <p>在 <b>${M.SENT0.map(w => w[0]).join(' ').replace(' .', '.')}</b> 裡,frog 這個字說的是誰。jumps 這個字說的是青蛙做什麼。</p>
      <p>這一章要談字的種類,以及如何造出好句子。</p>`,
    cam: cam('open', 18, { dy: 0.3, el: 8 }), lit: 'verb0', look: {}, scene: 'open',
    fig: "用積木組成的句子",
  },
  {
    kicker: "7.1 · 幼兒園和 1 年級", title: "名詞與動詞", sub: "稱呼事物的字和動作的字",
    body: `
      <p class="lede"><b>名詞</b>是人、地方或東西的名稱:${of('noun')}。</p>
      <p><b>動詞</b>是動作,是你會做的事:${of('verb')}。</p>
      <p>看每個字放進它的盤子裡。</p>`,
    cam: cam('sort', 24, { dy: 0.2 }), lit: 'verbs1', look: {}, scene: 'sort',
    fig: "把名詞和動詞分類",
  },
  {
    kicker: "7.2 · 幼兒園和 1 年級", title: "不只一個", sub: "加上 -s 或 -es",
    body: `
      <p class="lede">要表示不只一個,我們通常加上 <b>-s</b>:${M.PL2.filter(([, e]) => e === 's').map(([w]) => `${w}, ${w}s`).join('; ')}。</p>
      <p>當字的結尾是 s、x、ch 或 sh 時,加上 <b>-es</b>:${M.PL2.filter(([, e]) => e === 'es').map(([w]) => `${w}, ${w}es`).join('; ')}。</p>
      <p>唸唸看 boxes。你可以聽到結尾多出來的那一部分。</p>`,
    cam: cam('plural', 22, { dy: 0.1 }), lit: 'end22', look: {}, scene: 'plural',
    fig: "一個和不只一個",
  },
  {
    kicker: "7.3 · 幼兒園和 1 年級", title: "大寫字母與句末標點", sub: "改正一個句子",
    body: `
      <p class="lede">這些地方要用<b>大寫字母</b>:</p>
      <ul class="rules">
        <li>句子的第一個字</li>
        <li>人的名字,像 Sam</li>
        <li>星期幾,像 Monday</li>
        <li>單字 I</li>
      </ul>
      <p>陳述句的結尾要用<b>句號</b>:<b>${M.FIXED3.join(' ')}${M.END3}</b></p>`,
    cam: cam('caps', 24, { dy: 0.2 }), lit: 'end3', look: {}, scene: 'caps',
    fig: "改正大寫字母和句末標點",
  },
  {
    kicker: "7.4 · 1、2 年級", title: "完整的句子", sub: "一個稱呼的部分和一個說明的部分",
    body: `
      <p class="lede">一個完整的句子有兩個部分。</p>
      <p><b>稱呼部分</b>說的是誰或什麼。<b>說明部分</b>說的是它們做了什麼。</p>
      <ul class="rules">${M.SENT4.map(([a, b]) => `<li><b>${a}</b> ${b}</li>`).join('')}</ul>
      <p>單獨一個 “${M.SENT4[0][0]}” 不是句子。鳥做了什麼?</p>`,
    cam: cam('sentences', 24, { dy: 0.2 }), lit: 'telling40', look: {}, scene: 'sentences',
    fig: "組成句子",
  },
  {
    kicker: "7.5 · 1、2 年級", title: "字的組成部分", sub: "用舊字造出新字",
    body: `
      <p class="lede"><b>字首</b>放在字的開頭。它會改變這個字的意思。</p>
      <ul class="rules">${M.PARTS5.filter(([p]) => M.PREFIX5.includes(p)).map(([p, w, m]) => `<li><b>${p}</b> + ${w} = <b>${p}${w}</b>: ${m}</li>`).join('')}</ul>
      <p>兩個小字也可以組成一個新字,叫做<b>複合字</b>:</p>
      <ul class="rules">${M.PARTS5.filter(([p]) => !M.PREFIX5.includes(p)).map(([p, w, m]) => `<li>${p} + ${w} = <b>${p}${w}</b>: ${m}</li>`).join('')}</ul>`,
    cam: cam('wordparts', 26, { dx: 1.2, dy: 0.2 }), lit: 'part50', look: {}, scene: 'wordparts',
    fig: "字首與複合字",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  the0: { text: "“The” 放在名詞前面。", facts: () => [['kind', "一個小字"]] },
  noun0: { text: "“frog” 是名詞:這個句子說的是誰。", facts: () => [['kind', 'noun']] },
  verb0: { text: "“jumps” 是動詞:青蛙做了什麼。", facts: () => [['kind', 'verb']] },
  end0: { text: "句號為句子收尾。", facts: () => [['mark', '.']] },
  nouns1: { text: "名詞是人、地方或東西的名稱。", facts: () => [['nouns', of('noun')]] },
  verbs1: { text: "動詞是動作。", facts: () => [['verbs', of('verb')]] },
  words1: { text: "要分類的字。", facts: s => [['sorted', `${M.sort1(s.c)} of ${M.WORDS1.length}`]] },
  ...each(M.PL2, ([w, e], r) => [[`word2${r}`, { text: `一個 ${w}。`, facts: () => [['one', w], ['more', `${w}${e}`]] }], [`end2${r}`, { text: `表示不只一個,就加 -${e}。`, facts: () => [['ending', `-${e}`]] }]]),
  sent3: { text: "改好的句子。", facts: () => M.CAPS3.map(j => [M.FIXED3[j].replace(',', ''), M.WHY3[j]]) },
  end3: { text: "句號為陳述句收尾。", facts: () => [["句末標點", M.END3]] },
  ...each(M.SENT4, ([a, b], r) => [[`naming4${r}`, { text: `${a}:稱呼部分。`, facts: () => [['tells', "誰或什麼"]] }], [`telling4${r}`, { text: `${b.replace('.', '')}:說明部分。`, facts: () => [['tells', "它們做了什麼"]] }]]),
  ...each(M.PARTS5, ([p, w, m], r) => [[`base5${r}`, { text: `字 ${w}。`, facts: () => [['word', w]] }], [`part5${r}`, { text: `${p}${w}: ${m}.`, facts: () => [["新單字", `${p}${w}`]] }]]),
};
