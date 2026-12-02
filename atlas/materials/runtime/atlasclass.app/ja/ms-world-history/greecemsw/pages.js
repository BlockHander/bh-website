// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, yr = M.yr, span = M.span;
const B = Object.fromEntries(M.BATTLES.map(b => [b.key, b]));

export const PAGES = [
  {
    kicker: "第7章", title: "古代ギリシャ", sub: "都市国家、民主政、大きな考え",
    body: `
      <p class="lede">古代ギリシャは、ひとつの国だったことはありません。何百もの小さな独立した都市国家があり、言葉、神々、物語、オリンピックの競技会を共有し、しばしばたがいに戦いました。</p>
      <p>前800年から前300年ごろにかけて、これらの小さな都市は、今も世界で使われている考えを生みました。<b>民主政</b>、歴史の記述、演劇、哲学、新しい科学、芸術、建築です。</p>
      <p>図は、ギリシャ世界を<span style="color:var(--red)">赤</span>で示します。ギリシャ本土、エーゲ海の島々、小アジア（今のトルコ）の海岸で、移住者を運ぶ船が新しい植民市へ向かいます。</p>`,
    cam: { target: camAt('sea', 19.5, 38.8), az: 0, el: 62, dist: 58 }, lit: 'greeks', look: { war: 0 }, scene: 'sea',
    fig: "ギリシャ世界",
  },
  {
    kicker: '7.1', title: "山、海、ポリス", sub: "ギリシャがひとつの国ではなく、多くの都市だったわけ",
    body: `
      <p class="lede">ギリシャは、岩だらけの山、短い川、わずかな平らな農地、何百もの島の土地です。山と海が地域どうしをへだて、それぞれが独自の<b>ポリス</b>、つまり都市国家になりました。</p>
      <ul class="rules">
        <li>ポリスは、都市とそのまわりの農地で、独自の政府、法、軍をもっていました。中心には、要塞にした高い丘の<b>アクロポリス</b>と、市場であり集会の場でもある<b>アゴラ</b>がありました。</li>
        <li>よい農地が少なかったので、ギリシャ人は海に出て、魚をとり、オリーブ油、ワイン、陶器を交易しました。</li>
        <li>ポリスが人でいっぱいになると、地中海や黒海のまわりに<b>植民市</b>をつくる移住者を送りました。シラクサ（${yr(M.COLONIES[0].y)}ごろ）やビュザンティオン（${yr(M.COLONIES[3].y)}ごろ）などです。</li>
      </ul>
      <p>それ以前にも人びとが住んでいました。クレタ島の<b>ミノア人</b>（${span(...M.EARLY.minoan)}ごろ）と、本土の好戦的な<b>ミケーネ人</b>（${span(...M.EARLY.mycenae)}ごろ）です。のちのギリシャ人は、ホメロスの『<i>イリアス</i>』のトロイア戦争のように、その時代の物語を語りました。伝承では、最初のオリンピックは${yr(M.OLYMPICS)}に開かれました。</p>`,
    cam: { target: camAt('sea', 18, 39), az: 0, el: 62, dist: 56 }, lit: 'colonies', look: { war: 0 }, scene: 'sea',
    fig: "都市国家と植民市",
  },
  {
    kicker: '7.2', title: "アテネ", sub: "最初の民主政",
    body: `
      <p class="lede">初期のギリシャの都市は王が治め、のちには少数の豊かな家が治めました。${yr(M.ATHENS.cleisthenes)}に、アテネの指導者<b>クレイステネス</b>が市民に力をあたえました。これが<b>民主政</b>（「人民による支配」）のはじまりです。</p>
      <ul class="rules">
        <li>これは<b>直接民主政</b>でした。市民は<b>民会</b>で、自分たちで法律に投票しました。民会は、プニュクスという丘で年に約${M.ATHENS.meetings}回ひらかれ、どの市民も発言できました。</li>
        <li>${M.ATHENS.tribes}の部族からくじで毎年選ばれる<b>${M.ATHENS.council}人評議会</b>が、民会で話しあう議題を用意しました。数百人の市民からなる陪審団が、裁判を決めました。</li>
        <li>年に1回、民会は、危険な指導者を<b>陶片追放</b>にして、10年間追放できました。ただし、少なくとも${k(M.ATHENS.quorum)}票が投じられた場合です。</li>
      </ul>
      <p>しかし、市民になれたのは、両親がアテネ人（${yr(M.ATHENS.citizenLaw)}以降は父母ともに）の、自由な成人男性だけでした。女性、奴隷にされた人、アテネに住む外国人は、あわせて住民の大半でしたが、投票できませんでした。図では、<span style="color:var(--red)">赤</span>の市民が投票し、後ろの人びとは投票できません。</p>`,
    cam: { target: [ST.polis - 5.5, 0.4, 0.4], az: 0, el: 34, dist: 24 }, lit: 'hands', look: { war: 0 }, scene: 'athens',
    fig: "民会の投票",
  },
  {
    kicker: '7.3', title: "スパルタ", sub: "戦争のためにつくられた都市",
    body: `
      <p class="lede">ギリシャ南部のスパルタは、ギリシャ最強の軍をもち、生活のすべてを軍を中心に組み立てました。</p>
      <ul class="rules">
        <li>スパルタは、軍を率いる<b>${M.SPARTA.kings}人の王</b>、${M.SPARTA.elderAge}歳以上の<b>${M.SPARTA.elders}人の長老からなる評議会</b>、そして日々の政治をおこなうために毎年選ばれる<b>${M.SPARTA.ephors}人のエフォロス</b>が治めました。スパルタの男たちの民会が、評議会の案を承認するか否決しました。</li>
        <li>少年は${M.SPARTA.school}歳で家を出て、兵士になる訓練を受けました。食べ物は少なく、きびしい生活で、強く従順になるよう育てられました。男たちは、人生の大半を軍で過ごしました。</li>
        <li>スパルタの女性は、健康で強いことが求められました。土地をもつことができ、アテネの女性より自由がありました。</li>
        <li>仕事は、スパルタの土地で農業をする奴隷の<b>ヘイロタイ</b>がしました。ヘイロタイはスパルタ人よりはるかに多く、スパルタ人は反乱をおそれていました。</li>
      </ul>
      <p>アテネは交易、芸術、議論を大切にし、スパルタは規律、服従、戦争を大切にしました。</p>`,
    cam: { target: [ST.polis + 5.5, 0.4, 0], az: 0, el: 34, dist: 24 }, lit: 'kings', look: { war: 0 }, scene: 'sparta',
    fig: "王、長老、兵士、ヘイロタイ",
  },
  {
    kicker: '7.4', title: "ペルシアとの戦い、そして都市どうしの戦い", sub: `${span(B.marathon.y, M.WAR.pelop[1])}`,
    body: `
      <p class="lede">当時いちばん大きな帝国だった<b>ペルシア帝国</b>は、小アジアのギリシャ都市を支配していました。それらの都市がアテネの助けで反乱をおこすと、ペルシアはギリシャに攻めこみました。</p>
      <ul class="rules">
        <li><b>マラトン</b>、${yr(B.marathon.y)}：ダレイオス王の軍がアテネの近くに上陸し、数でおとるアテネ軍が打ち破りました。伝説では、1人の走者が知らせをアテネに運びました。</li>
        <li><b>テルモピュライ</b>、${yr(B.thermopylae.y)}：ダレイオスの子クセルクセスが大軍で攻めてきました。せまい峠で、約300人のスパルタ兵と同盟軍が数日間ふせぎ、そして倒れました。</li>
        <li><b>サラミス</b>、${yr(B.salamis.y)}：アテネの海軍がペルシアの艦隊の多くをわなにかけて沈めました。1年後、プラタイアイでギリシャ軍が陸戦に勝ち、ペルシアはあきらめました。</li>
      </ul>
      <p>そのあと、アテネは都市の同盟である<b>デロス同盟</b>（${yr(M.WAR.league)}）を率い、それによって豊かで強くなりました。スパルタとその同盟国はアテネをおそれ、${yr(M.WAR.pelop[0])}に<b>ペロポネソス戦争</b>がはじまりました。戦争は${yr(M.WAR.pelop[1])}まで続き、スパルタが勝ちました。長い戦争で、ギリシャの都市は弱くなりました。</p>`,
    cam: { target: camAt('sea', 25, 39), az: 0, el: 62, dist: 38 }, lit: 'battles', look: { war: 1 }, scene: 'war',
    fig: "ペルシア戦争",
  },
  {
    kicker: '7.5', title: "黄金時代", sub: "ペリクレス、パルテノン神殿、哲学者たち",
    body: `
      <p class="lede">ペルシア戦争のあと、指導者<b>ペリクレス</b>（${span(...M.PARTH.pericles)}ごろからアテネを率いた）のもとで、アテネは黄金時代をむかえました。</p>
      <ul class="rules">
        <li>アテネは神殿を建てなおしました。女神アテナの神殿<b>パルテノン</b>は${span(...M.PARTH.built)}に建てられ、図のように、両はしに${M.PARTH.cols}本、両側面に${M.PARTH.side}本の柱があります。</li>
        <li>書き手たちは、劇場のために<b>悲劇</b>と<b>喜劇</b>を生みました。ヘロドトスはペルシア戦争を最初期の歴史書のひとつに書き、ヒポクラテスは、病気はのろいではなく自然の原因によると教えました。</li>
      </ul>
      <p>ギリシャの<b>哲学者</b>（「知を愛する人」）は、人はどう生きるべきかを理性で問いました。</p>
      <table class="data">
        <tr><th>人</th><th>生きた時代</th><th>知られていること</th></tr>
        ${M.TEACHERS.slice(0, 3).map(([n, l, w]) => `<tr><td>${n}</td><td>${l}</td><td>${w}</td></tr>`).join('')}
      </table>
      <p>ソクラテスは${yr(-399)}に裁判にかけられ、死刑を宣告されました。弟子のプラトンはその考えを書きとめ、プラトンの弟子のアリストテレスは、マケドニアの若い王子アレクサンドロスを教えました。</p>`,
    cam: { target: [ST.golden + 1, 0.8, 0], az: -16, el: 28, dist: 40 }, lit: 'newcol', look: { war: 0 }, scene: 'golden',
    fig: "パルテノン神殿が建つ",
  },
  {
    kicker: '7.6', title: "アレクサンドロス大王", sub: "ギリシャ文化が東へ広がる",
    body: `
      <p class="lede">ギリシャの北には<b>マケドニア</b>王国がありました。王フィリッポス2世は、${yr(M.ALEX.chaeronea)}のカイロネイアの戦いで、弱ったギリシャの都市を征服しました。</p>
      <p>その子<b>アレクサンドロス</b>は20歳で王になり、${span(...M.ALEX.reign)}治めました。${yr(M.MARCH[0][3])}にペルシア帝国に攻めこみ、約10年の戦いで、エジプトからインドのはしまでをすべて征服し、一度も戦いに負けませんでした。つかれた兵士たちがこれ以上進むことを拒み、アレクサンドロスは${yr(M.ALEX.reign[1])}にバビロンで${M.ALEX.age}歳で亡くなりました。</p>
      <p>将軍たちは帝国をいくつかの王国に分けましたが、ギリシャ文化はそのすべてに広がりました。ギリシャ、ペルシア、エジプト、インドのやり方がまじりあったこの文化を<b>ヘレニズム</b>文化といいます。いちばん大きな都市は、エジプトの<b>アレクサンドリア</b>で、大きな図書館があり、エウクレイデス（ユークリッド）が幾何学を書きました。</p>`,
    cam: { target: camAt('alex', 48, 32), az: 0, el: 62, dist: 62 }, lit: 'march', look: { war: 0 }, scene: 'alex',
    fig: "アレクサンドロスの遠征",
  },
];

