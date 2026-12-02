// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const k = n => n.toLocaleString('en-US');
const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const MAP = { target: NP(-97, 38), az: 0, el: 58, dist: 78 };

export const PAGES = [
  {
    kicker: "第7章", title: "西部への拡大と改革", sub: '1820–1860',
    body: `
      <p class="lede">1783年から1853年のあいだに、アメリカ合衆国は大西洋から太平洋まで広がりました。</p>
      <p>地図を見てください。新しい土地は、加わるときに赤く立ち上がり、そのあとほかの土地と同じ青になります。</p>
      <table class="data"><tr><th>年</th><th>土地</th><th>方法</th></tr>${M.ACQ.map(([, n, y, h]) => row(y, n, h)).join('')}</table>
      <p>この拡大には代償がありました。先住民の部族は土地から追い出され、メキシコとは戦争になりました。同じころ、アメリカ人は運河、工場、鉄道をつくり、改革者たちはアメリカの社会そのものを変えようと活動しました。</p>`,
    cam: MAP, lit: 'louisiana', look: {}, scene: 'grow',
    fig: "広がるアメリカ合衆国、1783–1853年",
  },
  {
    kicker: '7.1', title: "ジャクソンとインディアン強制移住", sub: "涙の道",
    body: `
      <p class="lede">1828年に当選したアンドリュー・ジャクソンは、西部出身の最初の大統領で、ふつうの白人の農民や労働者にとっては英雄でした。南東部のアメリカ先住民の部族にとっては、災いでした。</p>
      <p>チェロキー、クリーク、チョクトー、チカソー、セミノールの部族は、入植者や綿花の農園主がほしがる土地をもっていました。チェロキー族には文字、新聞、憲法があり、裁判所に訴えました。<b>ウースター対ジョージア州</b>（${M.REMOVAL.worcester}）で、最高裁判所は、ジョージアの法律はチェロキー・ネーションでは効力がないと判断しました。ジャクソンはその判決を実行しませんでした。</p>
      <p><b>インディアン移住法</b>（${M.REMOVAL.act}）は、大統領が西部の土地と部族の故郷を交換できるようにしました。${M.REMOVAL.trail}、兵士たちは約${k(M.REMOVAL.removed)}のチェロキーの人々を家から強制的に収容所へ、そして西の<b>インディアン準州</b>、今のオクラホマへ連行しました。歴史家は、約${k(M.REMOVAL.died)}の人々が病気、寒さ、飢えで亡くなったと推定しています。チェロキーの人々はこれを<b>涙の道</b>と呼びます。</p>`,
    cam: { target: NP(-89, 36), az: 0, el: 58, dist: 46 }, lit: 'trail', look: { trail: 1 }, scene: 'grow',
    fig: "涙の道、1838–1839年",
  },
  {
    kicker: '7.2', title: "明白な運命", sub: "テキサスとオレゴン",
    body: `
      <p class="lede">1845年、新聞編集者のジョン・オサリバンは、大陸じゅうに広がることはアメリカの「明白な運命」だと書きました。多くのアメリカ人がそう信じました。</p>
      <p><b>テキサス。</b>アメリカ人はメキシコ領のテキサスに入植し、多くが奴隷にされた人々を連れてきました。${M.WAR.alamo}、彼らは反乱を起こし、アラモの戦いで敗れたあと、サンジャシントで独立を勝ちとりました。テキサス共和国は1845年にアメリカ合衆国に加わりました。</p>
      <p><b>オレゴン。</b>何千もの家族が<b>オレゴン・トレイル</b>を歩きました。馬車でおよそ5か月かけて、北西部で農業をするためです。イギリスとアメリカはオレゴン地方を共有していましたが、1846年に北緯49度線で分けました。</p>
      <p>信じる人々にとって、明白な運命は民主主義を広げることでした。メキシコの人々と先住民の部族にとっては、土地を失うことでした。</p>`,
    cam: MAP, lit: 'texas', look: { tx: 1, or: 1 }, scene: 'grow',
    fig: "テキサス（1845年）とオレゴン（1846年）",
  },
  {
    kicker: '7.3', title: "メキシコとの戦争と金", sub: `${M.WAR.from}–${M.WAR.ca}`,
    body: `
      <p class="lede">メキシコはテキサスの独立を認めたことがなく、両国は国境について意見が合いませんでした。</p>
      <p>${M.WAR.from}、リオ・グランデ川沿いでの戦いのあと、アメリカは宣戦しました。アメリカ軍はカリフォルニアとニューメキシコを取り、メキシコシティを占領しました。若き日のエイブラハム・リンカンのように、この戦争は土地をうばうための口実だとして反対したアメリカ人もいました。</p>
      <p><b>グアダルーペ・イダルゴ条約</b>（${M.WAR.treaty}）で、メキシコは<b>メキシコ割譲地</b>をゆずりました。カリフォルニア、ネバダ、ユタと、ほかの4つの州の一部です。アメリカは$${M.WAR.paid}百万を支払いました。テキサスを数えると、メキシコは国土の約半分を失いました。1853年、アメリカはアリゾナ南部とニューメキシコの細長い土地を、<b>ガズデン購入</b>として$${M.WAR.gadsden}百万で買いました。</p>
      <p>条約の数日前の${M.WAR.gold}、カリフォルニアのサッターズ・ミルで金が見つかりました。1849年の<b>ゴールドラッシュ</b>では、世界じゅうから何万人もが集まりました。カリフォルニアは${M.WAR.ca}に州になり、国を引き裂くことになる問いを生みました。新しい土地は奴隷制を認めるのか、という問いです。</p>`,
    cam: MAP, lit: 'cession', look: { mc: 1 }, scene: 'grow',
    fig: "メキシコ割譲地とガズデン購入",
  },
  {
    kicker: '7.4', title: "運河、工場、鉄道", sub: "市場経済",
    body: `
      <p class="lede">ものを運ぶ新しい方法と、つくる新しい方法が、アメリカ人の暮らし方と働き方を変えました。</p>
      <p><b>エリー運河</b>は${M.ERIE.opened}に開通しました。ニューヨーク州を横切って、ハドソン川からエリー湖まで${M.ERIE.miles}マイルにわたり、${M.ERIE.locks}の閘門で約${M.ERIE.rise}フィート、1か所あたり約${M.perLock().toFixed(1)}フィートずつ上がっていきます。五大湖とニューヨーク市のあいだの輸送費は大きく下がり、ニューヨークは国で最大の港になりました。図は閘門のしくみを示します。船が入り、門が閉まり、閘門に水が満ち、船が次の高さまで上がります。</p>
      <p><b>工場。</b>マサチューセッツ州ローウェルの繊維工場は、農家の若い女性たち、「工場の少女たち」を雇って、紡績機や織機を動かしました。北部では、賃金をもらって働く人が増えました。</p>
      <p><b>鉄道</b>は急速に広がり、1860年までにアメリカには約${k(M.RAIL.miles1860)}マイルの線路があり、ほとんどが北部にありました。</p>
      <p><b>移民</b>が新しい仕事を埋めました。1840年代後半の飢饉からのがれたアイルランド人や、不況と失敗した革命からのがれたドイツ人が多くいました。</p>`,
    cam: { target: [ST.canal, 2.0, 0.5], az: 0, el: 16, dist: 50 }, lit: 'boat', look: {}, scene: 'canal',
    fig: "エリー運河の閘門",
  },
  {
    kicker: '7.5', title: "改革の時代", sub: "奴隷制廃止、女性の権利など",
    body: `
      <p class="lede">宗教的な復興運動である<b>第2次大覚醒</b>は、人は自分自身と社会をよりよくできると教えました。多くのアメリカ人が、まちがっていると見えることを正そうと動き出しました。</p>
      <table class="data"><tr><th>改革</th><th>指導者と目標</th></tr>${M.REFORMS.map(([a, b]) => row(a, b)).join('')}</table>
      <p><b>奴隷制廃止論者</b>は奴隷制を終わらせるよう求めました。${M.LIBERATOR}、ウィリアム・ロイド・ギャリソンは新聞<i>解放者</i>を始めました。奴隷の身分から逃れたフレデリック・ダグラスは、その最も力強い演説者になりました。ハリエット・タブマンは、地下鉄道で奴隷にされた人々を自由へ導きました。</p>
      <p>奴隷制廃止運動の中の女性たちは、自分たちにも権利がないことに気づきました。${M.SENECA.dates}、約300人がニューヨーク州の<b>セネカ・フォールズ</b>に集まりました。エリザベス・キャディ・スタントンは、独立宣言をお手本にした<b>所感の宣言</b>を書きました。</p>
      <blockquote>“${M.SENTIMENTS}.”</blockquote>
      <p>それは、選挙権をふくむ女性の権利を求めました。${M.SIGNERS}人が署名し、女性${M.SENECA.women}人と男性${M.SENECA.men}人で、その中にはフレデリック・ダグラスもいました。</p>`,
    cam: { target: [ST.seneca, 3.2, 0], az: 0, el: 8, dist: 44 }, lit: 'women', look: {}, scene: 'seneca',
    fig: "所感の宣言、1848年",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const acq = ([key, name, year, how]) => [key, { text: `${name} (${year}): ${how}.`, facts: () => [['added', `${year}`]] }];
export const PLATES = {
  land: { text: "紙のレリーフで見る北アメリカ。今の州境線で描かれている。", facts: s => [['year', `${Math.floor(M.growYear(s.c))}`]] },
  ...Object.fromEntries(M.ACQ.map(acq)),
  territory: { text: "インディアン準州、今のオクラホマ。強制移住させられた部族が送られた場所。", facts: () => [] },
  trail: { text: "涙の道：1838–1839年に西へ強制的に連行されたチェロキー族。", facts: s => [['removed', `about ${k(M.REMOVAL.removed)}`], ['died', `about ${k(M.REMOVAL.died)}`], ['now', M.stepOfTrail(s.c)]] },
  canal: { text: "エリー運河。ハドソン川からエリー湖まで。", facts: () => [['opened', M.ERIE.opened], ['length', `${M.ERIE.miles} miles`], ['locks', `${M.ERIE.locks}`], ['rise', `約${M.ERIE.rise}フィート`]] },
  locks: { text: "閘門：両端に門がある部屋。水を入れると船が上がり、水を抜くと船が下がる。", facts: () => [["閘門1か所あたりの上昇", `約${M.perLock().toFixed(1)}フィート`]] },
  boat: { text: "運河船。ラバや馬が曳舟道を歩いて引く。", facts: s => [['lock', `${M.STEPS_DRAWN}人中${Math.min(M.STEPS_DRAWN, Math.floor(M.boatAt(s.c)) + 1)}人を描いた`]] },
  sentiments: { text: "所感の宣言。おもにエリザベス・キャディ・スタントンが書いた。", facts: () => [['signed', M.SENECA.dates]] },
  women: { text: "所感の宣言に署名した女性たち。", facts: s => [["ここまでの署名", `${Math.min(M.signedN(s.c), M.SENECA.women)} of ${M.SENECA.women}`]] },
  men: { text: "署名した男性たち。別に並べてあり、その中にフレデリック・ダグラスもいる。", facts: s => [["ここまでの署名", `${Math.max(0, M.signedN(s.c) - M.SENECA.women)} of ${M.SENECA.men}`]] },
};
