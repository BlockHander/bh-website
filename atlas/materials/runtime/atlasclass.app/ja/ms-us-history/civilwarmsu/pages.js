// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const k = n => n.toLocaleString('en-US');
const MAP = { target: NP(-86, 36), az: 0, el: 58, dist: 68 };

export const PAGES = [
  {
    kicker: "第9章", title: "南北戦争", sub: '1861–1865',
    body: `
      <p class="lede">1861年から1865年まで、アメリカ人どうしが戦いました。国の歴史で、もっとも多くの死者を出した戦争でした。</p>
      <p>地図は、2つの陣営を示します。<b>連邦</b>(青)と、<b>南部連合</b>(赤)です。南部連合は、連邦からはなれた11の州です。ピンは、この章に出てくる戦いと場所で、青は連邦の勝利、赤は南部連合の勝利です。</p>
      <p>戦争は、連邦を守る戦いとしてはじまりました。やがて、奴隷制をなくす戦争にもなり、連邦はもとにもどり、4百万人が自由になって終わりました。</p>`,
    cam: MAP, lit: 'confederacy', look: {}, scene: 'map',
    fig: "連邦と南部連合",
  },
  {
    kicker: '9.1', title: "サムター要塞と2つの陣営", sub: "1861年4月",
    body: `
      <p class="lede">${M.SUMTER}、南部連合の大砲が、サウスカロライナ州チャールストンの港にある連邦の要塞、サムター要塞をうちました。戦争がはじまりました。</p>
      <p>リンカーンは、反乱をおさえるために志願兵をよびかけ、さらに4つの州、バージニア、アーカンソー、ノースカロライナ、テネシーが南部連合に加わりました。</p>
      <p>北部は、軍隊に必要なものを、ほとんどすべてたくさんもっていました。人口は約 ${M.SIDES.unionPop} 百万人で、南部は約 ${M.SIDES.csaPop} 百万人。そのうち約 ${M.SIDES.enslaved} 百万人は奴隷にされ、戦うことをゆるされませんでした。国の工業製品の約 ${M.SIDES.unionMfg}% を作り、鉄道の大部分ももっていました。</p>
      <p>南部にも、有利な点がありました。南部は、自分たちの土地を守るだけでよく、せめこむ必要はありませんでした。兵士たちは、ふるさとのために戦いました。<b>ロバート・E・リー</b>のような、うでのよい将軍もいました。そして、南部の綿花を買っていたイギリスが、助けてくれるとも期待していました。</p>`,
    cam: { target: [ST.sides, 2.8, 0], az: 0, el: 12, dist: 36 }, lit: 'unionres', look: {}, scene: 'sides',
    fig: "2つの陣営、1861年",
  },
  {
    kicker: '9.2', title: "作戦と、はじめの戦い", sub: '1861–1862',
    body: `
      <p class="lede">連邦の作戦は、大きなヘビのように南部をしめつけることでした。これを<b>アナコンダ計画</b>といいます。</p>
      <ul class="rules">
        <li>南部の港を海軍で<b>封鎖</b>し、綿花が出ていくことと、武器が入ってくることを止める(青い船)。</li>
        <li><b>ミシシッピ川</b>を手に入れて、南部連合を2つに分ける(青い線)。</li>
        <li>南部連合の首都、バージニア州リッチモンドを落とす。</li>
      </ul>
      <p>戦争は、すぐには終わりませんでした。第1次ブルランの戦い(1861年7月)では、連邦軍の兵士がワシントンへにげもどりました。メリーランド州の<b>アンティータム</b>では、${M.PLACES[2][1]}、約 ${k(M.ANTIETAM.casualties)} 人が死んだり、けがをしたり、行方不明になったりしました。アメリカの歴史で、1日でもっとも多くの血が流れた日です。リーの軍はバージニアに退き、これが、リンカーンの待っていた機会になりました。</p>`,
    cam: MAP, lit: 'blockade', look: { anaconda: 1 }, scene: 'map',
    fig: "アナコンダ計画",
  },
  {
    kicker: '9.3', title: "奴隷解放宣言", sub: M.EP.date,
    body: `
      <p class="lede">アンティータムの後、リンカーンは、${M.EP.date}に、まだ反乱を続けている州の奴隷にされた人びとを自由にすると発表しました。</p>
      <p>宣言は、次のように述べました。</p>
      <blockquote>“${M.FREE}.”</blockquote>
      <p>これは、南部連合の州(赤)にだけ適用されました。連邦に残った境界州(こい色)の奴隷にされた人びとは、自由になりませんでした。リンカーンは、境界州を失うことができなかったからです。連邦は南部を支配していなかったので、はじめは自由になった人は少数でした。しかし、連邦軍が進むたびに自由が広がり、戦争は奴隷制と戦う戦争になりました。</p>
      <p>宣言により、黒人男性も連邦の陸軍と海軍に入れるようになりました。陸軍には約 ${k(M.EP.soldiers)} 人の黒人兵士がつとめ、全体の約 ${M.EP.share}% でした。第54マサチューセッツ連隊などがそうです。</p>`,
    cam: MAP, lit: 'confederacy', look: { emancip: 1 }, scene: 'map',
    fig: "宣言が適用された場所",
  },
  {
    kicker: '9.4', title: "ゲティスバーグとビックスバーグ", sub: "転機、1863年7月",
    body: `
      <p class="lede">1863年7月、連邦は、1日ちがいで2つの大きな勝利をおさめました。</p>
      <p>ペンシルベニア州の<b>ゲティスバーグ</b>(${M.PLACES[3][1]})では、リーの北部への侵攻が止められ、リーは二度と北部へ攻めませんでした。ミシシッピ州の<b>ビックスバーグ</b>では、ユリシーズ・S・グラントの長い包囲が${M.PLACES[4][1]}に終わり、連邦はミシシッピ川の全域を手に入れました。南部連合は、2つに分けられました。</p>
      <p>${M.GA.date}、リンカーンは、ゲティスバーグの新しい墓地で演説しました。演説は約2分でした。はじまりは、次のとおりです。</p>
      <blockquote>“${M.SCORE}”</blockquote>
      <p>“Four score and seven years” は 87 年です: ${1863} − 87 = ${M.scoreYear()}、独立宣言の年です。リンカーンは、さいごに、アメリカ人に次のことを決意するようよびかけました。</p>
      <blockquote>“${M.PEOPLE}”</blockquote>`,
    cam: { target: NP(-84, 37), az: 0, el: 58, dist: 54 }, lit: 'battles', look: {}, scene: 'map',
    fig: "ゲティスバーグとビックスバーグ、1863年7月",
  },
  {
    kicker: '9.5', title: "戦争の終わり", sub: '1864–1865',
    body: `
      <p class="lede">リンカーンは、グラントを連邦軍すべての司令官にしました。グラントはバージニアでリーとたえまなく戦い、ウィリアム・テカムセ・シャーマン将軍はジョージア州を進軍しました。</p>
      <p>シャーマンは1864年9月にアトランタを落とし、リンカーンが${M.END.reelected}に再選されるのを助けました。それから軍は、サバンナの海まで進み、鉄道、農場、物資をこわしました。これは<b>総力戦</b>で、南部の軍隊だけでなく、戦う力そのものをねらったものです(青い線)。</p>
      <p>${M.END.appomattox}、リーは、バージニア州の<b>アポマトックス郡庁舎</b>でグラントに降伏しました。5日後の${M.END.shot}、リンカーンは、フォード劇場でジョン・ウィルクス・ブースに撃たれ、翌朝に亡くなりました。</p>
      <p>戦争は、連邦を守り、奴隷制を終わらせました。その代償は、おそろしいものでした。昔から使われてきた数え方では約 ${k(M.END.deaths)} 人の兵士が死に、2011年の研究では約 ${k(M.END.newer)} 人と見積もられています。南部の多くが、がれきの山になりました。</p>`,
    cam: { target: NP(-81, 35), az: 0, el: 58, dist: 46 }, lit: 'march', look: { end: 1 }, scene: 'map',
    fig: "シャーマンの進軍とアポマトックス",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "紙の立体地図でえがいた北アメリカ。", facts: () => [] },
  confederacy: { text: "アメリカ連合国(南部連合): 分離した11の州。", facts: () => [['states', `${M.SIDES.csaStates}`], ['capital', "バージニア州リッチモンド"], ['president', "ジェファソン・デイヴィス"]] },
  union: { text: "連邦: 忠誠をつらぬいた州と、西部の準州。", facts: () => [['states', `${M.SIDES.unionStates}`], ['president', "エイブラハム・リンカーン"]] },
  border: { text: "境界州: 奴隷州のまま連邦にとどまった州。奴隷解放宣言は適用されなかった。", facts: () => [] },
  blockade: { text: "アナコンダ計画: 海岸を封鎖し、ミシシッピ川を手に入れる。", facts: () => [["連邦の手に入ったミシシッピ川", M.PLACES[4][1]]] },
  battles: { text: "戦争の戦いと場所。", facts: () => M.PLACES.map(([n, d]) => [n, d]) },
  march: { text: "シャーマンの進軍。アトランタから海へ、そしてカロライナを北へ。", facts: () => [['began', "1864年11月"]] },
  resources: { text: "1861年の、それぞれの陣営の人口と工業製品。", facts: () => [] },
  unionres: { text: "連邦。", facts: () => [['people', `約 ${M.SIDES.unionPop} million`], ["工業製品", `約 ${M.SIDES.unionMfg}%`]] },
  csares: { text: "南部連合。棒のこい部分は、奴隷にされた人びと。", facts: () => [['people', `約 ${M.SIDES.csaPop} million`], ['enslaved', `約 ${M.SIDES.enslaved} million`], ["工業製品", `約 ${100 - M.SIDES.unionMfg}%`]] },
};
