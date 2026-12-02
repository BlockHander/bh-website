// Exploration and the thirteen colonies, page by page: text on the left; for the figure the camera, the one lit thing
// and which scene's readout shows. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const fmt = n => n.toLocaleString('en-US');
const S = n => M.SETTLE.find(s => s[0] === n);
const COLCAM = { target: at('cols', -77, 38.2), az: 0, el: 60, dist: 76 };

export const PAGES = [
  {
    kicker: "第4章", title: "探検と13植民地", sub: "西へ航海し、海岸に入植する",
    body: `
      <p class="lede">${M.FIRST}年、イギリス人の入植者が、Virginia 州の Jamestown に砦を築いた。${M.LAST}年までに、イギリスは大西洋ぞいに${M.COLONIES.length}つの植民地をもった。</p>
      <p><b>植民地</b>とは、遠くはなれた国に支配された入植地のこと。これらの植民地は、イギリス（のちにグレートブリテンとよばれた）に支配されていた。</p>
      <p>図では、つくられた順に、1つずつ植民地ができていく。植民地は、あとでできた今の州境でえがかれている。</p>`,
    cam: COLCAM, lit: 'colonies', look: { reg: 0 }, scene: 'cols',
    fig: "1つずつできた13の植民地",
  },
  {
    kicker: "4.1 · 5年生", title: "ヨーロッパ人が探検した理由", sub: "アジアへのより早い道",
    body: `
      <p class="lede">1400年代、ヨーロッパの人々は、アジアの香辛料、絹、金をほしがっていた。陸の道は長くて、時間がかかり、お金もかかった。</p>
      <p>船乗りたちは、海からアジアに行けることを願った。羅針盤のような新しい船と道具が、陸からはなれて遠くまで航海する助けになった。</p>
      <p><b>クリストファー・コロンブス</b>は、西へ航海すればアジアに着けると信じていた。スペインが旅の費用を出した。彼の3せきの船、${M.SAIL.ships.join(', ').replace(/, ([^,]*)$/, ' and $1')}は、${M.SAIL.left}にスペインを出発した。カナリア諸島に立ちより、そのあと大西洋をわたった。</p>
      <p>${M.SAIL.landfall}、彼らはバハマ諸島の島に着いた。コロンブスは、アジアの近くに来たと思った。じつは、アメリカ大陸に着いたのだった。ヨーロッパの人が知らなかったが、すでに何百万人もの人々が住んでいた土地だった。</p>`,
    cam: { target: at('voyage', -42, 30), az: 0, el: 60, dist: 84 }, lit: 'voyage', look: { reg: 0 }, scene: 'voyage',
    fig: "コロンブスの最初の航海、1492年",
  },
  {
    kicker: "4.2 · 5年生", title: "スペイン、フランス、イギリス", sub: "北アメリカにいた3つの帝国",
    body: `
      <p class="lede">コロンブスのあと、ヨーロッパの国々は、アメリカ大陸の土地を先にとろうときそった。</p>
      ${rows(['country', "最初の長くつづいた町", "ほしかったもの"], [
        ['Spain', `${S("セントオーガスティン")[0]}, ${S("セントオーガスティン")[2]}`, "金と銀、そして自分たちの宗教をひろめること"],
        ['England', `${S("ジェームズタウン")[0]}, ${S("ジェームズタウン")[2]}`, "耕す土地と、売るための富"],
        ['France', `${S("ケベック")[0]}, ${S("ケベック")[2]}`, "毛皮、先住民の国々との取り引き"],
      ])}
      <p>Florida の St. Augustine は、今のアメリカ合衆国にあたる土地で、ヨーロッパ人がつくった最も古い町。オランダ人も、ニューネーデルラントという植民地をつくったが、1664年にイギリスがうばい、New York と名前をかえた。</p>`,
    cam: { target: at('emp', -88, 37), az: 0, el: 58, dist: 80 }, lit: 'england', look: { reg: 0 }, scene: 'emp',
    fig: "スペイン、イギリス、フランスが入植する",
  },
  {
    kicker: "4.3 · 5年生", title: "Jamestown と Plymouth", sub: "最初のイギリスの植民地",
    body: `
      <p class="lede">${M.JAMESTOWN.year}年5月、約${M.JAMESTOWN.colonists}人のイギリス人入植者が、Virginia 州の James River のほとりに砦を築いた。彼らはそこを <b>Jamestown</b> と名づけた。</p>
      <p>最初の数年間は、きびしかった。多くの入植者が、飢えや病気で亡くなった。そこに住んでいたポウハタン族は、食べものを取り引きしたが、ときには戦うこともあった。</p>
      <p>やがて入植者は、イギリスで売るための<b>タバコ</b>を育てはじめ、植民地は大きくなった。${M.JAMESTOWN.assembly}年、Virginia の入植者は、法律をつくるための自分たちの議会を選んだ。その同じ年、最初の奴隷にされたアフリカの人々が Virginia に連れてこられた。</p>
      <p>${M.PLYMOUTH.year}年、<b>ピルグリム</b>が<b>メイフラワー号</b>で${M.PLYMOUTH.passengers}人の乗客とともに航海し、Massachusetts 州に Plymouth をつくった。上陸する前に、男たちは<b>メイフラワー誓約</b>に署名し、公平な法律をいっしょにつくることを約束した。ワンパノアグ族が、土地での農業を学ぶ助けをしてくれた。</p>`,
    cam: { target: [ST.fort, 0.4, 0.6], az: 0, el: 40, dist: 44 }, lit: 'fort', look: { reg: 0 }, scene: 'fort',
    fig: "Jamestown：砦、船、そしてタバコ",
  },
  {
    kicker: "4.4 · 5年生", title: "植民地の3つの地域", sub: "土地が、それぞれをどう形づくったか",
    body: `
      <p class="lede">植民地は、3つの地域に分かれて発展した。それぞれの地域の土地と気候が、人々のくらし方を形づくった。</p>
      ${rows(['region', "土地と気候", "人々の生計のたて方"], M.REGIONS.map(r => [r.name, r.land, r.work]))}
      <p>ニューイングランドでは、町ごとに<b>タウンミーティング</b>が開かれ、男性たちが地域の問題について投票した。中部植民地の Philadelphia は、最も大きな都市になった。</p>`,
    cam: COLCAM, lit: 'regions', look: { reg: 1 }, scene: 'cols',
    fig: "ニューイングランド、中部植民地、南部植民地",
  },
  {
    kicker: "4.5 · 5年生", title: "植民地の奴隷制", sub: "奴隷にされた人々",
    body: `
      <p class="lede"><b>奴隷制</b>とは、人が別の人に所有され、お金をもらえずに無理やり働かされることをいう。</p>
      <p>アフリカの人々は、つかまえられ、船の中でくさりにつながれ、大西洋をわたって連れてこられた。道中で、多くの人が亡くなった。生きのこった人は、入植者に売られた。その子どもたちも、奴隷にされた。</p>
      <p>奴隷制は、13すべての植民地で合法だった。奴隷にされた人々の多くは、南部の大農園で働いた。</p>
      ${rows(['year', "植民地の人々", "黒人"], M.POP.map(([y, t, b]) => [y, fmt(t), fmt(b)]))}
      <p>${M.POP[2][0]}年には、植民地の人々の約${Math.round(1 / M.SHARE_1750)}人に1人が黒人で、その多くが奴隷にされていた。奴隷にされた人々は、さまざまな方法で抵抗した。ゆっくり働いたり、逃げたり、自分たちの音楽や信仰を守ったり、ときには立ち上がったりした。</p>`,
    cam: { target: [ST.pop, 2.2, 0], az: 0, el: 14, dist: 40 }, lit: 'black', look: { reg: 0 }, scene: 'pop',
    fig: "植民地の人々、1650–1750年",
  },
];

