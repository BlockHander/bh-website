// A growing nation, page by page: text on the left; for the figure the camera, the one lit thing and which scene's
// readout shows. Every date, number and place comes from model.js.
import * as M from './model.js';
import { mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const fmt = n => n.toLocaleString('en-US');
const cam = (which, lon = -96, lat = 37) => ({ target: at(which, lon, lat), az: 0, el: 56, dist: 70 });

export const PAGES = [
  {
    kicker: "第8章", title: "成長する国家", sub: "西の太平洋へ、そして遠くから来る人々",
    body: `
      <p class="lede">1783年、アメリカ合衆国は西へはミシシッピ川までしか届いていませんでした。1853年には、太平洋まで広がりました。</p>
      <p>図は、土地をひとつずつ順に加えていきます。</p>
      ${rows(['year', 'land', 'from'], M.ACQ.map(([y, n, f]) => [y, n, f]))}
      <p>この土地の多くは、もともと先住民の国々の故郷でした。国が大きくなるにつれ、先住民はその大部分を失いました。</p>`,
    cam: cam('grow'), lit: 'land', look: { route: 0, lp: 0 }, scene: 'grow',
    fig: "広がるアメリカ合衆国、1783–1853年",
  },
  {
    kicker: "8.1 · 5年生", title: "ルイジアナ買収", sub: "国の大きさが2倍になる",
    body: `
      <p class="lede">${M.LOUISIANA.year}年、${M.LOUISIANA.president}大統領は${M.LOUISIANA.from}から、ルイジアナ地方を$${M.LOUISIANA.price}百万で買いました。</p>
      <p>この土地はミシシッピ川からロッキー山脈まで広がっていました。面積は約${fmt(M.LOUISIANA.mi2)}平方マイルで、買う前の国全体（${fmt(M.LOUISIANA.before)}）とほとんど同じ大きさだったので、アメリカ合衆国は約2倍の大きさになりました。</p>
      <p>この買い物で、国はニューオーリンズの港を手に入れたので、農家は作物をミシシッピ川から海へ送れるようになりました。</p>`,
    cam: cam('grow'), lit: 'purchase', look: { route: 0, lp: 1 }, scene: 'grow',
    fig: "ルイジアナ買収（1803年）",
  },
  {
    kicker: "8.2 · 5年生", title: "ルイスとクラーク", sub: "西部の探検（1804〜1806年）",
    body: `
      <p class="lede">ジェファーソンは、メリウェザー・ルイスとウィリアム・クラークを送り、新しい土地を探検して太平洋への道を見つけさせました。</p>
      <p>2人の一行、<b>探検隊（Corps of Discovery）</b>は、${M.LC.left}にセントルイス近くを出発しました。ミズーリ川をさかのぼり、ロッキー山脈を越えました。</p>
      <p>レムハイ・ショショーニ族の女性、<b>サカガウィア</b>が一行と旅をしました。ショショーニ族と話をし、山を越えるための馬を手に入れるのを助けました。</p>
      <p>一行は${M.LC.pacific}に太平洋に着き、${M.LC.back}にセントルイスへ戻りました。土地、植物、動物、出会った人々の国についての地図と記録を持ち帰りました。</p>`,
    cam: cam('routes', -106, 43), lit: 'lewis', look: { route: 0, lp: 0 }, scene: 'routes',
    fig: "ルイスとクラークの道",
  },
  {
    kicker: "8.3 · 5年生", title: "西へのトレイルとゴールドラッシュ", sub: "幌馬車とフォーティナイナーズ",
    body: `
      <p class="lede">1840年代、何千もの家族が<b>幌馬車</b>に荷物を積み、<b>オレゴン・トレイル</b>を通って西へ向かいました。</p>
      <p>この道は、ミズーリ州インディペンデンスからオレゴンまで、約${fmt(M.TRAIL.miles)}マイルありました。旅には${M.TRAIL.months}か月かかりました。人々は、ゆたかな農地を求めてやって来ました。</p>
      <p>${M.TRAIL.gold}、カリフォルニアのサッターズ・ミルで金が見つかりました。${M.TRAIL.rush}には、たくさんの人がそこへ押し寄せたので、<b>フォーティナイナーズ</b>（四十九年組）と呼ばれました。カリフォルニアは急に大きくなり、1850年に州になりました。</p>`,
    cam: cam('routes', -106, 41.5), lit: 'oregon', look: { route: 1, lp: 0 }, scene: 'routes',
    fig: "オレゴン・トレイルとカリフォルニアの金",
  },
  {
    kicker: "8.4 · 5年生", title: "西へ追われた先住民の国々", sub: "涙の道",
    body: `
      <p class="lede">入植者がもっと土地をほしがると、政府は先住民の国々を土地から追い出しました。</p>
      <p>${M.REMOVAL.act}年の<b>インディアン移住法</b>は、アンドリュー・ジャクソン大統領が署名し、${M.REMOVAL.nations.slice(0, -1).join(', ')}と${M.REMOVAL.nations.at(-1)}の国々を南東部からインディアン準州（今のオクラホマ州）へ強制的に移住させることにつながりました。</p>
      <p>${M.REMOVAL.march}、兵士たちはチェロキー族を、冬のあいだ西へ歩かせました。約${fmt(M.REMOVAL.died)}人のチェロキー族が亡くなりました。この旅は<b>涙の道（Trail of Tears）</b>と呼ばれます。</p>
      <p>チェロキー・ネーションは、オクラホマで政府をつくり直し、今もそこに首都があります。</p>`,
    cam: cam('routes', -89, 36), lit: 'tears', look: { route: 2, lp: 0 }, scene: 'routes',
    fig: "涙の道（1838〜39年）",
  },
  {
    kicker: "8.5 · 5年生", title: "鉄道と移民", sub: "国をひとつにつなぐ",
    body: `
      <p class="lede">${M.RAIL.act}年、議会は2つの会社にお金を払って、国を横断する鉄道をつくらせました。セントラル・パシフィック社はサクラメントから東へ、ユニオン・パシフィック社はオマハから西へ向けてつくりました。</p>
      <p>何千人もの中国人労働者が、けわしいシエラネバダ山脈を通るセントラル・パシフィック鉄道の多くをつくりました。多くのアイルランド人労働者が、ユニオン・パシフィック鉄道をつくりました。2つの路線は${M.RAIL.met}に${M.RAIL.place}で出会いました。数か月かかっていた国の横断が、約1週間でできるようになりました。</p>
      <p>何百万人もの<b>移民</b>が、仕事と自由を求めてアメリカ合衆国に来ました。${M.ELLIS.open}から${M.ELLIS.close}までに、${M.ELLIS.millions}百万人以上が、ニューヨーク港の<b>エリス島</b>に最初に上陸しました。</p>`,
    cam: cam('routes', -96, 40), lit: 'rail', look: { route: 3, lp: 0 }, scene: 'routes',
    fig: "大陸横断鉄道とエリス島",
  },
];

const c = s => s.c;
export const PLATES = {
  namap: { text: "北アメリカ。アメリカ合衆国が西へ広がるようす。", facts: () => [['from', '1783'], ['to', '1853']] },
  land: { text: "アメリカ合衆国が持っていた土地。いちばん新しい部分が赤く立ち上がります。", facts: s => { const a = M.acqAt(M.coverYear(c(s))); return a ? [['year', String(a[0])], ['latest', a[1]], ['from', a[2]]] : [['year', "1783年より前"]]; } },
  purchase: { text: "ルイジアナ買収：ミシシッピ川からロッキー山脈まで。", facts: () => [['year', String(M.LOUISIANA.year)], ['price', `$${M.LOUISIANA.price} million`], ['size', `約${fmt(M.LOUISIANA.mi2)}平方マイル`]] },
  routemap: { text: "今のアメリカ合衆国と、1800年代の道。", facts: () => [['routes', String(M.ROUTES.length)]] },
  lewis: { text: "探検隊：ミズーリ川をさかのぼり、ロッキー山脈を越え、コロンビア川を下って太平洋へ。", facts: () => [['left', M.LC.left], ["太平洋に到着", M.LC.pacific], ['back', M.LC.back]] },
  oregon: { text: "オレゴン・トレイル。幌馬車のそばを歩いた道。", facts: () => [['length', `約${fmt(M.TRAIL.miles)}マイル`], ['time', `${M.TRAIL.months} months`], ["金が見つかる", M.TRAIL.gold]] },
  tears: { text: "涙の道：チェロキー族が故郷からインディアン準州へ強制移住させられた道。", facts: () => [['when', M.REMOVAL.march], ['died', `about ${fmt(M.REMOVAL.died)}`]] },
  rail: { text: "2本の鉄道が、出会うまで向かい合ってつくられました。", facts: () => [['met', M.RAIL.met], ['where', M.RAIL.place], ["エリス島", `${M.ELLIS.open}–${M.ELLIS.close}`]] },
};
