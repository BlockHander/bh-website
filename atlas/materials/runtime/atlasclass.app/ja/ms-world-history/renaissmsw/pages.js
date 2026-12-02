// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const list = a => a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a.at(-1)}` : a[0];

export const PAGES = [
  {
    kicker: "第12章", title: "ルネサンス、宗教改革、大航海時代", sub: "1350–1650年ごろ",
    body: `
      <p class="lede">黒死病のあと、ヨーロッパは急速に変わりました。イタリアの豊かな都市で、芸術家や学者は、新しい考えを求めて古代ギリシャとローマをふり返りました。この学問と芸術の復興を<b>ルネサンス</b>といい、フランス語で「再生」という意味です。</p>
      <p>ドイツの金細工師が本の印刷を始めると、新しい考えは速く広まりました。印刷された聖書やパンフレットは、修道士マルティン・ルターが西ヨーロッパの教会を分けた<b>宗教改革</b>を助けました。また、アジアの香辛料へ向かう海の道をさがしたヨーロッパの船乗りたちは、大洋をこえ、世界の2つの半分を永久に結びつけました。</p>
      <p>図は、ルネサンスが始まった${red("イタリアの都市国家")}を示しています。</p>`,
    cam: { target: camAt('eu', 10, 47), az: 0, el: 62, dist: 48 }, lit: 'italy', look: { reform: 0, ex: 0 }, scene: 'eu',
    fig: "ルネサンスが始まったイタリア",
  },
  {
    kicker: '12.1', title: "イタリアの都市国家", sub: "取り引き・銀行・後援者",
    body: `
      <p class="lede">イタリアはひとつの国ではなく、多くの独立した<b>都市国家</b>に分かれていました。十字軍の助けもあって東地中海との取り引きが盛んになり、ヨーロッパでもっとも豊かな土地のいくつかになりました。</p>
      <table class="data">
        ${M.CITIES.map(c => `<tr><td>${c.name}</td><td>${c.what}</td></tr>`).join('')}
      </table>
      <p>フィレンツェでは、<b>メディチ</b>家が銀行業で豊かになりました。${M.MEDICI.cosimo}年から、コジモ・デ・メディチが都市の政治を握り、その孫ロレンツォ（${M.MEDICI.lorenzoDied}年に死去）は<b>後援者（パトロン）</b>として有名でした。後援者とは、芸術家や学者にお金をはらって仕事をさせる人のことです。豊かな家、商人、教皇は、きそって都市を美しい建物や芸術で満たしました。</p>`,
    cam: { target: camAt('eu', 11, 44), az: 0, el: 62, dist: 32 }, lit: 'cities', look: { reform: 0, ex: 0 }, scene: 'eu',
    fig: "イタリアの都市国家",
  },
  {
    kicker: '12.2', title: "人文主義とルネサンスの芸術", sub: "ギリシャとローマをふり返る",
    body: `
      <p class="lede">ルネサンスの学者は、古代ギリシャとローマの書物を研究しました。この動き、<b>人文主義（ヒューマニズム）</b>は、人間の能力、歴史・詩・哲学の研究、そして死後だけでなくこの世の生活を大切にしました。</p>
      <ul class="rules">
        <li>芸術家は<b>遠近法</b>を使い、遠くのものを小さく描いて、平らな絵に奥行きを出しました。また、人体を研究して、あるがままに描きました。</li>
        <li><b>レオナルド・ダ・ヴィンチ</b>（${M.ART.leonardo[0]}–${M.ART.leonardo[1]}年）は<i>『モナ・リザ』</i>や<i>『最後の晩餐』</i>を描き、解剖の研究や機械の設計をノートにいっぱいに書きました。</li>
        <li><b>ミケランジェロ</b>は彫刻<i>『ダビデ像』</i>（${M.ART.david[0]}–${M.ART.david[1]}年）をほり、ローマのシスティーナ礼拝堂の天井画（${M.ART.sistine[0]}–${M.ART.sistine[1]}年）を描きました。</li>
      </ul>
      <p>建築家<b>フィリッポ・ブルネレスキ</b>は、だれにもできなかった問題を解きました。フィレンツェ大聖堂の大きな吹きぬけの交差部に、どう屋根をかけるかという問題です。${M.DOME.from}年から${M.DOME.to}年まで、彼の職人たちは、支える木の枠なしで、図のように1段ずつドームを積み上げました。いまも世界最大のれんがのドームです。</p>`,
    cam: { target: [ST.dome - 1.2, 2.4, 0], az: -18, el: 18, dist: 34 }, lit: 'newring', look: { reform: 0, ex: 0 }, scene: 'dome',
    fig: "ブルネレスキのドーム、1420–1436",
  },
  {
    kicker: '12.3', title: "印刷機", sub: "大ぜいのための本",
    body: `
      <p class="lede">印刷が始まる前は、ヨーロッパのどの本も手で書き写されていたので、本はめずらしく、高価でした。</p>
      <p>ドイツのマインツで、${M.PRESS.year}ごろ、<b>ヨハネス・グーテンベルク</b>は<b>活版（かっぱん）</b>で刷る印刷機をつくりました。活版とは、1文字ごとにつくった小さな金属の活字で、行に組み、インクをつけて刷り、また使えるものです。図のような印刷機は、1日に何百枚もの紙を刷れました。</p>
      <p>グーテンベルクの聖書は${M.PRESS.bible}ごろに完成し、約${M.PRESS.copies}部が刷られました。1500年までには、ヨーロッパ中の${M.PRESS.towns}を超える町で印刷屋が仕事をしていました。</p>
      <ul class="rules">
        <li>本が安くなり、読み方を学ぶ人が増えました。</li>
        <li>新しい考え、地図、発見がこれまでになく速く広まり、学者はおたがいの仕事を確かめられるようになりました。</li>
        <li>ラテン語だけでなく、ふだん使う言葉の本がより多く刷られました。</li>
      </ul>
      <p>（彫った木の板による印刷や、活版による印刷も、中国や朝鮮でもっと前に発明されていました。）</p>`,
    cam: { target: [ST.press + 0.4, 2.0, 0], az: 18, el: 16, dist: 21 }, lit: 'type', look: { reform: 0, ex: 0 }, scene: 'press',
    fig: "インクをつけ、おし、引く",
  },
  {
    kicker: '12.4', title: "宗教改革", sub: "ルター、カルヴァン、そしてカトリックの応答",
    body: `
      <p class="lede">多くのキリスト教徒は、教会の指導者の富や、<b>免罪符</b>の販売に不満をもっていました。免罪符とは、死後の罪の罰を短くできると教会が言っていた、お金の支払いです。</p>
      <p>${M.THESES}年、ドイツの修道士<b>マルティン・ルター</b>は、ヴィッテンベルクで、こうしたやり方に反対する<b>九十五か条の論題</b>を書きました。印刷された写しは、数週間でドイツ中に広まりました。ルターは、人は良い行いや支払いではなく、神への信仰によって救われること、そして最終的な権威は教皇ではなく聖書であることを教えました。彼は${M.WORMS}年に自分の言葉を取り消すことを拒み、聖書をドイツ語に翻訳しました。</p>
      <ul class="rules">
        <li>ルターやほかの離れた人々に従う人々は、<b>プロテスタント</b>とよばれました。${red("ルター派")}の教会は、北ドイツとスカンジナビアに広がりました。</li>
        <li>ジュネーヴでは、<b>ジャン・カルヴァン</b>が厳格な${blue("改革派")}の教会を率い、スイス、オランダ、スコットランドに広がりました。</li>
        <li>イングランドでは、ヘンリー8世が教皇と決別し、${M.SUPREMACY}年に自分をイングランド国教会の首長としました（灰色）。</li>
      </ul>
      <p>カトリック教会は、独自の改革、<b>カトリック改革</b>でこたえました。新しいイエズス会（${M.JESUITS}年）は学校を開き、宣教師を世界中に送りました。<b>トリエント公会議</b>（${M.TRENT[0]}–${M.TRENT[1]}年）は、カトリックの教えを守りながら、悪い慣習をなくしました。南ヨーロッパはカトリックのままで、そのあと一世紀にわたり宗教戦争が続きました。</p>`,
    cam: { target: camAt('eu', 10, 52), az: 0, el: 62, dist: 54 }, lit: 'lutheran', look: { reform: 1, ex: 0 }, scene: 'reform',
    fig: "1600年ごろのヨーロッパの教会",
  },
  {
    kicker: '12.5', title: "探検の航海", sub: "世界をめぐる海の道",
    body: `
      <p class="lede">アジアの香辛料・絹・その他の品物は、多くの仲買人を通ってヨーロッパに届き、仲買人ごとに値段が上がりました。ポルトガルとスペインは、アジアまで直接航海したいと考えました。</p>
      <p>新しい道具が長い航海を可能にしました。風にさからって進める小さく速い船の<b>キャラヴェル船</b>、磁気の<b>羅針盤</b>、そして太陽や星から緯度を知る<b>アストロラーベ</b>です。探検家は、金と名誉のため、そしてキリスト教を広めるために航海しました。</p>
      <table class="data">
        <tr><th>だれが</th><th>いつ</th><th>どの国のために</th><th>何を</th></tr>
        ${M.VOY.map(v => `<tr><td>${v.who}</td><td>${v.years}</td><td>${v.flag}</td><td>${v.what}</td></tr>`).join('')}
      </table>
      <p>マゼランとともに出発した約${M.MAGELLAN.crew[0]}人のうち、最後の1隻で帰ってきたのは${M.MAGELLAN.crew[1]}人だけでした。マゼラン自身は${M.MAGELLAN.killed}年にフィリピンで殺されました。それよりずっと前の${M.ZHENG[0]}年から${M.ZHENG[1]}年に、中国の提督<b>鄭和</b>は大船団を率いて東アフリカまで行きましたが、中国はそのあと航海をやめました。</p>`,
    cam: { target: camAt('world', 10, 5), az: 0, el: 62, dist: 66 }, lit: 'voyages', look: { reform: 0, ex: 0 }, scene: 'world',
    fig: "4つの航海、1487–1522",
  },
  {
    kicker: '12.6', title: "コロンブス交換", sub: "結びつけられた2つの世界",
    body: `
      <p class="lede">1492年のあと、植物・動物・人・病気が大西洋を両方向に行き来しました。歴史家はこれを<b>コロンブス交換</b>とよびます。</p>
      <table class="data">
        <tr><th>${red("アメリカ大陸へ")}</th><td>${list(M.TO_AMERICAS)}</td></tr>
        <tr><th>${blue("ヨーロッパ、アフリカ、アジアへ")}</th><td>${list(M.TO_EUROPE)}</td></tr>
      </table>
      <ul class="rules">
        <li>ジャガイモとトウモロコシは、ヨーロッパ、アフリカ、アジアで増えていく人口をささえました。</li>
        <li>馬と牛は、アメリカ大陸の平原の生活を変えました。</li>
        <li>天然痘などの病気には、先住民は免疫がなかったので、アメリカ大陸の人々の大きな割合が亡くなり、多くの場所で大多数が亡くなりました。</li>
        <li>ヨーロッパ人は砂糖のプランテーションをつくり、アフリカ人を奴隷にして強制的に働かせ、大西洋奴隷貿易を大規模に始めました。</li>
      </ul>`,
    cam: { target: camAt('world', -40, 25), az: 0, el: 62, dist: 40 }, lit: 'exchange', look: { reform: 0, ex: 1 }, scene: 'exchange',
    fig: "大西洋をわたって、両方向に",
  },
  {
    kicker: '12.7', title: "宇宙の新しい見方", sub: "科学革命が始まる",
    body: `
      <p class="lede">何世紀ものあいだ、ほとんどのヨーロッパ人は、地球は宇宙の中心でじっとしていて、そのまわりを太陽と惑星がまわっているという古代の見方を受け入れていました。</p>
      <p>${M.COPERNICUS}年、ポーランドの天文学者<b>ニコラウス・コペルニクス</b>は、${red("太陽")}が中心にあり、${blue('Earth')}はそのまわりをまわる惑星のひとつだと主張する本を出版しました。</p>
      <p>${M.GALILEO.telescope}年、イタリアの科学者<b>ガリレオ・ガリレイ</b>は望遠鏡をつくり、空に向けました。${M.GALILEO.moons}年、彼は木星のまわりをまわる4つの月を見つけました。すべてが地球のまわりをまわっているわけではないという証拠です。彼がコペルニクスの考えを主張したので、教会は${M.GALILEO.trial}年に彼を裁判にかけ、考えを取り消させました。</p>
      <p>コペルニクスやガリレオのような科学者は、古い権威よりも観察と実験を信じました。この方法、<b>科学的方法</b>が科学革命を始め、ルネサンス、宗教改革、大航海とならんで、近代世界の始まりとなりました。</p>`,
    cam: { target: [ST.sky, 0, 0], az: 0, el: 48, dist: 38 }, lit: 'sun', look: { reform: 0, ex: 0 }, scene: 'sky',
    fig: "太陽が中心",
  },
];

