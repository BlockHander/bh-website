// Regions of the United States, page by page: text on the left; for the figure the camera, the one lit thing and which
// scene's readout shows. Every number and place comes from model.js.
import * as M from './model.js';
import { mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const R = k => M.REGIONS.find(r => r.key === k);
const res = w => M.RESOURCES.find(r => r[0] === w);
const MAPCAM = which => ({ target: at(which, -96, 36.5), az: 0, el: 56, dist: 72 });

export const PAGES = [
  {
    kicker: "第2章", title: "アメリカ合衆国の地域", sub: "土地、水、資源、そして州",
    body: `
      <p class="lede">アメリカ合衆国には${M.STATES}の州があります。地理学者は、それらを<b>地域</b>にまとめます。地域とは、共通点のある場所のまとまりです。</p>
      <p>よく使われる分け方のひとつは、${M.REGIONS.length}つの地域に分けるものです。${M.REGIONS.slice(0, -1).map(r => r.name).join(', ')}と${M.REGIONS.at(-1).name}です。同じ地域の州は、たがいに近く、地形、気候、生計の立て方が似ていることがよくあります。</p>
      ${rows(['region', 'states'], M.REGIONS.map(r => [r.name, String(r.states.length)]))}
      <p>どの本でも同じ線を引くとはかぎりません。デラウェア州、メリーランド州、ウェストバージニア州を別の地域に入れる本もあります。この地図の外にあるアラスカ州とハワイ州は、西部に入ります。</p>`,
    cam: MAPCAM('regions'), lit: 'region', look: {}, scene: 'regions',
    fig: "5つの地域",
  },
  {
    kicker: '2.1 · Grade 4', title: "山と平原", sub: "土地のかたち",
    body: `
      <p class="lede"><b>地形</b>とは、山、谷、平原のような、土地の自然なかたちのことです。</p>
      <ul class="rules">
        <li><b>ロッキー山脈</b>は、西部を通っています。高くて、ごつごつしています。</li>
        <li><b>アパラチア山脈</b>は、東部を通っています。ずっと古く、けずられて低く丸くなっています。</li>
        <li><b>大平原</b>は、その2つの間にあります。広くて平らな土地で、農業や牧場に向いています。</li>
        <li>低くて平らな<b>海岸平野</b>が、大西洋とメキシコ湾にそって続いています。</li>
      </ul>
      <p>図では、高い土地ほど高く立ち上がります。</p>`,
    cam: MAPCAM('land'), lit: 'mountains', look: {}, scene: 'land',
    fig: "山脈と平原",
  },
  {
    kicker: "2.2 · 4年生", title: "川、湖、海岸", sub: "水のある場所",
    body: `
      <p class="lede"><b>ミシシッピ川</b>は、ミネソタ州のイタスカ湖から始まり、南のメキシコ湾へ流れます。</p>
      <p>たくさんの小さな川が、この川に流れこみます。船やはしけが、作物や品物をこの川にそって運びます。</p>
      <p>5つの<b>五大湖</b>は、アメリカ合衆国とカナダのあいだにあります。スペリオル湖、ミシガン湖、ヒューロン湖、エリー湖、オンタリオ湖です。ミシガン湖だけが、全体がアメリカ合衆国の中にあります。</p>
      <p>この国には、太平洋、大西洋、メキシコ湾に面した海岸があります。多くの大都市は、船が行ける海岸、湖、川ぞいに発達しました。</p>`,
    cam: MAPCAM('land'), lit: 'river', look: {}, scene: 'land',
    fig: "ミシシッピ川は南へ流れる",
  },
  {
    kicker: "2.3 · 4年生", title: "天然資源", sub: "土地と水がくれるもの",
    body: `
      <p class="lede"><b>天然資源</b>とは、水、土、木、石油のように、人が使う自然からのものです。</p>
      <ul class="rules">
        <li><b>再生可能</b>な資源は、また育ったり、補われたりします。森林、作物、魚、風、日光です。</li>
        <li><b>再生不可能</b>な資源は、できるのに何百万年もかかります。使ってしまうとなくなります。石油、石炭、天然ガスです。</li>
      </ul>
      <p>それぞれの地域は、持っているものを使います。${R('southwest').name}にあるテキサス州は、どの州よりも多くの石油をくみ上げています。${R('west').name}にあるワイオミング州は、石炭を最も多く掘っています。${M.NAMES[res('Corn')[5]]}は、${R('midwest').name}のゆたかな土でトウモロコシを育てます。ワシントン州は、リンゴを最も多く育てています。メイン州は、ロブスターで有名です。</p>`,
    cam: MAPCAM('res'), lit: 'nonrenew', look: {}, scene: 'res',
    fig: "資源と、それがとれる場所",
  },
  {
    kicker: "2.4 · 4年生", title: "州と州都", sub: "それぞれの州のしくみ",
    body: `
      <p class="lede">どの州にも<b>州都</b>があります。州都は、その州の政府が集まる都市です。</p>
      <p>どの州も、ほとんど同じように働いています。それぞれ自分の憲法、州を率いる<b>知事</b>、法律をつくる<b>議会</b>、そして自分の裁判所をもっています。</p>
      <p>州都がいつも最大の都市とはかぎりません。</p>
      ${rows(['state', 'capital', "最大都市"], M.CAPITALS.map(r => [M.NAMES[r[0]], r[1], r[4]]))}
      <p>オハイオ州では、州都と最大都市が同じ、コロンバスです。</p>`,
    cam: MAPCAM('caps'), lit: 'state', look: {}, scene: 'caps',
    fig: "州と、その州都と最大都市",
  },
];

const c = s => s.c;
export const PLATES = {
  regmap: { text: `アメリカ合衆国：${M.STATES}の州。`, facts: () => [['states', String(M.STATES)], ['regions', String(M.REGIONS.length)]] },
  region: { text: "図に名前が出ている地域が、赤く光ります。", facts: s => { const r = M.REGIONS[M.regionAt(c(s))]; return [['region', r.name], ['states', String(r.states.length)]]; } },
  landmap: { text: "アメリカ合衆国の土地。高い土地ほど高く立ち上がります。", facts: () => [['ranges', M.RANGES.length + ' shown']] },
  mountains: { text: "西部のロッキー山脈と東部のアパラチア山脈、その間の大平原。", facts: () => M.RANGES.map(r => ['range', r.name]) },
  river: { text: "ミシシッピ川：ミネソタ州のイタスカ湖から南のメキシコ湾へ。", facts: () => [['starts', "イタスカ湖（ミネソタ州）"], ['ends', "メキシコ湾"]] },
  resmap: { text: "天然資源がとれる場所のいくつか。", facts: () => [['shown', String(M.RESOURCES.length)]] },
  nonrenew: { text: "再生不可能：石油と石炭は、できるのに何百万年もかかりました。", facts: () => M.RESOURCES.filter(r => r[1] === 'nonrenewable').map(r => [r[0], M.NAMES[r[5]]]) },
  renew: { text: "再生可能：作物、木、魚は、大切に使えば、また育ちます。", facts: () => M.RESOURCES.filter(r => r[1] === 'renewable').map(r => [r[0], M.NAMES[r[5]]]) },
  capmap: { text: "五十の州、それぞれに州都があります。", facts: () => [['states', String(M.STATES)]] },
  state: { text: "ひとつの州。州都にピンがあります。", facts: s => { const r = M.CAPITALS[M.capAt(c(s))]; return [['state', M.NAMES[r[0]]], ['capital', r[1]]]; } },
  city: { text: "その州の最大都市（人口による）。", facts: s => { const r = M.CAPITALS[M.capAt(c(s))]; return [["最大都市", r[4]]]; } },
};
