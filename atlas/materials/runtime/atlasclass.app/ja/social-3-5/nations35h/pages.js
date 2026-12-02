// Native nations of North America, page by page: text on the left; for the figure the camera, the one lit thing and
// which scene's readout shows. Every number and place comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const MAPCAM = { target: at('areas', -97, 38.5), az: 0, el: 56, dist: 76 };
const DIO = k => ({ target: [ST[k], 0.6, 0.4], az: 0, el: 34, dist: 42 });

export const PAGES = [
  {
    kicker: "第3章", title: "北アメリカの先住民族", sub: "土地が、それぞれの暮らし方をどうつくったか",
    body: `
      <p class="lede">ヨーロッパ人が来るまでの何千年ものあいだ、北アメリカには人々が暮らしていました。人々は何百もの<b>国（ネーション）</b>をつくり、それぞれが自分たちの言語、信仰、政治のしくみをもっていました。</p>
      <p>同じような場所に住んでいた国どうしは、似た暮らし方をしていることがよくありました。歴史学者は、それらを<b>文化圏</b>にまとめます。それぞれの文化圏の土地、水、気候が、家や食べ物、衣服をかたちづくりました。</p>
      ${rows(["文化圏", "その文化圏の国々のいくつか"], M.AREAS.map(a => [a.name, a.nations.join(', ')]))}
      <p>図は、文化圏をひとつずつ光らせます。ふちは、おおまかにえがかれているだけです。</p>`,
    cam: MAPCAM, lit: 'area', look: { today: 0 }, scene: 'areas',
    fig: "北アメリカの文化圏",
  },
  {
    kicker: "3.1 · 5年生", title: "東部森林地帯", sub: "長屋とスリー・シスターズ",
    body: `
      <p class="lede">東部森林地帯には、深い森、たくさんの川、寒い冬がありました。</p>
      <p><b>ハウデノサニー</b>（イロコイ）は、木の柱にニレの樹皮をかぶせた<b>長屋</b>に住んでいました。同じ氏族のたくさんの家族が、ひとつの長屋を分けあいました。氏族の母たちが、首長を選びました。</p>
      <p>人々は<b>スリー・シスターズ</b>（3姉妹）をいっしょに育てました。トウモロコシは高く育ち、豆はトウモロコシの茎にからまってのぼり、カボチャの広い葉は土に影をつくります。図は、ひとつの畑に種をまき、育てます。</p>
      <p>5つの国、${M.NATIONS5.slice(0, -1).join(', ')}と${M.NATIONS5.at(-1)}は、大いなる平和の法のもとで結びつき、<b>ハウデノサニー連合</b>をつくりました。タスカローラが${M.TUSCARORA}ごろに加わって、6つになりました。</p>`,
    cam: DIO('woodlands'), lit: 'sisters', look: { today: 0 }, scene: 'woodlands',
    fig: "長屋とスリー・シスターズの畑",
  },
  {
    kicker: "3.2 · 5年生", title: "グレートプレーンズ（大平原）", sub: "バイソンと馬",
    body: `
      <p class="lede">大平原は草の海です。かつては、巨大な<b>バイソン</b>（野牛）の群れが歩きまわっていました。</p>
      <p>ラコタ、シャイアン、コマンチなどの国々は、群れを追って移動しました。家は<b>ティピ</b>で、バイソンの毛皮を柱にかぶせた、すばやく立てたりたたんだりして運べるものでした。</p>
      <p>人々は、バイソンのどの部分も使いました。</p>
      ${rows(['part', "用途"], M.BISON_USES)}
      <p>スペイン人の入植者が、アメリカ大陸に馬を持ちこみました。1700年代には、多くの平原の国々が、狩りや移動に馬に乗っていました。</p>`,
    cam: DIO('plains'), lit: 'bison', look: { today: 0 }, scene: 'plains',
    fig: "ティピの野営地とバイソンの群れ",
  },
  {
    kicker: "3.3 · 5年生", title: "南西部", sub: "かわいた土地のプエブロ",
    body: `
      <p class="lede">南西部は暑くてかわいていて、雨がほとんど降りません。</p>
      <p>ホピやズニなどの<b>プエブロ</b>の人々は、<b>アドベ</b>で家をつくりました。アドベは、泥とわらを日にほしてつくったれんがです。厚いアドベの壁は、昼はすずしく、夜はあたたかいままです。</p>
      <p>家は階ごとに重ねられ、それぞれ下の階よりひっこんでいました。人々は<b>はしご</b>で屋根にのぼりました。トウモロコシ、豆、カボチャを育て、水は1滴も大切に使いました。</p>
      <p><b>ディネ</b>（ナバホ）は、<b>ホーガン</b>とよばれる丸い家をつくり、のぼる朝日に向けて、入り口を東にしました。</p>`,
    cam: DIO('southwest'), lit: 'pueblo', look: { today: 0 }, scene: 'southwest',
    fig: "プエブロとホーガン",
  },
  {
    kicker: "3.4 · 5年生", title: "北西海岸", sub: "スギとさけ",
    body: `
      <p class="lede">北西海岸は雨が多く、高いスギの森と、魚でいっぱいの川があります。</p>
      <p>毎年、<b>さけ</b>が川をのぼってきます。トリンギット、ハイダ、チヌークなどの国々は、1年じゅう食べられるだけの量をとって、ほしました。</p>
      <p>近くに食べ物がたくさんあったので、ひとつの場所に住みつづけることができました。人々はスギで大きな<b>板づくりの家</b>をつくり、1本のスギの木からカヌーをほり、家族の歴史を語る動物をほった<b>トーテムポール</b>を立てました。</p>
      <p><b>ポトラッチ</b>では、家族が大切な出来事を祝って、ごちそうをふるまい、贈り物をしました。</p>`,
    cam: DIO('northwest'), lit: 'totem', look: { today: 0 }, scene: 'northwest',
    fig: "板づくりの家、トーテムポール、さけの遡上",
  },
  {
    kicker: "3.5 · 5年生", title: "今の先住民の国々", sub: "自分たちの政府",
    body: `
      <p class="lede">先住民の国々は、過去のものだけではありません。今も、何百万人もの先住民がアメリカ合衆国に暮らしています。</p>
      <p>アメリカ合衆国は、${M.TRIBES}の部族を認めています。それぞれが<b>主権</b>をもつ国であり、自分たちの政府をもち、自分たちの法律をつくり、学校、裁判所、警察を運営しています。</p>
      <p>ナバホ・ネーションは最も広い土地をもち、アリゾナ州、ニューメキシコ州、ユタ州にまたがる約${M.NAVAJO_MI2.toLocaleString('en-US')}平方マイルです。図は、3つの国の首都に印をつけます。</p>
      ${rows(['nation', 'capital'], M.CAPS.map(c => [c[0], c[1]]))}`,
    cam: MAPCAM, lit: 'today', look: { today: 1 }, scene: 'areas',
    fig: "今の3つの先住民の国の首都",
  },
];