export const PLATES = {
  euland: { text: "ルネサンスと宗教改革のころのヨーロッパ。", facts: () => [] },
  italy: { text: "取り引きと銀行業で豊かになったイタリアの都市国家。", facts: () => [] },
  cities: { text: "イタリア・ルネサンスの大都市。", facts: () => M.CITIES.map(c => [c.name, c.what]) },
  lutheran: { text: "ヴィッテンベルクから広がるルター派の教会。", facts: s => { const e = M.refEvent(s.c); return [['year', `${Math.round(M.refYear(s.c))}`], ['latest', e ? e[1] : "ルター以前"]]; } },
  reformed: { text: "ジュネーヴから広がる改革派（カルヴァン派）の教会。", facts: () => [["カルヴァンがジュネーヴを指導する", `${M.CALVIN}`]] },
  anglican: { text: "ヘンリー8世以来、ローマから分かれたイングランド国教会。", facts: () => [["国王至上法", `${M.SUPREMACY}`]] },
  reformers: { text: "ヴィッテンベルク、ジュネーヴ、トリエント。", facts: () => [["九十五か条の論題", `${M.THESES}`], ["トリエント公会議", `${M.TRENT[0]}–${M.TRENT[1]}`]] },
  mainz: { text: "マインツ。グーテンベルクが聖書を印刷した場所。", facts: () => [['press', `about ${M.PRESS.year}`]] },
  cathedral: { text: "フィレンツェ大聖堂。大きな交差部は何十年も開いたままだった。", facts: () => [] },
  dome: { text: "ブルネレスキのドーム。下に木の枠なしで、1段ずつ積み上げた。", facts: s => [['year', `${Math.floor(M.domeYear(s.c))}`], ["積んだ段（模型）", `${Math.floor(M.ringsUp(s.c) + 1e-6)} of ${M.DOME.rings}`]] },
  newring: { text: "いま積んでいる段。閉じると、どの段も自分で支えた。", facts: s => [['year', `${Math.floor(M.domeYear(s.c))}`]] },
  lantern: { text: "てっぺんのランタン（頂塔）。ドーム本体ができたあとに加えられた。", facts: () => [] },
  frame: { text: "木のねじ式の印刷機：棒を回すと、おさえ板がねじで紙の上に下りる。", facts: () => [] },
  type: { text: "活字：金属の文字を行に組み、インクをつけて刷り、また使う。", facts: () => [] },
  sheets: { text: "刷られた紙。折って製本するために積まれている。", facts: s => [["この回", `${M.sheetsDone(s.c)} sheets`], ["グーテンベルク聖書", `about ${M.PRESS.copies}`]] },
  worldland: { text: "航海で結びつけられた世界。", facts: () => [] },
  voyages: { text: "航海の途中。", facts: s => { const v = M.VOY[M.voyNow(s.c)]; return [['who', v.who], ['when', v.years], ['for', v.flag], ['what', v.what]]; } },
  oldroutes: { text: "すでに行われた航海。", facts: () => [] },
  exchange: { text: "大西洋をこえるコロンブス交換。", facts: () => [] },
  westward: { text: "アメリカ大陸へ運ばれたもの。", facts: () => [['goods', M.TO_AMERICAS.join(', ')]] },
  eastward: { text: "アメリカ大陸から運ばれたもの。", facts: () => [['goods', M.TO_EUROPE.join(', ')]] },
  sun: { text: "コペルニクスが提案した、中心にある太陽。", facts: () => [["コペルニクスの本", `${M.COPERNICUS}`]] },
  orbits: { text: "太陽のまわりの惑星の道すじ（大きさの比率は正しくない）。", facts: () => [] },
  planets: { text: "望遠鏡以前に知られていた惑星。", facts: () => [['planets', M.PLANETS.map(p => p[0]).join(', ')]] },
  earth: { text: "地球：ほかの惑星とならぶ1つの惑星。", facts: () => [] },
  jupiter: { text: "ガリレオが見た、木星の4つの大きな月。", facts: () => [['seen', `${M.GALILEO.moons}`]] },
};
