// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const S = Object.fromEntries(M.STORES.map(s => [s.key, s]));

export const PAGES = [
  {
    kicker: "第7章", title: "気候と炭素循環", sub: "地球の気温を決めるもの、そしてそれを変えるもの",
    body: `
      <p class="lede">地球の気候は、太陽光として届くエネルギーと熱として出ていくエネルギーの均衡で決まる。地球の軌道の形から大気中の気体まで、この均衡をずらすものはすべて気候を変える。</p>
      <p>この図は均衡を示している。太陽光が入り、約${pc(M.ALBEDO)}がそのまま反射され、残りが地面を温め、地面は赤外線として熱を放射する。大気中の気体はその赤外線の多くを吸収して一部を下向きに送り返すため、地表はそうでない場合よりずっと暖かく保たれる。</p>
      <p>この章では、エネルギー収支を計算し、炭素が大気・海洋・植物・岩石をめぐる流れを追い、過去に気候を変えたものを調べ、1959年からの二酸化炭素の記録を読み、最後に科学者が2100年までの気候をどう予測するかを見る。</p>`,
    cam: { target: [ST.budget - 1.6, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'infrared', look: {}, scene: 'budget',
    fig: "地球のエネルギー収支",
  },
  {
    kicker: '7.1', title: "地球のエネルギー収支", sub: "入ってくる太陽光、出ていく熱、そして温室効果",
    body: `
      <p class="lede">地球の距離では、太陽に向いた面に毎平方メートルあたり${k(M.SOLAR)} W/m²の太陽光が届く。地球は面積πR²の円盤でそれを受け止めるが、面積4πR²の自転する球全体に広げるので、表面全体の平均は4分の1になる。</p>
      <div class="eq">${tex(String.raw`\frac{${k(M.SOLAR)}\ \text{W/m}^2}{4} \approx ${k(M.INCOMING)}\ \text{W/m}^2`)}</div>
      <p><b>反射。</b>雲、氷、雪、明るい地面が約${pc(M.ALBEDO)}を反射する（地球の<b>アルベド</b>）。残りが吸収される。</p>
      <div class="eq">${tex(String.raw`${k(M.INCOMING)} \times (1 - ${M.ALBEDO}) \approx ${k(M.ABSORBED)}\ \text{W/m}^2`)}</div>
      <p><b>放射。</b>温かい物体はσT⁴のエネルギーを放射する（ステファン・ボルツマンの法則）。地球に大気がなければ、吸収した分をちょうど放射する温度まで温まる。</p>
      <div class="eq">${tex(String.raw`T = \left(\frac{${k(M.ABSORBED)}}{${M.SIGMA.toExponential(2).replace('e-8', '')} \times 10^{-8}}\right)^{1/4} \approx ${k(M.T_BARE)}\ \text{K} \;(${k(M.toC(M.T_BARE))}\ ^\circ\text{C})`)}</div>
      <p><b>温室効果。</b>地球の平均地表温度は約${M.T_REAL} K（${k(M.toC(M.T_REAL))} °C）で、約${k(M.GREENHOUSE)} °C高い。太陽光は大気を通り抜けるが、地面が出す赤外線は<b>温室効果ガス</b>（水蒸気、二酸化炭素、メタン、一酸化二窒素）に吸収され、その一部が下向きに再放射される（青い矢印）。宇宙へ逃げる熱が吸収した太陽光とふたたびつり合うまで、地表は温まる。</p>
      <p><b>均衡のずれ。</b>温室効果ガスが増えると熱がわずかに多く閉じ込められ、地球は今、放射するよりわずかに多く吸収していて、平均で約1 W/m²になる。その余分なエネルギーの約90%は海洋に入る。</p>`,
    cam: { target: [ST.budget - 1.6, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'backrad', look: {}, scene: 'budget',
    fig: "地球のエネルギー収支",
  },
  {
    kicker: '7.2', title: "炭素循環", sub: "炭素がどこにたくわえられ、どう動くか",
    body: `
      <p class="lede">炭素は<b>大気圏</b>、<b>生物圏</b>、<b>水圏</b>、<b>地圏</b>の間を移動する。この図では、各貯蔵庫を、中の炭素量に体積が比例する立方体で描いている（炭素の十億トン単位、GtC。IPCC AR6、概数）。</p>
      <table class="data">
        <tr><th>貯蔵庫</th><th>GtC</th></tr>
        ${M.STORES.map(s => `<tr><td>${s.name}</td><td>${s.gtc.toLocaleString('en-US')}</td></tr>`).join('')}
      </table>
      <p><b>自然の流れは大きいが、つり合っている。</b>植物は光合成で毎年約${M.NATURAL.photosynthesis} GtCを取り込み、呼吸と分解がほぼ同じ量を返す。海洋は毎年およそ${M.NATURAL.oceanSwap} GtCを吸収し、放出する。数百万年にわたって、岩石の風化と炭酸塩の殻の埋没が炭素を地圏へ移し、火山がそれを返す。</p>
      <p><b>人間は一方通行の流れを加える。</b>2023年、化石燃料の燃焼で${M.HUMAN.fossil} GtC（CO₂にして約${k(M.HUMAN.fossil * M.CO2_GTC)}十億トン）が放出され、土地の開墾でさらに${M.HUMAN.landUse} GtCが放出された（Global Carbon Budget 2024）。この${F(M.EMITTED)} GtCはどこへ行ったのか。</p>
      <table class="data">
        <tr><th>吸収先</th><th>GtC</th><th>割合</th></tr>
        <tr><td>大気にとどまった</td><td>${M.SINKS.air}</td><td>${pc(M.SINKS.air / M.EMITTED)}</td></tr>
        <tr><td>海洋へ</td><td>${M.SINKS.ocean}</td><td>${pc(M.SINKS.ocean / M.EMITTED)}</td></tr>
        <tr><td>陸上植物と土壌へ</td><td>${M.SINKS.land}</td><td>${pc(M.SINKS.land / M.EMITTED)}</td></tr>
      </table>
      <p>大気中のCO₂ 1 ppmは約${M.PPM_GTC} GtCに相当するので、とどまった${M.SINKS.air} GtCによる上昇は次のようになる。</p>
      <div class="eq">${tex(String.raw`\frac{${M.SINKS.air}\ \text{GtC}}{${M.PPM_GTC}\ \text{GtC/ppm}} \approx ${F(M.PPM_RISE)}\ \text{ppm}`)}</div>
      <p>海洋が取り込む炭素は炭酸になる。表層海水は産業革命前より約0.1 pH単位だけ酸性に傾き、サンゴや貝が殻をつくりにくくなっている。</p>`,
    cam: { target: [ST.carbon - 0.6, 0.2, 0], az: 0, el: 8, dist: 43 }, lit: 'human', look: {}, scene: 'carbon',
    fig: "縮尺どおりの炭素貯蔵庫",
  },
  {
    kicker: '7.3', title: "気候が変わる理由", sub: "軌道、太陽、火山、温室効果ガス",
    body: `
      <p class="lede">地球が吸収する太陽光の量や、逃げる熱の量を変えるものは、すべて気候を変える。その原因は、働く時間の長さがまったく違う。</p>
      <p><b>地球の軌道</b>（数万〜数十万年）。<b>ミランコビッチ・サイクル</b>と呼ばれる3つのゆっくりした周期が、太陽光が季節や緯度にどう配分されるかを変える（図は誇張して描いている）。</p>
      <table class="data">
        <tr><th>周期</th><th>変わるもの</th><th>範囲</th><th>おおよその間隔</th></tr>
        ${M.MILANK.map(m => `<tr><td>${m.name}</td><td>${m.what}</td><td>${m.range}</td><td>${m.period.toLocaleString('en-US')}年</td></tr>`).join('')}
      </table>
      <p>これらは氷期のペースを決めた。最終氷期最盛期の約${k(M.LGM.kyr * 1000)}年前、地球は平均で約${M.LGM.colder} °C寒く、海面は約${M.LGM.sea} m低かった。南極の氷にとじ込められた空気を調べると、${k(M.ICE_CORE.kyr * 1000)}年のあいだにCO₂が氷期の約${M.ICE_CORE.lo} ppmと温暖期の${M.ICE_CORE.hi} ppmの間で変動したことがわかる。軌道が変化のきっかけをつくり、CO₂がそれを増幅した。これがフィードバックである。</p>
      <p><b>太陽</b>（数年〜数十億年）。太陽の出力は11年の黒点周期で約0.1%変動する。数十億年のあいだには約30%明るくなった。</p>
      <p><b>火山</b>（1〜2年）。大規模な噴火は成層圏に硫黄の液滴を送り込み、太陽光を反射する。1991年のピナツボ山の噴火の後、地球は1年ほどのあいだ約0.5 °C冷えた。</p>
      <p><b>プレートと生命</b>（数百万年以上）。大陸の移動は海流や氷が発達できる場所を変える。造山運動は風化を速め、CO₂を減らす。</p>
      <p><b>温室効果ガス</b>（数十年〜数千年）。1800年代以降、人間活動によるCO₂などの気体の増加が、変化の主な原因になっている。</p>`,
    cam: { target: [ST.milank - 0.4, 0.4, 0], az: 0, el: 28, dist: 36 }, lit: 'tilt', look: {}, scene: 'milank',
    fig: "ゆっくり変わる地球の軌道と地軸",
  },
  {
    kicker: '7.4', title: "二酸化炭素の記録", sub: "キーリング曲線、1959年から現在まで",
    body: `
      <p class="lede">1958年、チャールズ・デビッド・キーリングは、都市や森林から遠いハワイの火山マウナロア山で二酸化炭素の測定を始めた。測定は今も続いている（NOAA）。図はそのデータを描いている。</p>
      <table class="data">
        <tr><th>年</th><th>CO₂（ppm、年平均）</th></tr>
        ${M.MLO.map(([y, p]) => `<tr><td>${y}</td><td>${p}</td></tr>`).join('')}
      </table>
      <p><b>上昇していて、しかも加速している。</b>CO₂は${M.MLO[0][0]}年から${M.MLO[2][0]}年までに${F(M.RISE)} ppm上昇した。</p>
      <div class="eq">${tex(String.raw`\frac{${M.MLO[1][1]} - ${M.MLO[0][1]}}{${M.MLO[1][0] - M.MLO[0][0]}\ \text{yr}} \approx ${F(M.RATE_EARLY)}\ \tfrac{\text{ppm}}{\text{yr}}, \quad \frac{${M.MLO[2][1]} - ${M.MLO[1][1]}}{${M.MLO[2][0] - M.MLO[1][0]}\ \text{yr}} \approx ${F(M.RATE_LATE)}\ \tfrac{\text{ppm}}{\text{yr}}`)}</div>
      <p>産業革命前は約${M.PRE} ppmだった（氷床コアから）。したがって今の大気は約${pc(M.MLO[2][1] / M.PRE - 1)}多くのCO₂を含み、これは${k(M.ICE_CORE.kyr * 1000)}年にわたる氷床コアの記録のどの時点よりも多い。</p>
      <p><b>毎年のぎざぎざ。</b>毎年春から夏にかけて北半球の森林が成長してCO₂を減らし、秋から冬にかけては分解がCO₂を放出する。濃度は5月ごろに最大、9月ごろに最小となり、約${2 * M.SEASON} ppm上下する。惑星の呼吸である。</p>
      <p><b>化石燃料由来だとわかる理由。</b>化石の炭素は数百万年前のものなので、放射性の炭素14をすべて失っており、また植物がそれをつくったときに軽い炭素12を選んで取り込んだ。CO₂が増えるにつれて、大気中の炭素14と炭素13の割合はどちらも下がっており、化石炭素の燃焼から予想されるとおりである。燃焼が酸素を使うため、大気中の酸素もわずかに減っている。</p>`,
    cam: { target: [ST.keeling, 0, 0], az: 0, el: 4, dist: 33 }, lit: 'keel', look: {}, scene: 'keeling',
    fig: "キーリング曲線",
  },
  {
    kicker: '7.5', title: "気候を予測する", sub: "モデル、シナリオ、そこから得られる予測",
    body: `
      <p class="lede"><b>気候モデル</b>は、大気、海洋、氷、陸を3次元の格子に分け、エネルギー、運動、水、炭素といった物理法則を時間とともに進めていく。科学者はモデルを過去にあてはめて動かし、測定された値と比べて検証する。</p>
      <p><b>起きたこと。</b>${M.OBS.span}年、地球の地表は1850–1900年より約${M.OBS.warm} °C暖かく、海面は1901年から2018年までに約${M.OBS.sea} m上昇した。海水が膨張し、氷河や氷床が融けたためである（IPCC AR6）。</p>
      <p><b>これから起こりうること。</b>将来は、あとどれだけCO₂が排出されるかに最も左右されるので、モデルは<b>シナリオ</b>ごとに動かされる。2081–2100年までの温暖化の最良推定値は次のとおり（図。曲線は模式的）。</p>
      <table class="data">
        <tr><th>シナリオ</th><th>排出量</th><th>温暖化（°C）</th></tr>
        ${M.SSP.map(s => `<tr><td>${s.name}</td><td>${s.what}</td><td>${s.warm}</td></tr>`).join('')}
      </table>
      <p>どの推定値にも幅がある。主な理由は、雲やその他のフィードバックがどれだけ強く応答するかが不確かなためである。どのシナリオでも、深海がゆっくり温まり氷床が応答するので、海面は何世紀も上昇しつづける。</p>
      <p><b>予測の活用。</b>予測は地域の計画に役立つ。より高い防潮堤、暑い夏に適した作物、長引く干ばつに備えた貯水などである。2015年のパリ協定は、気温上昇を2 °Cより十分低く抑え、1.5 °Cを目指す目標を定めた（破線）。</p>`,
    cam: { target: [ST.forecast, -0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'ssp585', look: {}, scene: 'forecast',
    fig: "3つの未来での2100年までの温暖化",
  },
];

const B = () => [["入射、平均", `${k(M.INCOMING)} W/m²`], ['absorbed', `${k(M.ABSORBED)} W/m²`]];
export const PLATES = {
  // 7.1
  earth: { text: "地球は太陽光を吸収し、同じエネルギーを赤外線として放射する。", facts: () => [...B(), ['surface', `${M.T_REAL} K（${k(M.toC(M.T_REAL))} °C）`]] },
  atmos: { text: "大気：太陽光はほぼ通すが、大気中の温室効果ガスが赤外線を吸収する。", facts: () => [["それがもたらす温暖化", `約${k(M.GREENHOUSE)} °C`]] },
  disc: { text: "太陽光は地球の断面である面積πR²の円盤に当たるが、球全体の面積4πR²に広がる。", facts: () => [['sunlight', `${k(M.SOLAR)} W/m²`], ['average', `${k(M.INCOMING)} W/m²`]] },
  sunlight: { text: "地球に届く太陽光。", facts: () => [["地球での値", `${k(M.SOLAR)} W/m²`]] },
  reflected: { text: "太陽光のうち、そのまま宇宙へ反射される割合。地球のアルベド。", facts: () => [['albedo', pc(M.ALBEDO)], ['reflected', `${k(M.INCOMING - M.ABSORBED)} W/m²`]] },
  infrared: { text: "温かい地表が放射する赤外線。つり合っているとき、地球が吸収するのと同じ量のエネルギーを運び去る。", facts: () => [["大気がない場合", `${k(M.T_BARE)} K`]] },
  backrad: { text: "温室効果ガスに吸収され、下向きに再放射される赤外線。地表を暖かく保つ。", facts: () => [["温室効果による温暖化", `約${k(M.GREENHOUSE)} °C`]] },
  // 7.2
  ...Object.fromEntries(M.STORES.map(s => [s.key, { text: `${s.name}：炭素の貯蔵庫。`, facts: () => [['carbon', `${s.gtc.toLocaleString('en-US')} GtC`]] }])),
  natural: { text: "自然の交換：光合成と呼吸、そして海洋によるCO₂の吸収と放出。どれもほぼつり合っている。", facts: () => [['photosynthesis', `約${M.NATURAL.photosynthesis} GtC/年`], ["海洋 ⇄ 大気", `約${M.NATURAL.oceanSwap} GtC/年`]] },
  human: { text: "化石燃料と土地の開墾による炭素。約半分が大気にとどまり、残りを海洋と陸が吸収する。", facts: () => [["放出量（2023年）", `${F(M.EMITTED)} GtC`], ["大気にとどまった量", pc(M.AIRBORNE)], ["CO₂の増加", `${F(M.PPM_RISE)} ppm`]] },
  // 7.3
  sun3: { text: "地球の楕円軌道の1つの焦点にある太陽。", facts: () => [] },
  ecc: { text: "離心率：軌道がどれだけつぶれているか。実際よりずっとつぶれた形で描いている。", facts: () => [['range', M.MILANK[0].range], ['cycle', `約${M.MILANK[0].period.toLocaleString('en-US')}年`]] },
  earth3: { text: "地球。季節は太陽からの距離ではなく、地軸の傾きで生じる。", facts: () => [] },
  tilt: { text: "地軸傾斜角：地球の自転軸の傾き。傾きが大きいほど夏は暑く、冬は寒くなる。実際の変化の5倍の傾きで描いている。", facts: s => [["現在の傾き（図）", `${M.tiltAt(s.c).toFixed(1)}°`], ['today', `${M.TILT.now}°`]] },
  prec: { text: "歳差：地軸がゆっくり円を描いて振れ、地球が太陽に最も近づくときの季節が変わっていく。", facts: () => [['cycle', `約${M.MILANK[2].period.toLocaleString('en-US')}年`]] },
  // 7.4
  trend: { text: "マウナロアの年平均（NOAA）。年平均のうち3つを通る滑らかな曲線で示している。", facts: () => M.MLO.map(([y, p]) => [`${y}`, `${p} ppm`]) },
  keel: { text: "季節ごとのCO₂：冬に上がり、夏に下がり、年々上昇していく（季節の振れ幅は模式的）。", facts: s => { const t = M.keelT(s.c); return [['year', `${Math.floor(t)}`], ['CO₂', `${M.co2(t).toFixed(0)} ppm`]]; } },
  // 7.5
  observed: { text: "1850–1900年以降に観測された温暖化（平滑化、形は模式的）。", facts: () => [[M.OBS.span, `${M.OBS.warm} °C`]] },
  ...Object.fromEntries(M.SSP.map(s => [s.key, { text: `${s.name}: ${s.what}.`, facts: () => [["2081–2100年までの温暖化", `${s.warm} °C`]] }])),
  paris: { text: "パリ協定の目標：2 °Cより十分低く、1.5 °Cを目指す。", facts: () => [] },
};
