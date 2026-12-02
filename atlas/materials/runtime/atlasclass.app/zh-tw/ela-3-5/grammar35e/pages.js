// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The sentences come from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ex = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;
const SENT = M.SENT.map(s => s[0]).join(' ');

export const PAGES = [
  {
    kicker: "第 7 章", title: "文法與寫作慣例", sub: "詞性、時態、逗號和引號",
    body: `
      <p class="lede">文法是字詞怎麼組合成句子。書寫規範是大寫、標點和拼字的共同規則。</p>
      ${ex(SENT)}
      <p>在圖裡,這個句子裡的每個字都有它的工作。看看名詞一起升起,接著是動詞,然後是用來描述的字。</p>
      <p>知道每個字的工作,能幫你寫出清楚又正確的句子。</p>`,
    cam: cam('parts', 17, { az: -6, el: 6, dy: 0.8 }), lit: 'psSentence', look: {}, scene: 'parts',
    fig: "一個句子,一個字一個字看",
  },
  {
    kicker: "7.1 · 3–5 年級", title: "詞性", sub: "每個字做的工作",
    body: `
      <p class="lede">句子裡的每個字都是一種<b>詞性</b>:一種有自己工作的字。</p>
      ${rows(["詞性", 'job', 'examples'], M.POS)}
      <p>在「${SENT}」裡,名詞是 <i>dog</i>、<i>ball</i> 和 <i>yard</i>;動詞是 <i>chased</i>;<i>quickly</i> 是副詞;<i>across the yard</i> 是<b>介系詞片語</b>。</p>
      <p><i>A</i>、<i>an</i> 和 <i>the</i> 是<b>冠詞</b>,是形容詞中很小的一類。</p>`,
    cam: cam('parts', 17, { az: 6, el: 4, dy: 0.8 }), lit: 'psSentence', look: {}, scene: 'parts',
    fig: "依工作升起的字",
  },
  {
    kicker: "7.2 · 3–5 年級", title: "動詞時態", sub: "動作什麼時候發生",
    body: `
      <p class="lede">動詞的<b>時態</b>告訴我們動作什麼時候發生:在過去、現在或未來。</p>
      ${rows(['', ...M.TIMES], M.TENSES)}
      <ul class="rules">
        <li><b>進行式</b>表示動作正在進行:“I was walking when it started to rain.”</li>
        <li><b>完成式</b>表示動作在另一個時間之前已經完成:“By noon, I had walked two miles.”</li>
      </ul>
      <p>許多常見的動詞是<b>不規則動詞</b>:它們的過去式不是以 <i>-ed</i> 結尾。${M.IRREG.map(([a, b]) => `${a} → ${b}`).join(', ')}。</p>
      <p>讓時態保持一致。不要在故事中間從過去式換成現在式,除非時間真的改變了。</p>`,
    cam: cam('tense', 13, { az: -6, el: 4, dx: -1.2 }), lit: 'tnVerb', look: {}, scene: 'tense',
    fig: "Walk,從過去到未來",
  },
  {
    kicker: "7.3 · 3 年級", title: "一致", sub: "主詞與動詞、代名詞與它們所代替的名詞",
    body: `
      <p class="lede">動詞必須和主詞<b>一致</b>。一個主詞用單數動詞;一個以上就用複數動詞。</p>
      ${rows(['subject', 'verb', "人數"], M.AGREE)}
      <p>小訣竅:在現在式裡,單數主詞的動詞通常以 <i>-s</i> 結尾。“The dog run<b>s</b>.” “The dog<b>s</b> run.”</p>
      <p><b>代名詞</b>也必須一致。代名詞要和它所代替的名詞相配:</p>
      ${M.PRONOUN.map(ex).join('')}
      <p><i>Her</i> 代替 Maya(一個女孩);<i>their</i> 代替 the kids(一個以上)。</p>`,
    cam: cam('agree', 10, { az: 6, el: 4, dx: -0.4, dy: 0.4 }), lit: 'agVerb', look: {}, scene: 'agree',
    fig: "一個主詞和它一致的動詞",
  },
  {
    kicker: "7.4 · 3–4 年級", title: "複合句與複雜句", sub: "連接想法,並避免連寫句",
    body: `
      <p class="lede"><b>簡單句</b>有一個主詞和一個動詞。<b>複合句</b>用逗號和連接詞把兩個簡單句連起來。</p>
      ${ex(`${M.A4}${M.JOIN4} ${M.B4}.`)}
      <p>這些連接的字是<b>對等連接詞</b>:${M.FANBOYS.join(', ')}。</p>
      <p><b>複雜句</b>會連上一個不能單獨成立的想法,用的字像 <i>because</i>、<i>when</i> 和 <i>although</i>:</p>
      ${ex(M.COMPLEX)}
      <ul class="rules">
        <li><b>連寫句</b>把兩個句子擠在一起,中間沒有任何東西連接:<i>${M.RUNON}</i></li>
        <li><b>殘缺句</b>是句子的一部分,卻被寫得像是完整的句子:<i>${M.FRAG}</i></li>
      </ul>`,
    cam: cam('compound', 11, { az: -6, el: 4, dy: 0.6 }), lit: 'cpJoin', look: {}, scene: 'compound',
    fig: "連起來的兩個句子",
  },
  {
    kicker: "7.5 · 3–5 年級", title: "逗號", sub: "讀的人在哪裡停頓",
    body: `
      <p class="lede"><b>逗號</b>告訴讀的人在哪裡停頓,也避免想法擠在一起。</p>
      ${rows(["使用逗號", 'example'], M.COMMAS)}
      <p>清單最後 <i>and</i> 前面的逗號,常被稱為連續逗號。許多作者用它來把最後兩項分開。</p>`,
    cam: cam('commas', 11, { az: 6, el: 4, dy: 0.6 }), lit: 'cmCommas', look: {}, scene: 'commas',
    fig: "清單中的逗號",
  },
  {
    kicker: "7.6 · 3–4 年級", title: "引號", sub: "準確表示某人說了什麼",
    body: `
      <p class="lede"><b>引號</b>放在說話者的原話兩邊。它們成對出現:一個開頭,一個結尾。</p>
      ${rows(["說話者標示出現的位置", 'example'], M.QUOTES)}
      <ul class="rules">
        <li>逗號和句號放在結尾引號的<b>裡面</b>。屬於說話者原話的問號和驚嘆號也一樣。</li>
        <li>引文要以大寫字母開頭。</li>
        <li>每次換另一個人說話,就另起一段。</li>
      </ul>
      <p>短篇作品(歌曲、詩、故事)的標題也要放在引號裡。</p>`,
    cam: cam('quotes', 12, { az: -6, el: 4, dx: 0.4, dy: 0.4 }), lit: 'qtMarks', look: {}, scene: 'quotes',
    fig: "說出的話兩邊的引號",
  },
  {
    kicker: "7.7 · 3–4 年級", title: "容易混淆的字、大寫與所有格", sub: "讀的人會注意到的小地方",
    body: `
      <p class="lede">有些字聽起來一樣,但拼法不同,意思也不同。要依意思來選。</p>
      ${rows(['word', 'means', 'example'], M.MIXED)}
      ${rows(['words', 'examples'], M.MORE_MIXED)}
      <ul class="rules">
        <li><b>大寫</b>用在句子和名字的開頭,以及標題裡重要的字:<i>The Cat in the Hat</i>。</li>
        <li><b>所有格</b>表示東西是誰的:一個女孩的腳踏車(<i>girl’s</i>),兩個女孩的腳踏車(<i>girls’</i>)。</li>
      </ul>`,
    cam: cam('mixed', 10.5, { az: 6, el: 4, dx: -0.4 }), lit: 'mxWords', look: {}, scene: 'mixed',
    fig: "There, their, they’re",
  },
];

