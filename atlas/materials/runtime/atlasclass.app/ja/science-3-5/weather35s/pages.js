// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
const MONTH = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"];

export const PAGES = [
  {
    kicker: "第3章", title: "天気と気候", sub: "空を測り、その決まりを見つける",
    body: `
      <p class="lede"><b>天気</b>とは、ある場所、ある時の空気のようすです。暑い・寒い、しめっている・かわいている、おだやか・風がつよい、などがあります。</p>
      <p>科学者は、毎日天気を測り、決まりをさがします。その決まりから、ふだんどんな天気になるかを予測できます。</p>`,
    cam: { target: [ST.station, 3.4, 0], az: -12, el: 10, dist: 46 }, lit: 'thermo1', look: {}, scene: 'station',
    fig: "気象観測所",
  },
  {
    kicker: '3.1 · Grade 3', title: "天気を測る", sub: "空気を読みとる道具",
    body: `
      <p class="lede"><b>気象観測所</b>には、天気を測る道具があります。</p>
      <ul class="rules">
        <li><b>温度計：</b>気温、つまり空気のあたたかさを、度（°F）で測ります。</li>
        <li><b>雨量計：</b>雨や雪をためて、どれだけふったかをインチで測ります。</li>
        <li><b>風向計：</b>風がふいてくる方向をさします。</li>
        <li><b>風速計：</b>風が強いほど、カップが速く回ります。</li>
      </ul>
      <p>図では、1日が過ぎていきます（作った測定値です）。空気は${M.DAY.low} °Fから${M.DAY.high} °Fまであたたかくなります。午後に雲が通りすぎ、${M.DAY.rain}インチの雨がふります。風は${M.DAY.from}からふいています。</p>`,
    cam: { target: [ST.station, 3.4, 0], az: 16, el: 10, dist: 42 }, lit: 'gauge1', look: {}, scene: 'station',
    fig: "観測所の1日",
  },
  {
    kicker: '3.2 · Grade 3', title: "グラフにした天気のデータ", sub: "予測に役立つ決まり",
    body: `
      <p class="lede">天気は日ごとに変わります。でも、何年も記録すると、決まりが見えてきます。</p>
      <p>棒グラフは、シカゴで、ふつうの月に、どれだけ雨と雪（とかしたもの）がふるかを示します。${M.NORMAL_YEARS}年間の平均です。</p>
      ${rows(['', 'month', 'normal'], [['wettest', MONTH[M.WETTEST], `${f2(M.PRECIP[M.WETTEST])} in`], ['driest', MONTH[M.DRIEST], `${f2(M.PRECIP[M.DRIEST])} in`],
        ['warmest', MONTH[M.WARMEST], `${f1(M.TEMP[M.WARMEST])} °F`], ['coldest', MONTH[M.COLDEST], `${f1(M.TEMP[M.COLDEST])} °F`]])}
      <p>この決まりから予測できます。シカゴで${MONTH[M.WARMEST]}にピクニックを計画すれば、たいていあたたかいでしょう。1年間では、約${M.YEAR_PRECIP}インチです。</p>
      <p class="small">1991〜2020年の平年値。米国気象局シカゴ事務所による。</p>`,
    cam: { target: [ST.year, 3.6, 0], az: 0, el: 8, dist: 44 }, lit: 'month2', look: {}, scene: 'year',
    fig: "シカゴの月ごとの雨",
  },
  {
    kicker: "3.3 · 3年生", title: "世界の気候", sub: "その場所のふだんの天気",
    body: `
      <p class="lede"><b>気候</b>とは、何年にもわたる、その場所のふだんの天気です。天気は1日のもの、気候はその決まりです。</p>
      <p>赤道ちかくは、日光がまっすぐあたるので、あたたかくなります。極ちかくは、日光がななめにあたるので、寒くなります。</p>
      ${rows(['climate', 'where', "どんなようすか"], M.CLIMATES)}
      <p>生き物は、その気候にあっています。ホッキョクグマは、寒さにそなえて厚い毛をもっています。サボテンは、かわいたさばくで水をためます。</p>`,
    cam: { target: [ST.globe - 1, 0, 0], az: 10, el: 6, dist: 46 }, lit: 'tropics3', look: {}, scene: 'globe',
    fig: "地球の気候帯",
  },
  {
    kicker: "3.4 · 3年生", title: "天気から身を守る", sub: "被害をへらす設計",
    body: `
      <p class="lede">人は、あらしを止めることはできませんが、その被害をへらす方法を設計することはできます。</p>
      ${rows(['hazard', "役立つ設計"], M.HAZARDS)}
      <p>図では、大雨で川の水が増えます。<b>堤防</b>という土の長いかべが、水が町に入るのをふせぎます。雷は高い<b>避雷針</b>に落ち、電線が、家の中ではなく安全に地面へと流します。</p>
      <p>天気予報や警報も役立ちます。人々が、準備をしたり、安全な場所へ行ったりする時間をくれます。</p>`,
    cam: { target: [ST.hazard - 0.5, 3.6, 0], az: -14, el: 12, dist: 48 }, lit: 'levee4', look: {}, scene: 'hazard',
    fig: "堤防と避雷針",
  },
];

