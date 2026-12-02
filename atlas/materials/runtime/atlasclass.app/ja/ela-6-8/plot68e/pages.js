// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The story and every line quoted come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const ev = M.EVENTS;

export const PAGES = [
  {
    kicker: "第1章", title: "筋・対立・登場人物", sub: "物語はどう組み立てられ、何が物語を動かすか",
    body: `
      <p class="lede">物語は、出来事の連なりです。何かが登場人物に立ちはだかり、緊張が高まり、どこかで決着がつきます。</p>
      <p>この章では、短い物語 “The Kite” を追います。12歳の Nadia は、亡くなった祖父の設計図から凧を作り、町の祭りで飛ばします。図では、物語の出来事を方眼紙の上に立て、その高さが、出来事の緊張の高さを表します。</p>`,
    cam: { target: [ST.arc, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'climax', look: {}, scene: 'arc',
    fig: "The plot arc of “The Kite”",
  },
  {
    kicker: "1.1 · 6年生", title: "プロットの弧", sub: "発端、展開、クライマックス、下降、結末",
    body: `
      <p class="lede">たいていの物語は、5つの段階を進みます。これらをあわせて<b>プロットの弧</b>といいます。</p>
      <p><b>発端</b>（exposition）では、登場人物と設定が紹介されます。${ev[0].what}。<b>展開</b>（rising action）では、問題が起こって緊張が高まります。${ev[1].what}、次に${ev[2].what}、そして${ev[3].what}。</p>
      <p><b>クライマックス</b>は転換点で、緊張がいちばん高まり、中心の対立に決着がつく瞬間です。${ev[M.CLIMAX].what}。<b>下降</b>（falling action）では、クライマックスがもたらしたことが描かれます。${ev[5].what}。<b>結末</b>（resolution）で、物語は締めくくられます。${ev[6].what}。</p>
      <p>図の高さは、測定ではなく、読みとりです。ある場面がどれだけ緊張しているかは、読み手によって意見が分かれることもありますが、クライマックスは、結果が決まるところです。</p>`,
    cam: { target: [ST.arc, 0, 0], az: -12, el: 8, dist: 44 }, lit: 'climax', look: {}, scene: 'arc',
    fig: "5つの段階、7つの出来事",
  },
  {
    kicker: "1.2 · 6年生", title: "対立", sub: "プロットを動かすあらそい",
    body: `
      <p class="lede"><b>対立</b>（conflict）は、向かい合う力どうしのあらそいです。対立がなければ、何も起こりません。</p>
      <p><b>外面的</b>な対立は、登場人物を外のものと向かい合わせます。ほかの人（<b>人物 対 人物</b>）、自然の力（<b>人物 対 自然</b>）、法律・習慣・集団（<b>人物 対 社会</b>）です。<b>内面的</b>な対立は、登場人物自身の心の中のあらそい（<b>人物 対 自分</b>）です。</p>
      <p>Nadia は、この4つすべてに向き合います。${M.CONFLICTS.map(c => `${c.kind}では、${c.what}。`).join(' ')}たいていの物語には、クライマックスで決着がつく、中心の対立が1つあります。“The Kite” では、それは Nadia と風、そして彼女自身の迷いとの対立です。</p>`,
    cam: { target: [ST.conflict, 0.5, -1], az: 18, el: 14, dist: 40 }, lit: 'nadia', look: {}, scene: 'conflict',
    fig: "4種類の対立",
  },
  {
    kicker: "1.3 · 7年生", title: "物語の要素はどう作用しあうか", sub: "設定、人物、プロットはたがいを形づくる",
    body: `
      <p class="lede">物語の各部分は、ばらばらではありません。設定が出来事を引き起こし、出来事が登場人物を変え、登場人物の選択がプロットを動かします。</p>
      <p>“The Kite” の設定は${M.ELEMENTS.setting}です。${M.LINKS.map(l => `${l.how[0].toUpperCase()}${l.how.slice(1)}.`).join(' ')}</p>
      <p>作用しあいを説明するには、2つの要素と、その変化をあげます。「物語の舞台は丘だ」だけでなく、「丘の風が、Nadia を試す急降下を<i>引き起こす</i>」のように言います。<i>causes</i>、<i>forces</i>、<i>leads to</i>、<i>changes</i> のようなことばが、つながりを示します。</p>`,
    cam: { target: [ST.interact, 0.2, 0], az: 0, el: 6, dist: 42 }, lit: 'links', look: {}, scene: 'interact',
    fig: "設定、人物、プロット",
  },
  {
    kicker: "1.4 · 6年生", title: "登場人物はどう変わるか", sub: "変化する人物と変化しない人物、そして動機",
    body: `
      <p class="lede"><b>変化する</b>（dynamic）人物は、物語のあいだに大切なところで変わります。<b>変化しない</b>（static）人物は、そのままです。</p>
      <p>初めの Nadia は、自分にも古めかしい凧にも自信がありません。終わりには、自分の判断を信じています。変化が起こるのはクライマックスで、彼女が祖父の助言どおりに行動するときです。彼女は変化する人物です。</p>
      <p>祭りのきびしい審査員、Mrs. Ortiz は、終わりも初めと同じようにきびしいままです。彼女は変化しない人物です。変化しない人物が弱いわけではありません。彼女の変わらない基準があるから、Nadia の勝利に意味が生まれるのです。</p>
      <p>変化をたどるには、初めと終わりで、人物が言うこと、すること、考えることをくらべ、その差を生んだ出来事を探します。人物が何を望んでいるかも考えましょう。Nadia の<b>動機</b>は祖父をたたえることで、だから彼女は祖父の助言にかけるのです。</p>`,
    cam: { target: [ST.change - 1, -0.8, 0], az: -6, el: 10, dist: 44 }, lit: 'nadia2', look: {}, scene: 'change',
    fig: "自信ときびしさ、初めから終わりまで",
  },
  {
    kicker: "1.5 · 8年生", title: "会話文と出来事", sub: "物語を進める、人物を表す、選択をせまる行",
    body: `
      <p class="lede">よい会話文には、はたらきがあります。1つの行が、<b>話を進める</b>、<b>人物を表す</b>、<b>決断を引き起こす</b>ことがあります。</p>
      ${M.PARAS.map(ix => q(ix.map(i => M.DIALOGUE[i]).join(' '))).join('')}
      <p>${M.ROLES.map(r => `1つの行が${r.role}：${r.why}。`).join(' ')}</p>
      <p>会話文の行が何をしているかを説明するときは、その行を引用し、それによって何が変わるかを言います。かかっているもの、人物についてわかること、人物が次にすることなどです。</p>`,
    cam: { target: [ST.dialogue, 0, 0], az: 0, el: 5, dist: 46 }, lit: 'roles', look: {}, scene: 'dialogue',
    fig: "会話文の行がもつ3つのはたらき",
  },
];

export const PLATES = {
  board: { text: "物語の方眼紙：各出来事がどこにあり、どれだけ緊張しているか（読みとり）。", facts: () => [['stages', M.PARTS.join(', ')]] },
  events: { text: "“The Kite” の出来事。それぞれ、緊張の高さで立っています。", facts: () => [['events', `${ev.length}`]] },
  climax: { text: "クライマックス：転換点で、中心の対立に決着がつく。", facts: () => [['event', ev[M.CLIMAX].what]] },
  reader: { text: "読み手が物語のどこまで進んだか。", facts: s => { const k = M.eventAt(M.readAt(M.U(s, 'arc'))); return [['stage', k < 0 ? "冒頭" : ev[k].part]]; } },
  nadia: { text: "主人公の Nadia：すべての対立が彼女にのしかかる。", facts: s => [['now', M.CONFLICTS[M.conflictAt(M.U(s, 'conflict'))].kind]] },
  cc: { text: "ライバルの Theo：ほかの人との対立。", facts: () => [['type', 'external']] },
  cs: { text: "彼女の迷い：自分の心の中の対立。", facts: () => [['type', 'internal']] },
  cn: { text: "風：自然との対立。", facts: () => [['type', 'external']] },
  cy: { text: "祭りの規則とその背後の人々：社会との対立。", facts: () => [['type', 'external']] },
  elements: { text: "設定とプロット、物語の要素のうちの2つ。", facts: () => [['setting', M.ELEMENTS.setting], ['plot', M.ELEMENTS.plot]] },
  who: { text: "人物は、設定とプロットに形づくられ、またプロットを形づくる。", facts: () => [['character', M.ELEMENTS.character]] },
  links: { text: "1つの要素が、別の要素を変える。", facts: s => { const L = M.LINKS[M.linkAt(M.U(s, 'interact'))]; return [['link', `${L.from} → ${L.to}`]]; } },
  timeline: { text: "物語の初めから終わりまで。出来事ごとに1か所ずつ。", facts: () => [['events', `${ev.length}`]] },
  nadia2: { text: "Nadia の自信（読みとり）：クライマックスまでは低く、そのあとは高い。", facts: s => [['now', M.level(M.NADIA, M.changeAt(M.U(s, 'change'))).toFixed(1)], ["初め → 終わり", `${M.NADIA[0]} → ${M.NADIA.at(-1)}`]] },
  ortiz: { text: "Mrs. Ortiz のきびしさ：どの場面でも同じ。", facts: () => [["初め → 終わり", `${M.ORTIZ[0]} → ${M.ORTIZ.at(-1)}`]] },
  passage: { text: "“The Kite” の急降下を、ほとんど会話文だけで語ったもの。", facts: () => [['lines', `${M.DIALOGUE.length}`]] },
  roles: { text: "会話文の行ができる3つのはたらき。", facts: s => { const r = M.ROLES[M.roleAt(M.U(s, 'dialogue'))]; return [["この行", r.role]]; } },
};
