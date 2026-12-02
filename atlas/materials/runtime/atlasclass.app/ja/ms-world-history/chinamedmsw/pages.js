// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k;
const D = Object.fromEntries(M.DYN.map(d => [d.key, d]));
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const L0 = { canal: 0, ts: 0 };

export const PAGES = [
  {
    kicker: "第10章", title: "中世の中国とモンゴル", sub: "隋から明まで",
    body: `
      <p class="lede">漢帝国が西暦220年に滅びたあと、中国は350年以上にわたって分裂していました。それが${M.REUNIFY}に再び統一され、その後の長い時代のほとんど、中国は地球上でいちばん豊かで、発明の多い土地でした。</p>
      <p>この章では、その時代の王朝を追います。<b>隋</b>、<b>唐</b>、<b>宋</b>、モンゴルの<b>元</b>、そして<b>明</b>です。図は、西暦${D.sui.a}年から${D.ming.b}年まで年がたつにつれて、それぞれが支配した土地を${red('red')}で示します。</p>
      ${rows(['dynasty', 'ruled'], M.DYN.map(d => [d.name, `${d.a}–${d.b}`]))}`,
    cam: { target: camAt('map', 104, 34), az: 0, el: 62, dist: 72 }, lit: 'dyn', look: L0, scene: 'map',
    fig: "中世中国の王朝",
  },
  {
    kicker: '10.1', title: "中国が再び統一される", sub: "隋と大運河",
    body: `
      <p class="lede"><b>隋</b>王朝は40年に満たない短さ（${D.sui.a}–${D.sui.b}）でしたが、中国を再びひとつにしました。その軍は${M.REUNIFY}に南北を統一しました。</p>
      <ul class="rules">
        <li>隋のいちばん大きな事業は${blue("大運河")}でした。何百万人もの強制労働者が、北の黄河と南の長江を結ぶ運河を掘りました。運河は${M.CANAL.done}までに完成しました。</li>
        <li>豊かで雨の多い南の米やほかの穀物を、船で北へ運び、都と軍隊を養えるようになりました。運河は中国の二つの半分を結びつけました。</li>
        <li>この工事は過酷で、隋は朝鮮でお金のかかる戦争もしました。重い税と強制労働が反乱を招き、王朝は${D.sui.b}に滅びました。</li>
      </ul>
      <p>のちの王朝は運河を修理し、のばしました。一部は今も使われており、これまでにつくられた最も長い運河のひとつです。</p>`,
    cam: { target: camAt('map', 114, 35), az: 0, el: 62, dist: 46 }, lit: 'canal', look: { ...L0, canal: 1 }, scene: 'canal',
    fig: "大運河",
  },
  {
    kicker: '10.2', title: "唐と宋", sub: "2つの黄金時代",
    body: `
      <p class="lede">${blue("唐")}（${D.tang.a}–${D.tang.b}）は、シルクロードに沿って中央アジアの奥まで広がる大帝国をつくりました。都の長安には百万人の人がいたかもしれず、世界最大の都市だったかもしれません。</p>
      <ul class="rules">
        <li><b>武則天</b>は${M.WU[0]}から${M.WU[1]}まで統治しました。自分の名前で皇帝として中国を治めた、ただひとりの女性です。</li>
        <li>インドから伝わった<b>仏教</b>が広く広まりました。李白や杜甫のような詩人は、今も暗記して学ばれる詩を書きました。</li>
      </ul>
      <p>唐が滅びたあと、${red("宋")}（${D.song.a}–${D.song.b}）まで中国は再び分裂しました。宋の領土はより小さく、${M.SONG_SOUTH}には北を侵略者に奪われて、都を南の杭州に移しました。それでも、それまでのどの国よりも豊かになりました。</p>
      <ul class="rules">
        <li>${M.CHAMPA}ごろにチャンパ（ベトナム）から伝わった早く実る米で、農民は1年に2回作物を育てられるようになりました。中国の人口はおそらく${M.SONG_PEOPLE}百万人にまで増えました。</li>
        <li>人の多い都市で、運河と海をつうじて貿易がさかんになり、新しい発明が広まりました。</li>
      </ul>`,
    cam: { target: camAt('map', 103, 33), az: 0, el: 62, dist: 66 }, lit: 'song', look: { ...L0, ts: 1 }, scene: 'ts',
    fig: "750年ごろの唐、1100年ごろの宋",
  },
  {
    kicker: '10.3', title: "科挙と新儒教", sub: "学問のある人による政治",
    body: `
      <p class="lede">広大な帝国を治めるために、中国の皇帝は何千人もの有能な官僚を必要としました。多くを<b>科挙</b>、つまり儒教の古典についての難しい筆記試験で選びました。</p>
      <ul class="rules">
        <li>科挙は隋で始まり、唐で発展し、宋で政府に入るおもな道になりました。${M.EXAM.end}まで続きました。</li>
        <li>図に示すように、3つの段階がありました。それぞれ、合格する受験者はごく一部でした。</li>
        <li>建て前では、男性ならだれでも、生まれではなく才能で出世できました。実際には、何年もの勉強にお金がかかったので、合格者の多くは裕福な家の出でした。女性は受験できませんでした。</li>
      </ul>
      <p>宋の思想家たちは、儒教の教えに仏教や道教の考えをまぜ合わせました。<b>新儒教</b>です。その大きな師、<b>朱熹</b>（${M.EXAM.zhuxi[0]}–${M.EXAM.zhuxi[1]}）は、学ぶこと、自分を高めること、家族と君主への務めを説きました。${M.EXAM.texts}から、その著作は科挙の公式の教科書になりました。</p>`,
    cam: { target: [ST.exam, 1.2, 0], az: 0, el: 24, dist: 30 }, lit: 'passers', look: L0, scene: 'exam',
    fig: "3つの段階の試験",
  },
  {
    kicker: '10.4', title: "世界を変えた発明", sub: "印刷、羅針盤、火薬、紙幣",
    body: `
      <p class="lede">中世の中国は、ヨーロッパより何百年も早く、世界にいくつもの大切な発明を贈りました。</p>
      <ul class="rules">
        <li><b>印刷</b>：印刷工は、ページ全体を木の板に彫り、インクをぬり、紙をおしつけました。日付のある最古の印刷された本、金剛経という仏教の経典は、${M.DIAMOND}につくられました。${M.BISHENG}年代には、畢昇という印刷工が、粘土で活字をつくりました。</li>
        <li><b>羅針盤</b>は、南北を指す磁化した針で、雲が太陽や星をかくしても、船乗りが進む方向を知ることができました。中国の船は${M.COMPASS}ごろまでにこれを使っていました。</li>
        <li><b>火薬</b>は、おそらく薬を探していた人々によって発見されました。最初の書かれた配合は${M.POWDER}にさかのぼります。まもなく花火、火矢、爆弾、ロケットに使われました。</li>
        <li><b>紙幣</b>は、${M.MONEY}ごろから政府が印刷し、重い青銅の銅銭のひもよりずっと軽く持ち運べました。</li>
      </ul>
      <p>これらの考えの多くは、のちに交易路をつうじてヨーロッパに届き、ヨーロッパを変える助けになりました。</p>`,
    cam: { target: [ST.inv - 0.3, 1.0, 0], az: 0, el: 26, dist: 37 }, lit: 'print', look: L0, scene: 'inv',
    fig: "4つの発明",
  },
  {
    kicker: '10.5', title: "モンゴル帝国", sub: "チンギス・ハンとフビライ・ハン",
    body: `
      <p class="lede">中国の北、ステップの草原には、遊牧をする牧畜民で、すぐれた騎手の<b>モンゴル人</b>が住んでいました。${M.MONGOL.genghis[0]}、テムジンという指導者が彼らをまとめ、「世界の支配者」を意味する<b>チンギス・ハン</b>の称号を名のりました。</p>
      <ul class="rules">
        <li>騎馬弓兵からなる速く規律のある軍は、中国北部、中央アジア、ペルシアを征服し、抵抗した都市をしばしば破壊しました。${M.MONGOL.genghis[1]}に彼が亡くなったあとも、息子や孫たちはロシアへ進み、${M.MONGOL.baghdad}にバグダッドを攻め取りました。</li>
        <li>${red("モンゴル帝国")}は、世界がそれまで見たなかで最大の陸上帝国になりました。モンゴルは交易路の安全を守ったので、中国とヨーロッパのあいだをものや考えが行き来しました。</li>
        <li>チンギス・ハンの孫の<b>フビライ・ハン</b>は、${M.MONGOL.yuan}に自分の王朝を<b>元</b>と名づけ、${M.MONGOL.songEnd}に宋の征服を終えました。はじめて、外国人が中国全土を支配し、新しい都の大都（今の北京）から治めました。</li>
        <li>ヴェネツィアの<b>マルコ・ポーロ</b>は、何年もフビライ・ハンに仕えたと語りました。彼の本はヨーロッパの人々を驚かせました。</li>
      </ul>
      <p>元は1世紀に満たず終わりました。反乱軍が${M.MONGOL.yuanEnd}にモンゴルを追い出しました。</p>`,
    cam: { target: camAt('mongol', 76, 40), az: 0, el: 62, dist: 84 }, lit: 'empire', look: L0, scene: 'mongol',
    fig: "広がるモンゴル帝国",
  },
  {
    kicker: '10.6', title: "明と鄭和", sub: "大航海、そして内向き",
    body: `
      <p class="lede">モンゴルを追い出した反乱軍の指導者は、<b>明</b>王朝（${D.ming.a}–${D.ming.b}）をたてました。明は石とれんがで万里の長城を築きなおし、北京に皇帝の宮殿、<b>紫禁城</b>（${M.ZHENG.city[0]}–${M.ZHENG.city[1]}）をつくりました。</p>
      <ul class="rules">
        <li>${M.ZHENG.from}から${M.ZHENG.to}まで、提督の<b>鄭和</b>は、インド洋をこえて東南アジア、インド、アラビア、東アフリカへ、${M.ZHENG.voyages}回の大航海を率いました。</li>
        <li>最初の艦隊には、巨大な「宝船」が${M.ZHENG.ships}隻、${M.ZHENG.small}隻以上の小さな船、約${k(M.ZHENG.men)}人の人々がいました。いちばん大きな船がどれほど大きかったかは歴史家のあいだで今も議論がありますが、数十年後のコロンブスの船よりはるかに大きいものでした。</li>
        <li>艦隊は絹と陶磁器を運び、明の皇帝の力を見せるために、贈り物、使者、さらにアフリカのキリンまでもって帰ってきました。</li>
      </ul>
      <p>やがて航海は止まりました。役人たちは費用がかかりすぎると言い、帝国は北の国境を守る必要がありました。ヨーロッパの船乗りが世界を探検しはじめたちょうどそのころ、明は外国との貿易を制限して内向きになりました。</p>`,
    cam: { target: camAt('sea', 78, 10), az: 0, el: 62, dist: 80 }, lit: 'voyage', look: L0, scene: 'sea',
    fig: "鄭和の航海",
  },
];

