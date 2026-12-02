// Maps and the five themes, page by page: text on the left; for the figure on the right the camera, the one lit thing
// and which scene's readout shows. Every number and place comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第1章", title: "地図と5つのテーマ", sub: "地図の読み方と、場所を見る5つの方法",
    body: `
      <p class="lede"><b>地図</b>は、ある場所を真上から見た絵です。</p>
      <p>この地図はアメリカ合衆国を表しています。上が北です。<b>方位記号</b>は、4つの<b>基本の方位</b>、つまり北・東・南・西を示します。</p>
      <p>その間には<b>中間の方位</b>があります。北東・南東・南西・北西です。赤い針が、ひとつずつ順に名前を示すのを見てみましょう。</p>`,
    cam: { target: at('cover', -95, 36.5), az: 0, el: 58, dist: 84 }, lit: 'rose', look: { grid: 0 }, scene: 'cover',
    fig: "アメリカ合衆国と方位記号",
  },
  {
    kicker: "1.1 · 3年生", title: "地図の部分", sub: "タイトル、方位記号、凡例、縮尺",
    body: `
      <p class="lede">たいていの地図には、同じ部分があります。それぞれの部分が、地図を読む助けになります。</p>
      <ul class="rules">
        <li><b>タイトル</b>：その地図が何を表しているかを示す。</li>
        <li><b>方位記号</b>：方位を示す。</li>
        <li><b>凡例</b>（<b>キー</b>）：それぞれの記号が何を意味するかを示す。</li>
        <li><b>縮尺</b>：ものが実際にどれだけはなれているかを示す。</li>
      </ul>
      <p>この町の地図では、凡例から、屋根が黒い建物が学校だとわかります。歩く人は、家を出て東へ${M.EAST1}ブロック、そのあと北へ${M.NORTH1}ブロック進むと学校に着きます。</p>`,
    cam: { target: [ST.town + 2.2, 0, 0.6], az: 0, el: 50, dist: 50 }, lit: 'walk', look: { grid: 0 }, scene: 'town',
    fig: "町の地図：学校へ歩く道",
  },
  {
    kicker: "1.2 · 3年生", title: "縮尺と距離", sub: "本当はどれくらいはなれている？",
    body: `
      <p class="lede">地図は、表している場所よりずっと小さくなっています。<b>縮尺</b>は、どれくらい小さいかを教えてくれます。</p>
      <p>この地図では、縮尺バーの1つ分の長さが${M.SCALE.miles}マイルを表しています。バーをミルブルックからパインヒルまで並べると、${M.SCALE.lengths}回ぶん入ります。</p>
      <div class="eq">${M.SCALE.lengths} × ${M.SCALE.miles}マイル = ${M.MILES2}マイル</div>
      <p>つまり、2つの町は約${M.MILES2}マイルはなれています。曲がりくねった道は、2つの町を結ぶまっすぐな線より長くなります。</p>`,
    cam: { target: [ST.scale, 0, 0.4], az: 0, el: 46, dist: 42 }, lit: 'ruler', look: { grid: 0 }, scene: 'scale',
    fig: "縮尺バーではかる",
  },
  {
    kicker: '1.3 · Grade 3', title: "大陸と海洋", sub: "いちばん大きな陸地と水",
    body: `
      <p class="lede">地球には、7つの<b>大陸</b>と5つの<b>海洋</b>があります。</p>
      <p>大陸を大きい順にならべると、${M.CONTINENTS.slice(0, -1).join(', ')}と${M.CONTINENTS.at(-1)}です。南極のまわりにある南極大陸は、この地図の下の外にあります。</p>
      <p>海洋を大きい順にならべると、${M.OCEANS.slice(0, -1).join(', ')}と${M.OCEANS.at(-1)}です。地球の表面の約71パーセントは水です。</p>
      <p>アメリカ合衆国は北アメリカにあります。図は、大陸をひとつずつ光らせます。</p>`,
    cam: { target: at('world', 10, 12), az: 0, el: 62, dist: 150 }, lit: 'cont', look: { grid: 0 }, scene: 'world',
    fig: "大陸と海洋",
  },
  {
    kicker: "1.4 · 4年生", title: "緯度と経度", sub: "すべての場所に「住所」をあたえる格子",
    body: `
      <p class="lede"><b>緯度</b>と<b>経度</b>の線は、地球の上に格子をつくります。どの場所も、この格子の上のひとつの点にあたります。</p>
      <ul class="rules">
        <li><b>緯度</b>の線は、東西にのびています。その場所が<b>赤道</b>から北や南へどれくらいはなれているかを表します。赤道は0°です。</li>
        <li><b>経度</b>の線は、南北にのびています。その場所が<b>本初子午線</b>から東や西へどれくらいはなれているかを表します。本初子午線は0°で、ロンドンを通ります。</li>
      </ul>
      <p>赤道は、地球を北半球と南半球の2つの<b>半球</b>に分けます。本初子午線は、地球を西半球と東半球に分けるのに役立ちます。</p>
      ${rows(['city', 'latitude', 'longitude'], M.CITIES.map(c => [c.name, M.fmtLat(c.lat), M.fmtLon(c.lon)]))}`,
    cam: { target: at('world', 10, 12), az: 0, el: 62, dist: 150 }, lit: 'city', look: { grid: 1 }, scene: 'world',
    fig: "赤道、本初子午線、4つの都市",
  },
  {
    kicker: "1.5 · 3年生", title: "地理の5つのテーマ", sub: "場所を見る5つの方法",
    body: `
      <p class="lede">地理学者は、場所について5種類の問いをたてます。これが<b>地理の5つのテーマ</b>です。</p>
      <ul class="rules">
        <li><b>位置</b>：それはどこにあるか。正確な位置は住所のようなものです。相対的な位置は、くらべて表します。たとえば、町は川の東にあります。</li>
        <li><b>場所</b>：それはどんなところか。丘や川は自然の特徴です。家や道路は人がつくった特徴です。</li>
        <li><b>人間と環境の相互作用</b>：人と土地は、たがいにどう変えあうか。農家は畑をたがやします。人は川をわたるために橋をつくります。</li>
        <li><b>移動</b>：人、物、考えはどう移動するか。トラックで、船で、電話で。</li>
        <li><b>地域</b>：共通点のあるのはどの範囲か。川の東の農場は、農業地域をつくっています。</li>
      </ul>`,
    cam: { target: [ST.themes, 0.4, 0.2], az: 0, el: 36, dist: 50 }, lit: 'themes', look: { grid: 0 }, scene: 'themes',
    fig: "川の谷（テーマをひとつずつ）",
  },
];

