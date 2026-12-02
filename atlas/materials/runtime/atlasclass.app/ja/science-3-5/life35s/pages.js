// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const arrowList = l => l.join(' → ');

export const PAGES = [
  {
    kicker: "第2章", title: "生物の一生と形質", sub: "生き物の育ち方、受けつぎ方、生きのこり方",
    body: `
      <p class="lede">生き物はみな、生まれ、育ち、自分の子をつくり、やがて死にます。このひとめぐりを<b>生活環</b>といいます。</p>
      <p>生き物は親から<b>形質</b>も受けつぎます。その中には、すんでいる場所で生きのこるのに役立つものもあります。この章は、チョウが生活環をひとめぐりするところから始まります。</p>`,
    cam: { target: [ST.cycle, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'now1', look: {}, scene: 'cycle',
    fig: "チョウの生活環",
  },
  {
    kicker: "2.1 · 3年生", title: "生活環", sub: "生まれる、育つ、子をつくる、死ぬ",
    body: `
      <p class="lede">チョウの一生には${M.BUTTERFLY.length}つの段階があります：${arrowList(M.BUTTERFLY)}。</p>
      <ul class="rules">
        <li><b>卵：</b>成虫が葉の上にうみます。</li>
        <li><b>幼虫</b>（いもむし）：卵からかえり、葉を食べて、ぐんぐん育ちます。</li>
        <li><b>さなぎ：</b>中で、体がチョウに変わります。</li>
        <li><b>成虫：</b>チョウは飛び、つがいになり、卵をうみます。そしてまた、はじめにもどります。</li>
      </ul>
      <p>ほかの生き物は段階がちがいますが、どの生活環にも、誕生、成長、生殖、死があります。</p>
      ${rows(['frog', "インゲンマメ"], M.FROG.map((f, i) => [f, M.BEAN[i]]))}`,
    cam: { target: [ST.cycle, 0, 0], az: 14, el: 10, dist: 36 }, lit: 'pupa1', look: {}, scene: 'cycle',
    fig: "4つの段階が、ぐるぐるまわる",
  },
  {
    kicker: "2.2 · 3年生", title: "親から受けつぐ形質", sub: "にているけれど、同じではない",
    body: `
      <p class="lede"><b>形質</b>とは、毛の色、目の色、葉の形のような、生き物の特徴のことです。</p>
      <p>多くの形質は<b>遺伝</b>します。つまり、親から子へ伝わります。図では、灰色の母ネコと白い父ネコに、${M.KITTENS}匹の子ネコがいます。母ネコのように灰色の子もいれば、父ネコのように白い子もいます。</p>
      <p>子は親にていますが、まったく同じではありません。きょうだいどうしでもちがいます。このちがいを<b>変異</b>といいます。</p>
      <p>遺伝ではなく、おぼえることもあります。ネコはえさ入れの場所をおぼえ、人は自転車の乗り方をおぼえます。</p>`,
    cam: { target: [ST.traits, 1.2, 0], az: -10, el: 16, dist: 26 }, lit: 'lines2', look: {}, scene: 'traits',
    fig: "ネコの家族",
  },
  {
    kicker: "2.3 · 3年生", title: "形質と環境", sub: "すんでいる場所が、あなたも変える",
    body: `
      <p class="lede"><b>環境</b>は、生き物の形質を変えることがあります。</p>
      <p>同じふくろから出した2つのインゲンマメの種があります。どちらも同じ日当たりのよいまどべで、同じ土に植えます。一方には毎日水をやり、もう一方にはほとんどやりません。${M.WEEKS}週間後（作った結果です）：</p>
      ${rows(['plant', 'height'], [["毎日水をやる", `${M.WET_CM} cm`], ["ほとんど水をやらない", `${M.DRY_CM} cm`]])}
      <p>水をやった植物は${M.GAP_CM} cm高くなりました。ちがったのは水だけなので、水がちがいを生んだのです。</p>
      <p>動物も変わります。食べすぎて運動しないイヌは太ります。光が足りない植物は、細く、色がうすくなります。</p>`,
    cam: { target: [ST.plants, 3.6, 0], az: 8, el: 8, dist: 28 }, lit: 'wet3', look: {}, scene: 'plants',
    fig: "2つのインゲンマメ、一方だけ水をやる",
  },
  {
    kicker: "2.4 · 3年生", title: "むれでくらす", sub: "いっしょの方が、安全で強い",
    body: `
      <p class="lede">動物の中には、<b>むれ</b>でくらすものがいます。むれにいると、生きのこりやすくなります。</p>
      <ul class="rules">
        <li><b>身を守る：</b>魚はむれで泳ぎます。狩りをする相手は1匹だけをねらいにくく、たくさんの目が危険を見はります。</li>
        <li><b>食べ物を見つける：</b>オオカミはむれで狩りをするので、1匹では取れない大きな動物もつかまえられます。</li>
        <li><b>仕事を分ける：</b>アリのコロニーやミツバチの巣では、1匹ずつ仕事があります。</li>
        <li><b>あたたかさを保つ：</b>ペンギンは、寒いときに身をよせ合います。</li>
      </ul>`,
    cam: { target: [ST.school + 1.5, 0.6, 0], az: 0, el: 34, dist: 34 }, lit: 'school4', look: {}, scene: 'school',
    fig: "魚のむれと、狩りをする魚",
  },
  {
    kicker: "2.5 · 3年生", title: "生きのこりに役立つちがい", sub: "変異が有利になることがある",
    body: `
      <p class="lede">同じ種類の生き物でも、みな同じではありません。ちがいが生きのこりに役立つことがあります。</p>
      <p>ガが、こい色の木の皮にとまっています。鳥は、見えるガを食べます。夏のはじめには、黒いガが${M.MOTHS.dark}匹、白いガが${M.MOTHS.light}匹います（作った数です）。夏の終わりには：</p>
      ${rows(['moths', 'start', 'end'], [['dark', M.MOTHS.dark, M.LEFT.dark], ['light', M.MOTHS.light, M.LEFT.light]])}
      <p>黒いガは木の皮にまぎれます。これを<b>保護色</b>といいます。だから生きのこるガが多くなり、卵をうみます。</p>
      <p>ほかにも役立つちがいがあります。トゲが長い植物は食べられにくく、足が速いウサギはにげきりやすくなります。</p>`,
    cam: { target: [ST.moths, 4.2, 0], az: 12, el: 8, dist: 38 }, lit: 'count5', look: {}, scene: 'moths',
    fig: "暗い樹皮のガ",
  },
  {
    kicker: "2.6 · 3年生", title: "化石と変わるすみか", sub: "昔のてがかり、そして場所が変わるとどうなるか",
    body: `
      <p class="lede"><b>化石</b>とは、大昔の生き物が、岩の中にのこったものです。</p>
      <p>化石から、その場所がどんなところだったかがわかります。かわいた丘の岩に貝がらがあれば、昔は海におおわれていたことがわかります。南極で見つかった木の化石は、そこが森ができるほどあたたかかったことを示します。</p>
      <p>どんなすみかでも、よく生きのこるものもいれば、あまり生きのこれないものも、まったく生きられないものもいます。あつくてかわいたさばくでは：</p>
      ${rows(["生き物", "さばくで"], M.DESERT.map(([a, b]) => [a, b]))}
      <p>池がかれるなどしてすみかが変わると、はなれていく生き物、死ぬ生き物、新しくやってくる生き物がいます。</p>`,
    cam: { target: [ST.fossils, 2.4, 0], az: -14, el: 12, dist: 34 }, lit: 'shells6', look: {}, scene: 'fossils',
    fig: "かわいた丘の貝がら",
  },
];

export const PLATES = {
  ring1: { text: "生活環：4つの段階があり、そのあとまた始まる。", facts: () => [['stages', String(M.BUTTERFLY.length)]] },
  egg1: { text: "卵。小さなイモムシが食べられる葉の上にうみつけられる。", facts: () => [['stage', "4つ中1つ"]] },
  larva1: { text: "幼虫（いもむし）：食べて、育つ。", facts: () => [['stage', "4つ中2つ"]] },
  pupa1: { text: "さなぎ：中で、体がチョウに作りかえられる。", facts: () => [['stage', "4つ中3つ"]] },
  adult1: { text: "成虫のチョウ：つがいになり、卵をうむ。", facts: () => [['stage', "4点中4点"]] },
  now1: { text: "赤いしるしが、生活環を1段階ずつ進む。", facts: s => [["今の段階", M.BUTTERFLY[M.stageAt(s.c)]]] },
  floor2: { text: "ネコの家族がすわっている床。", facts: () => [] },
  parents2: { text: "親：灰色の母ネコと白い父ネコ。", facts: () => [] },
  kittens2: { text: `${M.KITTENS}匹の子ネコ。どの子も、毛の色はどちらかの親ににていて、大きさは少しずつちがう。`, facts: s => [["ここまでの子ネコ", String(M.kitShown(s.c))]] },
  lines2: { text: "赤い線は、それぞれの子ネコが毛の色をどちらの親から受けついだかを示す。", facts: () => [["灰色の子ネコ", String(M.KIT_FUR.filter(p => p === 'dark').length)], ["白い子ネコ", String(M.KIT_FUR.filter(p => p === 'paper').length)]] },
  table3: { text: "日当たりのよいまどべ：どちらの植物にも同じ光があたる。", facts: () => [] },
  wet3: { text: "毎日水をやった植物（作った結果）。", facts: s => [['week', String(M.weekAt(s.c))], ['height', `${Math.round(M.grow(s.c) * M.WET_CM)} cm`]] },
  dry3: { text: "ほとんど水をやらなかった植物（作った結果）。", facts: s => [['week', String(M.weekAt(s.c))], ['height', `${Math.round(M.grow(s.c) * M.DRY_CM)} cm`]] },
  water3: { text: "水：ただ1つ、ちがっていたもの。", facts: () => [] },
  sea4: { text: "かくれる場所のない、ひらけた水。", facts: () => [] },
  school4: { text: "1つになって泳ぐ魚のむれ。狩りをする魚は、1匹だけをねらえない。", facts: () => [['fish', String(M.FISH)]] },
  hunter4: { text: "狩りをする大きな魚。近づいてきて、あきらめる。", facts: () => [] },
  tree5: { text: "ガがとまる、こい色の木の皮の木。", facts: () => [] },
  dark5: { text: "黒いガ：こい色の木の皮の上では、鳥に見つけにくい。", facts: s => [['left', `${M.alive('dark', s.c)} of ${M.MOTHS.dark}`]] },
  light5: { text: "白いガ：見つけやすい。", facts: s => [['left', `${M.alive('light', s.c)} of ${M.MOTHS.light}`]] },
  count5: { text: "夏がすすむにつれてのこるガの数（作った数）。", facts: s => [['dark', String(M.alive('dark', s.c))], ['light', String(M.alive('light', s.c))]] },
  rock6: { text: "岩の層。いちばん下の層がいちばん古い。", facts: () => [] },
  shells6: { text: "貝がらの化石。ここがかつて海の底だったことを示す。", facts: () => [] },
  sea6: { text: "大昔、この場所をおおっていた海。", facts: () => [] },
  land6: { text: "今、この場所は陸地で、上には草がはえている。", facts: () => [] },
};
