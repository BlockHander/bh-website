// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const AMC = { target: [ST.amend, 2.4, 0], az: 0, el: 12, dist: 40 };
const MAP = { target: NP(-89, 33), az: 0, el: 58, dist: 64 };
const [A13, A14, A15] = M.AMENDS;

export const PAGES = [
  {
    kicker: "第10章", title: "再建", sub: '1865–1877',
    body: `
      <p class="lede">戦争が終わると、国は、むずかしい問いに答えなければなりませんでした。南部の州は、どのようにして連邦にもどるのか。そして、奴隷にされていた4百万人にとって、自由とは何を意味するのか。</p>
      <p>1865年から1877年までを<b>再建期</b>といいます。最大の成果は、図の板にあたる、憲法への3つの修正でした。</p>
      <table class="data"><tr><th>修正条項</th><th>批准</th><th>内容</th></tr>${M.AMENDS.map(([n, , r, w]) => row(n, r, w)).join('')}</table>
      <p>最大の失敗は、1877年までに、これらの約束のほとんどが、南部で守られなくなったことでした。</p>`,
    cam: AMC, lit: 'a14', look: {}, scene: 'amend',
    fig: "再建期の修正条項",
  },
  {
    kicker: '10.1', title: "修正第13条", sub: "奴隷制の終わり、1865年",
    body: `
      <p class="lede">奴隷解放宣言は戦時の措置で、境界州にはおよびませんでした。奴隷制を完全に終わらせるには、憲法に書く必要がありました。</p>
      <p>議会は修正第13条を${A13[1]}に可決し、${A13[2]}に批准されました。</p>
      <blockquote>“${A13[4]}”</blockquote>
      <p>約4百万人が、自由になりました。多くの人が、売られて引きはなされた家族をさがしに出かけ、法的に結婚し、教会をつくり、土地と教育をもとめました。</p>`,
    cam: AMC, lit: 'a13', look: { f13: 1 }, scene: 'amend',
    fig: "修正第13条",
  },
  {
    kicker: '10.2', title: "再建の2つの計画", sub: "大統領と議会の対立",
    body: `
      <p class="lede">リンカーンは、南部を早く、おだやかにもどしたいと考えていました。リンカーンの暗殺後、南部出身の大統領<b>アンドリュー・ジョンソン</b>は、ゆるやかな計画を進めました。</p>
      <p>南部の州は、もとの南部連合の指導者を多く選び、<b>黒人取締法</b>をつくりました。解放された人びとが住む場所や働く場所を制限し、多くを大農園にもどした法律です。</p>
      <p>議会の<b>急進共和派</b>、たとえばサディアス・スティーブンスは、反乱の指導者を罰し、解放された人びとの権利を守りたいと考えました。議会はすでに<b>解放奴隷局</b>(${M.BUREAU})をつくり、食べ物と医療を与え、学校をつくっていました。${M.ACTS}、議会は再建法を成立させました。南部は${M.DISTRICTS}の軍管区に分けられ、各州は、議会にもどるまえに、黒人男性に選挙権を与え、修正第14条を批准しなければなりませんでした。</p>
      <p>ジョンソンが議会と争うと、下院は${M.IMPEACH.year}に彼を<b>弾劾</b>しました。上院の投票は${M.IMPEACH.guilty}対${M.IMPEACH.notGuilty}で、やめさせるのに必要な${M.twoThirds(M.IMPEACH.guilty + M.IMPEACH.notGuilty)}にあと1票たりませんでした。</p>
      <p>地図は、各州が議会に復帰するたびに立ち上がるようすを示します。1866年のテネシーから、1870年のジョージアまでです。</p>`,
    cam: MAP, lit: 'readmitted', look: {}, scene: 'south',
    fig: "復帰した南部の州、1866–1870年",
  },
  {
    kicker: '10.3', title: "修正第14条と第15条", sub: "市民権と選挙権",
    body: `
      <p class="lede">さらに2つの修正条項が、自由をたしかなものにしようとしました。</p>
      <p><b>修正第14条</b>(${A14[2]}に批准)は、ドレッド・スコット判決をくつがえしました。</p>
      <blockquote>“${A14[4]}”</blockquote>
      <p>また、どの州も、だれからも“due process of law”(適正な手続き)や“${M.EQUAL}”を奪ってはならないと定めています。これらの言葉は、学校の人種統合から今日まで、アメリカ人の権利を守るために使われてきました。</p>
      <p><b>修正第15条</b>(${A15[2]}に批准)は、選挙権を守りました。</p>
      <blockquote>“${A15[4]}.”</blockquote>
      <p>性別にはふれていませんでした。エリザベス・ケイディ・スタントンやスーザン・B・アンソニーなどの女性の権利の指導者は、ひどく失望しました。女性は、修正第19条(1920年)まで待たなければなりませんでした。</p>`,
    cam: AMC, lit: 'a15', look: { f14: 1 }, scene: 'amend',
    fig: "修正第14条と第15条",
  },
  {
    kicker: '10.4', title: "新しい生活と分益小作", sub: "自由と、その限界",
    body: `
      <p class="lede">はじめて、南部の黒人が投票し、公職につきました。何百人もが州議会で働き、${M.REVELS.date}、${M.REVELS.state}の<b>ハイラム・レベルズ</b>が、はじめての黒人のアメリカ合衆国上院議員になりました。</p>
      <p>解放された人びとは、学校と教会をつくり、ハワード大学やフィスク大学などの大学ができました。しかし、ほとんどの人は土地をもちませんでした。議会は、多くの人が望んだ農場を与えなかったので、多くが<b>分益小作人</b>になりました。地主の土地を耕し、収穫の一部で支払ったのです。</p>
      <p>図は、想像でつくった例を追っています。ある家族が、綿花を${M.SHARE.bales}俵つくります。地主は半分の${M.ownerBales()}俵をとります。家族は、つけで買った食べ物と品物の代金として、店に${M.SHARE.store}俵分をはらう必要があります。家族の手もとには${M.kept()}俵だけ残り、豊かになるには足りないので、翌年もまた借りることになります。多くの家族が、毎年、借金にとらわれました。</p>`,
    cam: { target: [ST.share, 1.2, 0], az: 0, el: 26, dist: 40 }, lit: 'family', look: {}, scene: 'share',
    fig: "分益小作人の1年(想像でつくった例)",
  },
  {
    kicker: '10.5', title: "再建期の終わり", sub: `1877年、そしてその後`,
    body: `
      <p class="lede">再建に反対する南部の白人は、しばしば暴力でそれに抵抗しました。</p>
      <p><b>クー・クラックス・クラン</b>などの集団は、黒人の有権者と、その白人の味方をおそいました。議会はクランを取りしまる法律をつくりましたが、やがて北部の人びとは関心をなくし、1873年に経済不況がはじまり、再建に反対する民主党が、州ごとに力を取りもどしていきました。州が暗くなるようすを見てみよう。</p>
      <p>${M.END.election}の大統領選挙は、結果に争いがありました。<b>${M.END.compromise}年の妥協</b>で、民主党は、共和党のラザフォード・B・ヘイズが大統領になることを認め、連邦軍は南部から引きあげました。再建期は終わりました。</p>
      <p>南部の州は、そのあと黒人と白人を分ける<b>ジム・クロウ法</b>をつくり、人頭税、識字テスト、暴力を使って、黒人男性の投票をはばみました。1896年、プレッシー対ファーガソン事件で、最高裁判所は、“separate but equal”(分離すれど平等)の施設を認めました。修正第14条と第15条の約束は、1950年代と1960年代の公民権運動まで、南部では守られませんでした。</p>`,
    cam: MAP, lit: 'redeemed', look: { end: 1 }, scene: 'south',
    fig: "再建期の、州ごとの終わり",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const am = ([n, p, r, w]) => [`a${n}`, { text: `修正第${n}条: ${w}。`, facts: () => [["議会が可決", p], ['ratified', r]] }];
export const PLATES = {
  ...Object.fromEntries(M.AMENDS.map(am)),
  land: { text: "もとの南部連合の州。", facts: s => [['year', `${Math.floor(M.reYear(s.c))}`]] },
  readmitted: { text: "議会に復帰した州。", facts: s => [["ここまで", `${M.readmitted(M.reYear(s.c))} of ${M.STATES.length}`]] },
  redeemed: { text: "再建に反対する民主党が、力を取りもどした州。", facts: s => [["ここまで", `${M.redeemed(M.reYear(s.c))} of ${M.STATES.length}`]] },
  owner: { text: "地主の取り分: 収穫の半分。", facts: () => [['bales', `${M.ownerBales()}`]] },
  store: { text: "店の取り分: 1年のあいだに、つけで買った食べ物と品物。", facts: () => [['bales', `${M.SHARE.store}`]] },
  family: { text: "家族の手もとに残るもの。", facts: () => [['bales', `${M.kept()} of ${M.SHARE.bales}`]] },
  crop: { text: "その年の綿花の収穫。想像でつくった例。", facts: () => [['bales', `${M.SHARE.bales}`]] },
};