const c = s => s.c;
export const PLATES = {
  usmap: { text: "上から見たアメリカ合衆国。ほとんどの地図では、上が北です。", facts: () => [["地図の上", 'north']] },
  rose: { text: "方位記号は方位を示します。赤い針が、ひとつずつ順に名前を示します。", facts: s => { const d = M.DIRS[M.dirAt(c(s)).k]; return [['pointing', `${d[0]} (${d[1]})`], ['cardinal', "北、東、南、西"], ['intermediate', "北東、南東、南西、北西"]]; } },
  town: { text: "架空の町。通りは東西に、大通りは南北にのびています。", facts: () => [["ブロックのはば", String(M.TOWN.cols - 1)]] },
  river: { text: "ほとんどの地図で、水は青でえがかれます。", facts: () => [['symbol', "青い線"]] },
  school: { text: "学校：凡例には、その記号である、屋根が黒い建物がのっています。", facts: () => [["家から", `東へ${M.EAST1}、北へ${M.NORTH1}`]] },
  key: { text: "凡例（キー）は、地図の上のそれぞれの記号が何を意味するかを示します。", facts: () => [['symbols', "家、学校、公園、川"]] },
  bar: { text: "縮尺バー：そのひとつ分の長さが1ブロックを表します。", facts: () => [["1つ分の長さ", "1ブロック"]] },
  rose1: { text: "方位記号。北が上なので、東は右です。", facts: () => [['up', 'north'], ['right', 'east']] },
  walk: { text: `学校へ歩く道：東へ${M.EAST1}ブロック、そのあと北へ${M.NORTH1}ブロック。`, facts: s => { const w = M.walker(c(s)); return [['east', `${M.EAST1}ブロックのうち${Math.floor(w.x + 1e-6)}ブロック`], ['north', `${M.NORTH1}ブロックのうち${Math.floor(w.y + 1e-6)}ブロック`]]; } },
  county: { text: "2つの架空の町がある郡の地図。", facts: () => [['towns', "ミルブルック、パインヒル"]] },
  bar2: { text: `この地図では、縮尺バーの1つ分の長さが${M.SCALE.miles}マイルを表しています。`, facts: () => [["1つ分の長さ", `${M.SCALE.miles} miles`]] },
  ruler: { text: "縮尺バーを、一方の町からもう一方の町まで端から端まで並べたところ。", facts: s => { const n = M.laid2(c(s)); return [["並べた長さの数", `${n} of ${M.SCALE.lengths}`], ['distance', `${n * M.SCALE.miles} miles`]]; } },
  world: { text: "紙の上に平らにした世界全体。地球儀なら、のびずに表せます。", facts: () => [['continents', String(M.CONTINENTS.length)], ['oceans', String(M.OCEANS.length)]] },
  cont: { text: "大陸とは、地球の7つの最も大きな陸地のひとつです。", facts: s => [['lit', M.contAt(c(s))], ['largest', M.CONTINENTS[0]], ['smallest', M.CONTINENTS.at(-1)]] },
  equator: { text: "赤道：緯度0°。北極と南極のちょうど真ん中の線です。", facts: () => [['latitude', '0°']] },
  meridian: { text: "本初子午線：経度0°。ロンドンのグリニッジを通ります。", facts: () => [['longitude', '0°']] },
  city: { text: "都市の緯度と経度：その2本の線が交わるところ。", facts: s => { const cy = M.CITIES[M.cityAt(c(s)).k]; return [['city', cy.name], ['latitude', M.fmtLat(cy.lat)], ['longitude', M.fmtLon(cy.lon)]]; } },
  valley: { text: "架空の川の谷：丘、川、町、道路、農場があります。", facts: () => [['themes', String(M.THEMES.length)]] },
  themes: { text: "地理の5つのテーマ。赤いものが、いま読んでいるテーマにあたります。", facts: s => { const t = M.THEMES[M.themeAt(c(s))]; return [['theme', t[0]], ['asks', t[1]]]; } },
};