export const PLATES = {
  land: { text: "東アジア：北にステップ、西に山、東に海がある中国。", facts: () => [] },
  dyn: { text: "支配した王朝が治めた土地。輪郭は簡略化している。", facts: s => { const y = M.yearOf(s.c); return [['year', `${Math.round(y)} CE`], ['ruling', M.dynName(y)]]; } },
  tang: { text: "最盛期の唐、750年ごろ。中央アジアまで広がる。", facts: () => [['ruled', `${D.tang.a}–${D.tang.b}`], ['capital', 'Chang’an']] },
  song: { text: "1100年ごろの宋：より小さい帝国だが、豊かで、人が多く、発明がさかん。", facts: () => [['ruled', `${D.song.a}–${D.song.b}`], ['capital', `開封。${M.SONG_SOUTH}から杭州`]] },
  rivers: { text: "黄河と長江。", facts: () => [] },
  canal: { text: "黄河と長江を結ぶ大運河。南の穀物を北へ届けられるようにした。", facts: () => [['finished', `by ${M.CANAL.done}`], ["つくった王朝", "隋。強制労働による"]] },
  cities: { text: "王朝の都と、運河ぞいの都市。", facts: () => Object.values(M.CITY).map(([n]) => [n, '']) },
  levels: { text: "科挙には3つの段階があり、どれも前よりも難しかった。", facts: () => M.LEVELS },
  candidates: { text: "受験者は儒教の古典を何年も学んだ。図の数は実際の数ではなく、モデル。", facts: () => [["図中", `${M.TAKERS.join(' → ')}`]] },
  passers: { text: "合格したわずかな人々は、政府の地位と、家族にとっての大きな名誉を得た。", facts: s => [['now', M.onLevel(2, s.c) > 0.5 ? "宮廷の試験で" : M.onLevel(1, s.c) > 0.5 ? "都の試験で" : "地方の試験で"]] },
  cells: { text: "試験場では、受験者が何日も、小さな個室が並ぶなかで座り、答案を書いた。", facts: () => [] },
  print: { text: "木版印刷：ページ全体を1枚の板に彫り、インクをぬって、紙におしつける。", facts: () => [["金剛経", `${M.DIAMOND}`], ["活字", `${M.BISHENG}年代、畢昇`]] },
  compass: { text: "磁化した針が回って、南北を指す。", facts: () => [["海で使われた", `${M.COMPASS}ごろまでに`]] },
  powder: { text: "火薬：硝石、硫黄、木炭をまぜたもので、とても速く燃える。", facts: () => [["最初の配合が書かれた", `${M.POWDER}`]] },
  money: { text: "紙幣：重い銅銭のひもにかわる、政府が支払いを約束した印刷された券。", facts: s => [["政府の紙幣", `${M.MONEY}年ごろから`], ['shown', M.notes(s.c) > 0.5 ? "紙幣1枚" : "銅銭のひも"]] },
  steppe: { text: "ステップ：アジアに広がる草原で、遊牧するモンゴル人の故郷。", facts: () => [] },
  empire: { text: "モンゴル帝国。広がり方は簡略化している。実際には、多くの遠征で大きくなった。", facts: s => { const y = M.mYear(s.c), e = M.mEvent(y); return [['year', `${Math.round(y)}`], ...(e ? [[`${e[0]}`, e[1]]] : [])]; } },
  mplaces: { text: "モンゴルの都カラコルムと、モンゴルが攻め取った都市。", facts: () => M.M_EVENTS.map(([y, t]) => [`${y}`, t]) },
  ocean: { text: "鄭和よりずっと前から交易路が横切っていたインド洋。", facts: () => [] },
  voyage: { text: "航海の途中。", facts: s => { const i = M.voyI(s.c); return [['voyage', `${i + 1} of ${M.ZHENG.voyages}`], ["出発", `${M.VOY[i][0]}`], ['farthest', M.REACH[M.VOY[i][1]]]]; } },
  reached: { text: "それ以前の航海で行った航路。", facts: () => [] },
  fleet: { text: "宝船の艦隊。", facts: () => [["宝船（最初の航海）", `${M.ZHENG.ships}`], ['men', `about ${k(M.ZHENG.men)}`]] },
  ports: { text: "艦隊が訪れた港のいくつか。", facts: () => [] },
};
