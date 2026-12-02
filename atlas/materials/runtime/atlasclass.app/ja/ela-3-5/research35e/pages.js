// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The project comes from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ex = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;

export const PAGES = [
  {
    kicker: "第8章", title: "調べ学習と発表", sub: "問い、メモ、資料、話すこと",
    body: `
      <p class="lede">調べ学習は、本当の問いの答えをさがして、学んだことをつたえることです。</p>
      ${ex(M.QUESTION)}
      <p>図は、調べ学習のサイクルです。赤いトークンはプロジェクトで、問う、さがす、メモをとる、つたえるとまわります。答えから新しい問いがうまれて、サイクルがまた始まることもよくあります。</p>`,
    cam: cam('cycle', 9, { az: -6, el: 6 }), lit: 'cyProject', look: {}, scene: 'cycle',
    fig: "調べ学習のサイクル",
  },
  {
    kicker: "8.1 · 3–5年生", title: "みじかい調べ学習", sub: "問いから答えまで",
    body: `
      <p class="lede">みじかい調べ学習は、本当に答えを知りたい問いから始まり、その問いに答えられたときに終わります。</p>
      ${rows(['step', "やること"], M.CYCLE)}
      <p>よい調べる問いは、大きすぎず（“What are birds?”）、小さすぎません（“What color is a hummingbird?”）。答えるのに、いくつかの事実が必要です。</p>
      <p>いくつかの資料を使うと、どれも同じことを言っているか、たしかめられます。</p>`,
    cam: cam('cycle', 9, { az: 6, el: 4 }), lit: 'cyStations', look: {}, scene: 'cycle',
    fig: "問う、さがす、メモをとる、つたえる",
  },
  {
    kicker: "8.2 · 3–5年生", title: "メモをとる", sub: "事実を集めて分ける",
    body: `
      <p class="lede">メモはみじかく書きます。必要な事実だけを、少ない言葉で。書きながら、グループに分けましょう。</p>
      ${rows(['note', 'group'], M.NOTES)}
      <p>それぞれの事実を、どこで知ったかも書いておきます。さいごに、<b>資料</b>の一覧を書きましょう。</p>
      <ul class="rules">${M.SOURCES.map(([, s]) => `<li>${s}</li>`).join('')}</ul>
      <p>その資料が信じられるか、たしかめましょう。だれが作ったのか。その分野をよく知っているか。新しい情報か。</p>`,
    cam: cam('notes', 11.5, { az: -6, el: 4, dx: -1 }), lit: 'ntCards', look: {}, scene: 'notes',
    fig: "資料から取ったメモを分ける",
  },
  {
    kicker: "8.3 · 4–5年生", title: "言いかえるか、引用するか", sub: "資料の考えを正直に使う",
    body: `
      <p class="lede">資料が言っていることを使うときは、自分の言葉で書くか、そのまま引用します。どちらでも、資料の名前を書きます。</p>
      ${ex(M.SOURCE3.join(' '))}
      <p><b>言いかえ</b>は、事実は同じで、言葉をかえることです: <i>${M.PARA3.join(' ')}</i></p>
      <p><b>引用</b>は、元の言葉をそのまま、引用符の中に書きます。</p>
      ${ex(M.QUOTE3)}
      <p>人の言葉をうつして、自分のものとして出すことは<b>ひょうせつ</b>です。ごまかしの1つです。</p>`,
    cam: cam('para', 15, { az: 6, el: 4, dy: 0.2 }), lit: 'paNew', look: {}, scene: 'para',
    fig: "同じ事実を、新しい言葉で",
  },
  {
    kicker: "8.4 · 3–5年生", title: "話し合い", sub: "グループで話して聞く",
    body: `
      <p class="lede">よい話し合いでは、みんなに順番がまわり、1人1人が人の言ったことにつなげます。</p>
      <ul class="rules">${M.RULES4.map(r => `<li>${r}</li>`).join('')}</ul>
      <p>話しはじめの文が役に立ちます。</p>
      <ul class="rules">${M.STEMS.map(s => `<li><i>${s}</i></li>`).join('')}</ul>
      <p>さいごに、グループが決めたことと、まだ気になっていることをまとめます。</p>`,
    cam: cam('circle', 8, { az: 6, el: 18, dy: 0.2 }), lit: 'dsToken', look: {}, scene: 'circle',
    fig: "順番に話す",
  },
  {
    kicker: "8.5 · 3〜5年生", title: "発表", sub: "見せる資料を使って、グループに話す",
    body: `
      <p class="lede">発表は、学んだことをつたえることです。順番に、事実とくわしいことをそえて話し、聞き手がよく分かるようにします。</p>
      ${rows(["すること", 'how'], M.TIPS)}
      <p>ポスター、図、みじかい動画のような<b>見せる資料</b>は、ただのかざりではなく、中心になる考えを分かりやすくするものです。図では、話し手がそこまで進むと、1まいずつ光ります。</p>
      <p>まず声に出して練習しましょう。時間もはかります。</p>`,
    cam: cam('present', 11.5, { az: 10, el: 8, dx: 0.6, dy: 0.4 }), lit: 'prSpeaker', look: {}, scene: 'present',
    fig: "話し手、ポスター、聞き手",
  },
  {
    kicker: "8.6 · 3–5年生", title: "聞き取り", sub: "話し手の理由としょうこを聞く",
    body: `
      <p class="lede">よい聞き手は、ただ聞くだけではありません。話し手の言うことを、<b>理由</b>とそのための<b>しょうこ</b>に分けます。</p>
      ${rows(['heard', "それは"], M.TALK.map(([k, t]) => [t, k]))}
      <p>それから、聞いたことについてしつ問します。“Where did you find that?”や“Can you give an example?”などです。</p>
      <p>しょうこのない理由に気づきましょう。そこが、たずねるところです。</p>`,
    cam: cam('listen', 12.5, { az: -6, el: 6, dx: 0.8, dy: 0.4 }), lit: 'lsPoints', look: {}, scene: 'listen',
    fig: "理由としょうこを分ける",
  },
];