export const PLATES = {
  psSentence: { text: "一個句子:升起的字屬於同一種詞性。", facts: s => { const p = M.pos1(s.c); return [["目前顯示", `${p}s`], ['words', M.SENT.filter(w => w[1] === p).map(w => w[0].replace('.', '')).join(', ')]]; } },
  tnLine: { text: "時間,從過去到未來。", facts: () => M.TIMES.map((t, i) => [t, M.TENSES[0][i + 1]]) },
  tnVerb: { text: "動詞 walk,在每種時態裡的樣子。", facts: s => { const [r, k] = M.tense2(s.c); return [['tense', `${M.TENSES[r][0]} ${M.TIMES[k]}`], ['verb', M.TENSES[r][k + 1]]]; } },
  agSubject: { text: "主詞:這個句子在說的是誰或什麼。", facts: s => [['subject', M.AGREE[M.agree3(s.c)][0]], ["人數", M.AGREE[M.agree3(s.c)][2]]] },
  agVerb: { text: "動詞會改變,以和主詞一致。", facts: s => [['verb', M.AGREE[M.agree3(s.c)][1]]] },
  cpA: { text: "一個簡單句。", facts: () => [['sentence', M.A4]] },
  cpB: { text: "另一個簡單句。", facts: () => [['sentence', M.B4]] },
  cpJoin: { text: "一個逗號和一個連接詞把它們連起來。", facts: () => [["連接的字", M.JOIN4.trim()], ['conjunctions', M.FANBOYS.join(', ')]] },
  cmList: { text: "三樣東西的清單。", facts: () => [['items', "apples, grapes, cheese"]] },
  cmCommas: { text: "清單中各項之間的逗號。", facts: () => [['rule', M.COMMAS[0][0]]] },
  qtSpoken: { text: "說話者的原話。", facts: () => [['spoken', M.SPOKEN.join(' ')]] },
  qtMarks: { text: "引號在它們兩邊打開和關上。", facts: () => [['sentence', M.QUOTES[0][1]]] },
  mxSlots: { text: "三個句子,每個都缺一個字。", facts: () => M.MIXED.map(([w, , e]) => [w, e]) },
  mxWords: { text: "三個聽起來一樣的字。", facts: () => M.MIXED.map(([w, m]) => [w, m]) },
};