const c = s => s.c;
export const PLATES = {
  coast: { text: "北アメリカの大西洋岸。今の州境でえがかれている。", facts: () => [['colonies', String(M.COLONIES.length)]] },
  colonies: { text: "13のイギリス植民地。つくられたときに光る。", facts: s => { const y = M.coverYear(c(s)), last = M.COLONIES.filter(k => k[2] <= y).pop(); return [['year', String(Math.round(y))], ['founded', `${M.foundedBy(y)} of ${M.COLONIES.length}`], ...(last ? [['latest', `${last[1]}, ${last[2]}`]] : [])]; } },
  regions: { text: "植民地の3つの地域。", facts: s => { const r = M.REGIONS[M.regionAt(c(s))]; return [['region', r.name], ['land', r.land], ['work', r.work]]; } },
  ocean: { text: "ヨーロッパ、アフリカ、アメリカ大陸のあいだにある大西洋。", facts: () => [["コロンブスがわたった", '1492']] },
  voyage: { text: "1492年のコロンブスの航路：スペイン、カナリア諸島、そして大西洋を西へ。", facts: s => [["スペインを出発", M.SAIL.left], ['landed', M.SAIL.landfall], ['now', M.leg(M.sail(c(s)))]] },
  empmap: { text: "北アメリカ。3つのヨーロッパの帝国が領土にしはじめた。", facts: () => M.SETTLE.map(r => [r[1], `${r[0]}, ${r[2]}`]) },
  spain: { text: "ニュースペイン：メキシコと、その北の Florida。", facts: () => [["最初の町", "St. Augustine、1565年"]] },
  france: { text: "ニューフランス：セントローレンス川ぞい。", facts: () => [["最初の町", "ケベック、1608年"]] },
  england: { text: "イギリス領の Virginia。のちに、海岸ぞいのほかの植民地もできた。", facts: () => [["最初の町", "Jamestown、1607年"]] },
  fort: { text: "James Fort：James River のほとりにある、高い木のくいでできた三角形の砦。", facts: () => [['built', String(M.JAMESTOWN.year)], ['colonists', `about ${M.JAMESTOWN.colonists}`]] },
  jship: { text: "入植者は、3せきの小さな船で来た。", facts: () => [['arrived', "1607年5月"]] },
  tobacco: { text: "イギリスで売られたタバコが、Virginia をゆたかにし、働き手がもっと必要になった。", facts: s => [['grown', `${Math.round(100 * M.tobacco(c(s)))}%`]] },
  powhatan: { text: "ポウハタン族は、イギリス人が来るずっと前から、ここに住んでいた。", facts: () => [['homes', "木の皮でおおった家"]] },
  chart: { text: "植民地に住んでいた人の数。", facts: () => M.POP.map(([y, t]) => [String(y), fmt(t)]) },
  total: { text: "13の植民地に住んでいたすべての人々（先住民の国々は数えない）。", facts: () => M.POP.map(([y, t]) => [String(y), fmt(t)]) },
  black: { text: "植民地の黒人。その多くは奴隷にされていた。", facts: () => M.POP.map(([y, , b]) => [String(y), fmt(b)]) },
};