export const PLATES = {
  ground1: { text: "ひらけた場所。建物や木が、風や雨をさえぎらない。", facts: () => [] },
  thermo1: { text: "温度計。空気があたたまると、赤い液が上がる。", facts: s => [['now', `${Math.round(M.tempAt(s.c))} °F`], ['low', `${M.DAY.low} °F`], ['high', `${M.DAY.high} °F`]] },
  gauge1: { text: "雨量計。中の水が、どれだけ雨がふったかを示す。", facts: s => [["ここまでの雨", `${M.rainAt(s.c).toFixed(1)} in`]] },
  pole1: { text: "高いポール。風の道具を、ひらけた風の中にかかげる。", facts: () => [] },
  vane1: { text: "風向計。やじるしは、風がふいてくる方向をさす。", facts: () => [["風がふいてくる方向", `the ${M.DAY.from}`]] },
  cups1: { text: "風速計。風が強いほど、カップが速く回る。", facts: () => [] },
  cloud1: { text: "午後に通りすぎる雨雲。", facts: s => [['raining', M.raining(s.c) > 0.5 ? 'yes' : 'no']] },
  wind1: { text: `${M.DAY.from}からふく風。`, facts: () => [] },
  axis2: { text: "グラフ：下に月、横にインチ。", facts: () => [] },
  bars2: { text: "シカゴの月ごとの平年の雨と雪、1991〜2020年（米国気象局）。", facts: () => [["1年間", `${M.YEAR_PRECIP} in`], ['wettest', M.MONTHS[M.WETTEST]], ['driest', M.MONTHS[M.DRIEST]]] },
  month2: { text: "今かいている月。", facts: s => { const m = M.monthAt(s.c); return [['month', M.MONTHS[m]], ["雨と雪", `${f2(M.PRECIP[m])} in`], ['temperature', `${f1(M.TEMP[m])} °F`]]; } },
  tropics3: { text: "熱帯：赤道ちかく。1年中暑い。", facts: () => [["赤道から", `${M.TILT}°まで`]] },
  northT3: { text: "北の温帯：夏はあたたかく、冬は寒い。アメリカの大部分がここにある。", facts: () => [] },
  southT3: { text: "南の温帯。", facts: () => [] },
  northP3: { text: "北の寒帯：北極のまわり。1年中寒い。", facts: () => [] },
  southP3: { text: "南の寒帯：南極大陸。いちばん寒く、風が強く、かわいた大陸。", facts: () => [] },
  sun3: { text: "日光は、赤道ちかくではまっすぐあたり、極ちかくではななめにあたる。", facts: () => [] },
  land4: { text: "川のそばの低い土地。町が建っている。", facts: () => [] },
  river4: { text: "川。大雨のあとに水かさが増す。", facts: s => [['level', M.flood(s.c) > 0.5 ? 'flooding' : 'normal']] },
  levee4: { text: "堤防：洪水の水が町に入るのをふせぐ、土の長いかべ。", facts: () => [] },
  house4: { text: "家。堤防でぬれずにすみ、避雷針で安全。", facts: () => [] },
  rod4: { text: "避雷針。電線が地面にのびている。", facts: () => [] },
  bolt4: { text: "雷は高い避雷針に落ち、電線を通って地面に流れる。", facts: () => [] },
  storm4: { text: "大雨と雷をもたらす、あらしの雲。", facts: () => [] },
};
