// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const A = Object.fromEntries(M.AGES.map(a => [a.key, a]));
const EV = Object.fromEntries(M.EVENTS);

export const PAGES = [
  {
    kicker: "第4章", title: "地球の歴史", sub: "岩石の年代の読み方と、4.5十億年の変化",
    body: `
      <p class="lede">地球は約${M.EARTH_AGE}十億年前にできた。形成を見た者はいないのに、どうしてわかるのか。岩石は時を刻んでいる。中に閉じ込められた原子の一部が、砂時計の砂のように、一定の既知の速さで崩壊するのである。</p>
      <p>図はその時計を示している。トレイには放射性の「親」原子（赤）が100個ある。それぞれは無作為な瞬間に「娘」原子（青）へ崩壊するが、平均して1回の<b>半減期</b>のあいだに半分がなくなり、次の半減期で残りの半分がなくなる、というように進む。岩石の中の親と娘を数えれば、それがいつできたかを読み取れる。</p>
      <p>この章では、その時計で地球と太陽系の年代を測り、海洋底が若い一方で大陸の一部は非常に古いことを示し、地質時代の区分を整理し、生命と惑星が互いをどう変えてきたかをたどる。</p>`,
    cam: { target: [ST.decay - 0.6, -0.6, 0], az: 0, el: 22, dist: 36 }, lit: 'parent', look: {}, scene: 'decay',
    fig: "崩壊していく原子",
  },
  {
    kicker: '4.1', title: "放射年代測定", sub: "時計としての放射性崩壊",
    body: `
      <p class="lede">放射性の<b>親</b>同位体は、安定した<b>娘</b>同位体に崩壊する。1個の原子がいつ崩壊するかは誰にもわからないが、多数の原子は<b>半減期</b>で決まる一定の予測できる速さで崩壊する。半減期とは、親原子の半分が崩壊するまでの時間である。熱、圧力、化学反応では変わらない。</p>
      <table class="data">
        <tr><th>親</th><th>娘</th><th>半減期</th></tr>
        ${M.ISOTOPES.map(([p, d, t, u]) => `<tr><td>${p}</td><td>${d}</td><td>${t.toLocaleString('en-US')} ${u}</td></tr>`).join('')}
      </table>
      <p><i>n</i>回の半減期のあとに残る親の割合は${tex.inline(String.raw`(1/2)^n`)}で、半分、4分の1、8分の1となる。<b>図</b>では${M.DECAY.n}個の原子で${M.DECAY.halves}回の半減期を進める。各原子は無作為に崩壊するので、個数は滑らかな曲線のまわりでゆらぐ。</p>
      <p><b>時計の読み方。</b>鉱物が結晶になるとき、親原子は取り込まれるが、（適した鉱物では）娘原子は取り込まれない。それ以降、鉱物の中の娘原子はすべてかつて親だったものである。岩石に親1個あたり娘が3個あれば、もとの親の4分の1が残っていて、${tex.inline(String.raw`(1/2)^2`)}なので、${EX1n()}回の半減期が過ぎたことになる。一般には次のようになる。</p>
      <div class="eq">${tex(String.raw`t = T_{1/2} \times \log_2\!\left(1 + \frac{D}{P}\right)`)}</div>
      <p><b>例</b>（仮想）。あるジルコンに、ウラン238が7個に対して鉛206が1個ある。${tex.inline(String.raw`t = ${M.EX2.T} \times \log_2(8/7) \approx ${F(M.EX2_AGE, 2)}`)}十億年である。</p>
      <p>同位体ごとに適した年代の範囲がある。最も古い岩石にはウラン、火山の地層にはカリウム–アルゴン、かつて生きていたものには炭素14で、約50,000年前まで測れる。地質学者は、ある方法を別の方法や岩石の層の順序と照らし合わせて確かめる。</p>`,
    cam: { target: [ST.decay - 0.6, -0.6, 0], az: 0, el: 22, dist: 36 }, lit: 'halving', look: {}, scene: 'decay',
    fig: "半減期",
  },
  {
    kicker: '4.2', title: "地球の年齢", sub: "隕石、月、古い結晶から求める",
    body: `
      <p class="lede">地球の表面は絶えず作り直されているので、誕生のころの岩石は残っていない。地球の年齢は、同時にできた太陽系のほかの部分と、地球に残る最古のかけらから求める。</p>
      <p><b>図</b>は、各場所で年代が測られた最古のものを示している（単位は十億年）。</p>
      <table class="data">
        ${M.AGES.map(a => `<tr><td>${a.what}</td><td>${a.age}</td></tr>`).join('')}
      </table>
      <p><b>隕石</b>は太陽系の誕生時の残りのかけらで、溶けたり再利用されたりしていない。最古の粒は${A.cai.age}十億年前のもので、隕石と地球の岩石の鉛同位体から地球の年齢が${M.EARTH_AGE} ± ${M.EARTH_ERR}十億年と求まる。この数値を最初に得たのはクレア・パターソンで、1956年のことである。</p>
      <p><b>月と火星</b>にはプレートテクトニクスがなく、月には風化もないので、天体衝突がずっと多かった初期の太陽系の古い岩石とクレーターが表面に残っている。アポロの試料は${A.moon.age}十億年前まで遡る。</p>
      <p><b>地球</b>では最古の岩石であるアカスタ片麻岩が${A.acasta.age}十億年前のものだが、オーストラリアのより新しい岩石の中の小さなジルコン結晶は${A.zircon.age}十億年前のものである。その化学組成から、当時すでに液体の水があったことがうかがえる。</p>
      <p><b>地球にそんなに古いものが少ない理由。</b>プレートテクトニクスが海洋底をマントルへ沈め込み、風化と侵食が岩石を削って再びつくり直すので、地球の表面の大部分は惑星の年齢よりずっと若い。海洋底は約${M.OLDEST_FLOOR}百万年より古くなることはない（4.3ページ）。</p>`,
    cam: { target: [ST.age, 0.4, 0], az: 0, el: 6, dist: 34 }, lit: 'earth', look: {}, scene: 'age',
    fig: "年代が測られた最古のもの",
  },
  {
    kicker: '4.3', title: "若い海洋底と古い大陸", sub: "プレートテクトニクスの証拠としての岩石の年代",
    body: `
      <p class="lede">世界中で岩石の年代を測ると、あるパターンが見えてくる。海洋底は中央海嶺で最も若く、両側で同じように、大陸に向かって着実に古くなる。どこでも約${M.OLDEST_FLOOR}百万年より古いものはない。一方、大陸には4十億年前に及ぶ古い岩石がある。</p>
      <p><b>図について。</b>新しい地殻は海嶺（赤）でつくられ、2本のベルトコンベヤーのように両側へ運ばれていく。掘削コアの年代は海嶺からの距離とともに増える。両側それぞれで年に${M.FLOOR.halfRate} cmの拡大速度（仮想）なら、</p>
      <div class="eq">${tex(String.raw`t = \frac{d}{v} = \frac{${k(M.EDGE_KM)}\ \text{km} \times 10^5\ \text{cm/km}}{${M.FLOOR.halfRate}\ \text{cm/yr}} \approx ${F(M.EDGE_AGE)}\ \text{million years}`)}</div>
      <p>となる。海嶺から${k(M.EDGE_KM)} kmにある地殻の場合である。距離とともに一様に増える年代は、海底が一定の速さで広がってきたことを意味する。</p>
      <p><b>なぜ違うのか。</b>海洋地殻は密度の大きい玄武岩である。ほかのプレートと出会うところでは、沈み込み帯でマントルの中へ沈むので、古い海洋底は常に失われている。大陸地殻はより厚くて軽く、浮力が大きくて沈まないので残り、非常に古い地殻のかけら（クラトン）が大陸の中心部にある。</p>
      <p>海嶺の両側にある鏡像のような磁気の縞や、海嶺から離れるほど厚くなる堆積物とともに、これらの年代は1960年代のプレートテクトニクスの決定的な証拠となった（第5章）。</p>`,
    cam: { target: [ST.seafloor + 0.8, 0, 0], az: 14, el: 16, dist: 33 }, lit: 'drill', look: {}, scene: 'seafloor',
    fig: "海嶺から離れるほど古くなる海洋底",
  },
  {
    kicker: '4.4', title: "地質学的な長い時間", sub: "24時間の時計で見る地質年代",
    body: `
      <p class="lede">地質学者は地球の歴史を<b>累代</b>に分け、さらに代、紀、世に分ける。区分は主に岩石とその中の化石の変化で決められ、放射年代測定で年代が与えられる。</p>
      <table class="data">
        <tr><th>累代</th><th>何十億年前</th></tr>
        ${M.EONS.map(e => `<tr><td>${e.name}</td><td>${e.from}–${e.to}</td></tr>`).join('')}
      </table>
      <p><b>図</b>は${M.EARTH_AGE}十億年のすべてを1日に押し込むので、1時間が約${k(M.MYR_PER_HOUR)}百万年にあたる。</p>
      <table class="data">
        <tr><th>出来事</th><th>時計での時刻</th></tr>
        ${M.EVENTS.slice(1).map(([n, ga]) => `<tr><td>${n}</td><td>${M.hm(M.clockH(ga))}</td></tr>`).join('')}
      </table>
      <p>1日のほとんどのあいだ、生命は単細胞だった。動物が現れるのは午後9時ごろ、恐竜が絶滅するのは真夜中の約${Math.round(60 * (24 - M.clockH(EV['dinosaurs die out'])))}分前、私たちヒトが登場するのは最後の${F(M.HUMAN_S)}秒である。</p>
      <p>顕生代（「目に見える生命」）は大量絶滅で区切られる。海の種の大半が絶滅した${EV['end-Permian extinction'] * 1000}百万年前のペルム紀末や、恐竜を終わらせた${EV['dinosaurs die out'] * 1000}百万年前の小惑星衝突などである。</p>`,
    cam: { target: [ST.clock, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'hand', look: {}, scene: 'clock',
    fig: "1日で見る地球の歴史",
  },
  {
    kicker: '4.5', title: "生命と地球は一緒に変わる", sub: "生物が大気、海洋、陸をどう作り変えたか",
    body: `
      <p class="lede">生命は地球に適応しただけでなく、地球を変え、その変化が次に起こることを方向づけた。地質学者はこれを、地球のシステムと生命の<b>共進化</b>と呼ぶ。</p>
      <p><b>酸素。</b>初期の地球の大気には、遊離した酸素がほとんどなかった。光合成をする単細胞生物のシアノバクテリアは、少なくとも${M.GOE[0]}十億年前には酸素を出していて、その層状のマットは<b>ストロマトライト</b>という化石を残した。約${M.STROMATOLITE}十億年前のものもある。酸素は最初、水に溶けた鉄を酸化させるのに使われ、その鉄は<b>縞状鉄鉱層</b>として沈殿した。約${M.GOE[0]}から${M.GOE[1]}十億年前のあいだに、大気中に酸素がたまりはじめた。これが<b>大酸化イベント</b>である。<b>図</b>はその上昇をたどっている（模式的で、正確な濃度には議論がある）。現在の空気は酸素が${M.O2_NOW}%である。</p>
      <p><b>その後。</b>酸素により、大気の高いところでオゾンができ、地表を紫外線から守った。また、エネルギーを多く必要とする動物の細胞が可能になり、動物は約${EV['Cambrian explosion'] * 1000}百万年前のカンブリア爆発で急速に多様化した。</p>
      <p><b>陸上の植物</b>は、約${EV['plants on land'] * 1000}百万年前から、陸地そのものを変えた。根が岩石を砕いて<b>土壌</b>にし、侵食を遅らせ、川の流れ方を変えた。森林の広がりは大気から二酸化炭素を取り除き、気候を冷やした。埋もれた遺骸は石炭になった。</p>
      <p>このフィードバックは今も双方向にはたらく。サンゴがつくる石灰岩のサンゴ礁、土壌に蓄えられた炭素、私たちが吸う酸素はすべて生命がつくったものであり、気候や海洋化学の変化がどの生物が栄えるかを決める。</p>`,
    cam: { target: [ST.oxygen, -0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'o2', look: {}, scene: 'oxygen',
    fig: "時代をとおした大気中の酸素",
  },
];
function EX1n() { return Math.round(Math.log2(1 + M.EX1.dp)); }

export const PLATES = {
  // 4.1
  tray: { text: "放射性同位体の原子百個。図は4回の半減期を進んでから、最初に戻る。", facts: s => { const n = M.halvesAt(s.c); return [['half-lives', F(n, 2)], ["残っている親", `${M.parentsAt(n)}`]]; } },
  parent: { text: "親原子：崩壊する不安定な原子核。どの瞬間にも崩壊する確率は同じである。", facts: s => [['left', `${M.parentsAt(M.halvesAt(s.c))} of ${M.DECAY.n}`]] },
  daughter: { text: "娘原子：安定した生成物。閉じた岩石の中では、親が減るにつれて増えていく。", facts: s => [['made', `${M.DECAY.n - M.parentsAt(M.halvesAt(s.c))}`]] },
  halving: { text: "残る親の割合は、半減期ごとに半分になる：(1/2)ⁿ。", facts: () => [['1', '50%'], ['2', '25%'], ['3', '12.5%'], ['4', '6.25%']].map(([n, p]) => [`after ${n}`, p]) },
  // 4.2
  ...Object.fromEntries(M.AGES.map(a => [a.key, { text: `${a.what[0].toUpperCase() + a.what.slice(1)}.`, facts: () => [['age', `${a.age}十億年`], ['from', a.where]] }])),
  // 4.3
  crust: { text: "両側へ海嶺から運ばれていく海洋地殻。縞は等しい年代の刻みである。", facts: () => [['spreading', `片側あたり${M.FLOOR.halfRate} cm/年`]] },
  ridge: { text: "新しい地殻ができる中央海嶺：最も若い海洋底。", facts: () => [['age', '0']] },
  sea: { text: "上にある海。古い地殻は冷えて縮んでいるので、その上の海は深い。", facts: () => [] },
  cont: { text: "大陸地殻：厚くて軽い花こう岩で、高く浮かび、沈み込みに抵抗する。", facts: () => [["最古の岩石", `${A.acasta.age}十億年`]] },
  drill: { text: "海底から採った掘削コア。底の玄武岩が地殻の年代を示す。", facts: s => { const km = M.probeKm(s.c); return [["海嶺から", `${k(km)} km`], ['age', `${F(M.ageAt(km))} 百万年`]]; } },
  // 4.4
  ...Object.fromEntries(M.EONS.map(e => [e.key, { text: `${e.name}累代。`, facts: () => [['from', `${e.from}十億年前`], ['to', `${e.to || 'today'}${e.to ? "十億年前" : ''}`], ["時計で", `${M.hm(M.clockH(e.from))} to ${M.hm(M.clockH(e.to))}`]] }])),
  events: { text: "地球の歴史の節目を、年代に従って並べたもの。", facts: () => M.EVENTS.slice(1).map(([n, ga]) => [n, M.hm(M.clockH(ga))]) },
  hand: { text: "針は、真夜中の地球の形成から、次の真夜中の現在まで進む。", facts: s => { const h = M.clockNow(s.c); return [['time', M.hm(h)], ["何十億年前", F(M.EARTH_AGE * (1 - h / 24), 2)]]; } },
  // 4.5
  o2: { text: "大気中の酸素を、現在の20.95%に対する割合で表したもの。模式図で、発表されている復元には食い違いがあり、特に2から0.6十億年前のあいだで大きい。", facts: s => { const g = M.oxyGa(s.c); return [["何十億年前", F(g, 2)], ['oxygen', `現在の${Math.round(100 * M.o2At(g))}%`]]; } },
  goe: { text: "大酸化イベント：シアノバクテリアがつくる酸素が、ついに、岩石や溶けた鉄が吸収できる量を上回った。", facts: () => [['when', `${M.GOE[0]}–${M.GOE[1]}十億年前`]] },
  life: { text: "惑星を変えた生命の歴史の節目。", facts: () => [['stromatolites', `${M.STROMATOLITE}十億年前`], ['plants on land', `${EV['plants on land'] * 1000}百万年前`]] },
};