export const PLATES = {
  cyStations: { text: "調べ学習の4つのステップ。", facts: () => M.CYCLE },
  cyProject: { text: "サイクルをまわるプロジェクト。", facts: s => [['now', M.CYCLE[Math.floor(M.lap1(s.c)) % M.CYCLE.length][0]], ['question', M.QUESTION]] },
  ntSources: { text: "事実がどこから来るか。", facts: () => M.SOURCES },
  ntCards: { text: "1まいのカードに1つの事実。グループに分ける。", facts: () => M.NOTES },
  paSource: { text: "資料の言葉そのまま。", facts: () => [['source', M.SOURCE3.join(' ')]] },
  paNew: { text: "同じ事実を、新しい言葉で。青い言葉だけが残る。", facts: () => [['paraphrase', M.PARA3.join(' ')], ['kept', M.KEPT.join(', ')]] },
  dsTable: { text: "話し合いのグループ。", facts: () => [['students', String(M.N4)]] },
  dsToken: { text: "トーキング・トークン。持っている人が話す。", facts: s => [['speaker', `student ${M.talk4(s.c) + 1}`]] },
  prSpeaker: { text: "話し手。", facts: () => M.TIPS.slice(0, 3) },
  prPoster: { text: "見せる資料を、1まいずつ。", facts: s => [['panel', M.PANELS[M.panel5(s.c)]]] },
  prAudience: { text: "聞き手。", facts: () => [['listeners', '8']] },
  lsSpeaker: { text: "みじかい発表をする話し手。", facts: () => [['reasons', '2'], ['evidence', '2']] },
  lsListener: { text: "聞いたことを分ける聞き手。", facts: () => [["に分ける", "理由、しょうこ"]] },
  lsPoints: { text: "話し手の言ったことを分けたもの。", facts: () => M.TALK.map(([k, t]) => [k, t]) },
};