const c = s => s.c;
export const PLATES = {
  namap: { text: "北アメリカ。何千年ものあいだ、先住民の国々の故郷でした。", facts: () => [["示された文化圏", String(M.AREAS.length)]] },
  area: { text: "文化圏：土地のおかげで、似た暮らし方をした国々。", facts: s => { const a = M.AREAS[M.areaAt(c(s))]; return [['area', a.name], ['nations', a.nations.join(', ')]]; } },
  today: { text: `今、アメリカ合衆国は${M.TRIBES}の部族を認めていて、それぞれが自分たちの政府をもっています。`, facts: s => { const k = M.CAPS[M.capAt(c(s))]; return [['nation', k[0]], ['capital', k[1]]]; } },
  longhouse: { text: "長屋：柱を弓なりに曲げて、ニレの樹皮でおおったもの。氏族の家族が、それぞれのかまどをもって、長屋にそって暮らしました。", facts: () => [['people', "ハウデノショーニー"], ['material', "木とニレの樹皮"]] },
  sisters: { text: "スリー・シスターズ：トウモロコシが豆をささえ、カボチャが雑草を日かげにします。", facts: s => [['now', M.stage(c(s))]] },
  camp: { text: "ティピ：柱とバイソンの毛皮でできていて、群れを追って、すばやくたたんで移動できました。", facts: () => [['people', "ラコタ"], ['material', "柱とバイソンの毛皮"]] },
  bison: { text: "バイソンは、食べ物、衣服、すまい、道具をあたえてくれました。", facts: s => { const u = M.BISON_USES[M.useAt(c(s))]; return [[u[0], u[1]]]; } },
  rider: { text: "馬はスペインの植民地から来て、平原を北へ広がりました。", facts: () => [['by', "1700年代"]] },
  pueblo: { text: "プエブロ：アドベの家を階ごとに重ね、はしごでのぼります。", facts: () => [['stories', String(M.STORIES)], ['material', "アドベ（日にほした泥とわら）"]] },
  climber: { text: "はしごが、屋根から屋根へつながっていました。", facts: s => [['story', String(Math.min(M.STORIES, Math.floor(M.climb(c(s))) + 1))]] },
  hogan: { text: "ディネのホーガン：丸く、丸太と土でできていて、入り口は東を向いています。", facts: () => [["入り口の向き", 'east']] },
  plankhouse: { text: "板づくりの家：スギの骨組みの上にスギの板をはったもの。", facts: () => [['material', 'cedar']] },
  totem: { text: "トーテムポール：スギからほられ、家族の物語を語る動物がきざまれています。", facts: () => [['material', 'cedar']] },
  salmon: { text: "さけは毎年、川をのぼります。ほしたさけは、冬のあいだ人々の食べ物になりました。", facts: () => [["表示している魚", String(M.SALMON)]] },
  canoe: { text: "1本のスギの木からほったカヌー。", facts: () => [['material', "スギの丸太1本"]] },
};