export const PLATES = {
  sealand: { text: "東地中海。山、島、海。", facts: () => [] },
  greeks: { text: "ギリシャの土地。本土、エーゲ海の島々、小アジアの海岸。", facts: () => [['city-states', "数百。それぞれが独立している"]] },
  persia: { text: "ペルシア帝国。小アジアとエジプトからインドまでを支配した。", facts: () => [["ギリシャに攻めこんだ王", "ダレイオス1世、クセルクセス"]] },
  poleis: { text: "おもな都市国家のいくつか。", facts: () => M.POLEIS.map(([n]) => [n, '']) },
  colonies: { text: "ギリシャの植民市。古い都市の移住者がつくった新しい都市。", facts: () => M.COLONIES.map(c => [c.name, `${c.from}から、約${yr(c.y)}`]) },
  armies: { text: "ペルシアの侵攻。前490年にダレイオスが海から、前480年にクセルクセスが陸と海から。", facts: () => [] },
  battles: { text: "ペルシア戦争の大きな戦い。", facts: () => M.BATTLES.map(b => [`${b.name}, ${yr(b.y)}`, b.win]) },
  voters: { text: "市民。アテネ人の両親をもつ自由な成人男性。民会で投票できたのは市民だけ。", facts: () => [["民会の集まり", `年間約${M.ATHENS.meetings}`]] },
  speaker: { text: "どの市民も、演壇から民会で発言できた。", facts: () => [] },
  hands: { text: "民会は挙手で投票し、多数が決めた。", facts: s => { const v = M.voteCount(s.c); return v ? [['for', `${v.yes}`], ['against', `${v.no}`], ['result', v.yes > v.no ? 'passed' : 'failed']] : [['now', 'debate']]; } },
  nonvoters: { text: "女性、奴隷にされた人、外国人。アテネの住民の大半だが、だれも投票できなかった。", facts: () => [] },
  kings: { text: "スパルタには、2つの王家から同時に2人の王がいた。王が軍を率いた。", facts: () => [['kings', `${M.SPARTA.kings}`]] },
  elders: { text: "長老の評議会は法を提案し、重大な罪を裁いた。", facts: () => [['members', `${M.SPARTA.elderAge}歳をこえる男${M.SPARTA.elders}人と王`]] },
  ephors: { text: "エフォロスは毎年選ばれ、日々の政治をおこない、王を裁判にかけることもできた。", facts: () => [['ephors', `${M.SPARTA.ephors}`]] },
  soldiers: { text: "スパルタの重装歩兵。ファランクスとよばれる密集隊形で戦う歩兵。", facts: () => [["訓練のはじまり", `${M.SPARTA.school}`]] },
  helots: { text: "ヘイロタイ。スパルタの食べ物をつくった奴隷の農民で、スパルタ人よりはるかに多かった。", facts: () => [] },
  parthenon: { text: "アテネのアクロポリスにある、女神アテナの神殿パルテノン。", facts: s => [['built', span(...M.PARTH.built)], ["立った柱（図）", `${M.colsUp(s.c)} of ${M.COLS}`]] },
  newcol: { text: "立ちあがる柱。大理石の円柱を積みかさねてつくる。", facts: s => [["立った柱", `${M.colsUp(s.c)} of ${M.COLS}`]] },
  roof: { text: "フリーズ、ペディメント、屋根。彫刻家ペイディアスのもとで、神々や英雄がきざまれた。", facts: () => [] },
  teachers: { text: "先生の連なり。それぞれが次の人を教えた。", facts: () => M.TEACHERS.map(([n, l]) => [n, l]) },
  alexland: { text: "ギリシャからインドまでの土地。", facts: () => [] },
  persempire: { text: "アレクサンドロスが征服する前のペルシア帝国。", facts: () => [] },
  empire: { text: "進軍とともに広がるアレクサンドロスの帝国。", facts: s => { const st = M.stopAt(M.marchU(s.c)); return [['reached', st[0]], ['year', yr(st[3])]]; } },
  march: { text: "アレクサンドロスの遠征。マケドニアからインドへ、そしてバビロンへもどる。", facts: () => [['reign', span(...M.ALEX.reign)], ["亡くなった年齢", `${M.ALEX.age}`]] },
  alexcities: { text: "進軍の途中の都市。アレクサンドロスは、アレクサンドリアという名の都市をたくさんつくった。", facts: () => [] },
};
