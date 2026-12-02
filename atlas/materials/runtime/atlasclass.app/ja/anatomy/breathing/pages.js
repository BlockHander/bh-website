// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const aw = k => M.AIRWAY.find(a => a.key === k);
const awNow = s => M.AIRWAY[M.cycle(s, 'airway', M.AIRWAY.length).k];
const sat = p => Math.round(M.satAt(p));
const ex = { p1: M.ATM, v1: M.BOY.v0, v2: M.BOY.v0 + M.BOY.dv };

export const PAGES = [
  {
    kicker: "第7章", title: "呼吸とガス交換", sub: "気道、呼吸のしくみ、肺気量、ガス交換と運搬、呼吸の調節",
    body: `
      <p class="lede">どの細胞も、O₂ を絶えず受け取り、CO₂ を捨てなければなりません。呼吸器系は空気を血液のそばまで運び、循環器系がガスを細胞へ、また細胞から運びます。</p>
      <p>空気は1本の通り道をたどります。図では、上から順に光ります。</p>
      ${tbl(['part', 'does', 'zone'], M.AIRWAY.map(a => [a.name, a.does, a.zone]))}
      <p><b>導管部</b>は、鼻から最も細い細気管支までで、空気を運び、きれいにし、温め、湿らせるだけです。内側の壁がほこりを粘液でとらえ、線毛がその粘液をのどへ掃き上げて飲み込ませます（<b>粘液線毛エスカレーター</b>）。喫煙はこれを麻痺させます。ガス交換が行われるのは<b>呼吸部</b>だけです。最も細い細気管支、肺胞管、そして肺胞からなります。</p>`,
    cam: { target: [ST.airway, 6.4, 0], az: -10, el: 6, dist: 30 }, lit: 'trachea', look: {}, scene: 'airway',
    fig: "鼻から肺胞まで",
  },
  {
    kicker: '7.1', title: "肺胞", sub: "空気と血液が出会う場所",
    body: `
      <p class="lede">肺には何億個もの肺胞があり、それぞれが毛細血管に包まれています。全体で、ガス交換のための広くて薄い面をつくります。</p>
      ${tbl(['cell', 'where', 'does'], M.ALV_CELLS)}
      <p><b>呼吸膜</b>は、肺胞の壁と毛細血管の壁を合わせたものです。きわめて薄いので、ガスは単純な<b>拡散</b>で、ほんの一瞬のうちに通りぬけます。図では、O₂ が血液中へ、CO₂ が外へ動きます。</p>
      <p>肺胞の内側をぬらす水には表面張力があり、肺胞をつぶそうとします。<b>サーファクタント</b>はそれを下げます。とても早く生まれた赤ちゃんは、まだ十分につくれないことがあり、息をするたびに肺胞がつぶれます（呼吸窮迫症候群）。膜を厚くするもの（肺炎のときの液体）や、肺胞をこわすもの（肺気腫）は、ガス交換を遅くします。</p>`,
    cam: { target: [ST.alveolus, 5.6, 0], az: -8, el: 8, dist: 30 }, lit: 'capA', look: {}, scene: 'alveolus',
    fig: "空気と血液が出会う",
  },
  {
    kicker: '7.2', title: "息をするしくみ", sub: "ボイルの法則、横隔膜、圧力の差",
    body: `
      <p class="lede">空気は、圧力の高い方から低い方へ流れます。呼吸は、胸の容積を変えて、肺の中の圧力を変えることで成り立ちます。</p>
      <p><b>ボイルの法則：</b>温度が一定で、気体の量が決まっているとき、圧力と体積は反比例します。</p>
      <p class="eq">P₁V₁ = P₂V₂</p>
      <p>${ex.p1} mm Hg の空気 ${ex.v1} L を ${ex.v2} L まで広げたとすると、圧力は ${ex.p1} × ${ex.v1}/${ex.v2} ≈ ${Math.round(M.BOYLE(ex.p1, ex.v1, ex.v2))} mm Hg まで下がります。肺がそこまで行くことはありません。圧力が外の空気よりほんの少し下がっただけで、空気が流れ込むからです。図では、空気が流れ込んでいるあいだ、圧力は ${M.ATM} より1～2ミリ低いだけです。</p>
      <ul>
        <li><b>吸息</b>（能動的）：<b>横隔膜</b>が収縮して平らになり、外肋間筋が肋骨を持ち上げます。胸が大きくなります。肺は、胸膜のあいだの液体で胸壁にくっついているので、いっしょに広がります。内側の圧力が大気圧より下がり、空気が流れ込みます。</li>
        <li><b>呼息</b>（安静時、受動的）：筋肉がゆるみ、弾力のある肺がちぢみ、容積が減り、圧力が大気圧より上がって、空気が出ていきます。強制的な呼息では、腹筋と内肋間筋を使います。</li>
      </ul>`,
    cam: { target: [ST.boyle, 5.2, 0], az: -10, el: 6, dist: 40 }, lit: 'diaphragm', look: {}, scene: 'boyle',
    fig: "容積が増え、圧力が下がる",
  },
  {
    kicker: '7.3', title: "肺気量", sub: "一回換気量、予備量、肺活量",
    body: `
      <p class="lede"><b>スパイロメーター</b>は、出入りする空気の量をはかります。図には、典型的な成人男性のスパイログラムを描いています。安静時の呼吸、できるだけ深く吸った息、できるだけ深く吐いた息です。</p>
      ${tbl(['volume', 'what', 'about'], [["一回換気量（TV）", "安静時の1回の呼吸", `${M.VOL.tv} mL`], ["予備吸気量（IRV）", "さらに吸える余分な空気", `${M.VOL.irv} mL`], ["予備呼気量（ERV）", "さらに強く吐ける余分な空気", `${M.VOL.erv} mL`], ["残気量（RV）", "いつも肺に残っている空気", `${M.VOL.rv} mL`]])}
      <p>容量は、気量を足し合わせたものです。</p>
      <p class="eq">肺活量 = TV + IRV + ERV = ${M.VOL.tv} + ${M.VOL.irv} + ${M.VOL.erv} = ${M.VC} mL</p>
      <p class="eq">全肺容量 = 肺活量 + RV = ${M.VC} + ${M.VOL.rv} = ${M.TLC} mL</p>
      <p>肺活量はふつう 4000–5000 mL です。女性の気量は小さめです（全肺容量は約 4200 mL）。残気量は、胸が肺をからっぽになるまで絞れないため、吐き出せません。残気量のおかげで、肺胞が開いたままになり、息と息のあいだもガス交換が続きます。</p>`,
    cam: { target: [ST.spiro + 0.6, 4.4, 0], az: -6, el: 4, dist: 52 }, lit: 'spiro', look: {}, scene: 'spiro',
    fig: "スパイログラム",
  },
  {
    kicker: '7.4', title: "ガス交換", sub: "分圧と拡散",
    body: `
      <p class="lede">混合気体の中の各気体は、全体の圧力のうち自分の取り分を受けもちます。これを<b>分圧</b>といいます（ドルトンの法則）。気体は、分圧の高い方から低い方へ拡散します。</p>
      <p>空気は約 ${M.O2_FRAC * 100}% が O₂ なので、海面では PO₂ = ${M.O2_FRAC} × ${M.ATM} ≈ ${M.PP.air.o2} mm Hg です。肺胞の中では、新しい空気が前からある空気と混ざるので、それより低く、約 ${M.PP.alv.o2} です。</p>
      ${tbl(['', "PO₂（mm Hg）", "PCO₂（mm Hg）"], [["肺に届く血液", M.PP.venous.o2, M.PP.venous.co2], ["肺胞の空気", M.PP.alv.o2, M.PP.alv.co2], ["肺から出ていく血液", `about ${M.PP.arterial.o2}`, M.PP.arterial.co2]])}
      <p>肺では（<b>外呼吸</b>）、O₂ は ${M.PP.alv.o2} − ${M.PP.venous.o2} = ${M.PP.alv.o2 - M.PP.venous.o2} mm Hg の勾配にそって血液中へ動きます。CO₂ は ${M.PP.venous.co2 - M.PP.alv.co2} mm Hg しかない勾配にそって出ていきますが、CO₂ は溶けやすく拡散しやすいので、交換は間に合います。組織では（<b>内呼吸</b>）、勾配が逆になります。O₂ は血液から出ていき、CO₂ が血液に入ります。</p>`,
    cam: { target: [ST.gas, 2.8, 0], az: -6, el: 6, dist: 40 }, lit: 'ppBars', look: {}, scene: 'gas',
    fig: "勾配にそって下る",
  },
  {
    kicker: '7.5', title: "O₂ と CO₂ の運搬", sub: "ヘモグロビンの飽和度、炭酸水素イオン",
    body: `
      <p class="lede">血しょうに溶ける O₂ はごくわずかです。ほとんどはヘモグロビンに乗って運ばれ、ヘモグロビンがどれだけ運ぶかは、まわりの PO₂ で決まります。</p>
      <p>図には<b>酸素解離曲線</b>が描かれています。S 字の形が大切です。</p>
      <ul>
        <li>肺の PO₂ である約 ${M.PP.arterial.o2} mm Hg では、ヘモグロビンは約 ${sat(M.PP.arterial.o2)}% 飽和していて、曲線は平らです。だから、肺胞の PO₂ がかなり下がっても、運ぶ量はほとんど減りません。</li>
        <li>安静時の組織の ${M.PP.venous.o2} mm Hg でも、まだ約 ${sat(M.PP.venous.o2)}% 飽和しています。血液は余裕をもってもどってきます。曲線が急なところでは、働いている筋肉のように PO₂ がもう少し下がると、O₂ がたくさん放出されます。</li>
      </ul>
      <p>CO₂ が増える、酸が増える（pH が下がる）、温度が上がる。これらは組織が激しく働いているしるしで、どれも曲線を右にずらします（<b>ボーア効果</b>）。ヘモグロビンは、まさに必要な場所でより多くの O₂ を手放します。青い曲線は、右へのずれを示す説明用のものです。</p>
      ${tbl(["CO₂ の運ばれ方", 'share'], M.CO2T)}
      <p>CO₂ の大部分は、赤血球の中で、<b>炭酸脱水酵素</b>という酵素に促されて炭酸水素イオンになります：CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻。肺ではこの反応が逆に進み、CO₂ は息として吐き出されます。</p>`,
    cam: { target: [ST.curve, 4.6, 0], az: -6, el: 4, dist: 34 }, lit: 'ohCurve', look: {}, scene: 'curve',
    fig: "S 字形の曲線",
  },
  {
    kicker: '7.6', title: "呼吸の調節", sub: "脳幹と化学受容器",
    body: `
      <p class="lede">呼吸は意識しなくても続きます。延髄と橋にある<b>呼吸中枢</b>が調節していて、横隔膜（横隔神経を通して）と肋間筋にリズミカルな信号を送ります。安静にしている成人は、1分間に約 ${M.RATE[0]} 回から ${M.RATE[1]} 回呼吸します。</p>
      <p>呼吸を調節するいちばん強い信号は、O₂ ではなく <b>CO₂</b> です。CO₂ は血液や脳脊髄液の中で酸（H⁺）になります。延髄の<b>中枢化学受容器</b>と、大動脈と頸動脈の<b>末梢化学受容器</b>がこれを感知し、延髄は、余分な CO₂ が吐き出されるまで呼吸を速く、深くします。末梢化学受容器は、O₂ が大きく減ったときにも反応します。</p>
      <p>図では息こらえが動きます。CO₂ が増え、息をしたい衝動が強まり、呼吸が再開すると、CO₂ が約 40 mm Hg にもどるまで速く深い呼吸になります。これは負のフィードバックで、わざと気を失うまで息を止められない理由です。その前に、呼吸の衝動が勝つのです。</p>
      <p><b>過換気</b>（必要以上に速く息をすること）は、CO₂ を吐きすぎて血液の pH を上げ、めまいやしびれを起こすことがあります。</p>`,
    cam: { target: [ST.control + 0.4, 5.4, 0], az: -6, el: 6, dist: 46 }, lit: 'chemo', look: {}, scene: 'control',
    fig: "CO₂ が引き金",
  },
];

const way = k => ({ text: `${aw(k).name}: ${aw(k).does}.`, facts: s => [['zone', aw(k).zone], ["現在点灯中", awNow(s).name]] });
export const PLATES = {
  headB: { text: "頭と胸。透かして描いている。", facts: () => [['lungs', "右（3葉）と左（2葉）"]] },
  nose: way('nose'), pharynx: way('pharynx'), larynx: way('larynx'), trachea: way('trachea'), bronchi: way('bronchi'), bronchioles: way('bronchioles'), alveoli: way('alveoli'),
  alveolusA: { text: "1つの肺胞。", facts: () => [["交換のしかた", 'diffusion']] },
  alvCells: { text: "肺胞の壁の細胞。", facts: () => M.ALV_CELLS.map(c => [c[0], c[2]]) },
  capA: { text: "肺胞を包む肺毛細血管。", facts: () => [["届く血液の PO₂", `${M.PP.venous.o2} mm Hg`], ["出ていく血液の PO₂", `約 ${M.PP.arterial.o2} mm Hg`]] },
  gasesA: { text: "O₂ が血液中へ、CO₂ が外へ拡散している。", facts: () => [['membrane', "肺胞の壁 + 毛細血管の壁"]] },
  chest: { text: "胸腔。", facts: () => [['law', "P₁V₁ = P₂V₂"]] },
  lungsB: { text: "胸といっしょに広がり、ちぢむ肺。", facts: s => [["今の容積", `${(M.BOY.v0 + M.BOY.dv * M.breathAt(M.U(s, 'boyle'))).toFixed(2)} L（説明用）`]] },
  diaphragm: { text: "横隔膜：呼吸のおもな筋肉。", facts: s => [['now', Math.sin(2 * Math.PI * M.U(s, 'boyle')) > 0 ? "収縮中：息を吸う" : "ゆるんでいる：息を吐く"]] },
  airB: { text: "圧力の勾配にそって動く空気。", facts: s => [["今の内側の圧力", `${M.pressNow(M.U(s, 'boyle')).toFixed(1)} mm Hg`], ['outside', `${M.ATM} mm Hg`]] },
  spiro: { text: "スパイログラム（説明用のタイミング）。", facts: s => { const t = M.U(s, 'spiro') * M.SP.span; return [["今の肺の中の容積", `${Math.round(M.spAt(t))} mL`]]; } },
  volBars: { text: "積み重ねた4つの肺気量。", facts: () => [["肺活量", `${M.VC} mL`], ["全肺容量", `${M.TLC} mL`]] },
  alvAir: { text: "肺胞の空気。", facts: () => [['PO₂', `${M.PP.alv.o2} mm Hg`], ['PCO₂', `${M.PP.alv.co2} mm Hg`]] },
  capG: { text: "肺毛細血管の中の血液。全身の静脈から、心臓の左側へ向かって流れる。", facts: () => [['arriving', `PO₂ ${M.PP.venous.o2}、PCO₂ ${M.PP.venous.co2}`], ['leaving', `PO₂ 約 ${M.PP.arterial.o2}、PCO₂ ${M.PP.arterial.co2}`]] },
  gasesG: { text: "O₂ と CO₂ が、それぞれ自分の勾配にそって拡散している。", facts: () => [["O₂ の勾配", `${M.PP.alv.o2 - M.PP.venous.o2} mm Hg`], ["CO₂ の勾配", `${M.PP.venous.co2 - M.PP.alv.co2} mm Hg`]] },
  ppBars: { text: "O₂（赤）と CO₂（青）の分圧。", facts: () => [["海面の空気、PO₂", `約 ${M.PP.air.o2} mm Hg`]] },
  ohCurve: { text: "酸素解離曲線。", facts: () => [[`${M.PP.arterial.o2} mm Hg のとき`, `約 ${sat(M.PP.arterial.o2)}%`], [`${M.PP.venous.o2} mm Hg のとき`, `約 ${sat(M.PP.venous.o2)}%`]] },
  shifted: { text: "右にずれた曲線（説明用）：ボーア効果。", facts: () => [["原因", "CO₂ が増える、pH が下がる、温度が上がる"]] },
  ohPoints: { text: "肺と安静時の組織での飽和度。", facts: () => [["安静時に放出される量", `約 ${sat(M.PP.arterial.o2) - sat(M.PP.venous.o2)} パーセントポイント`]] },
  medullaB: { text: "延髄と橋にある呼吸中枢。", facts: () => [["安静時の回数", `約 ${M.RATE[0]}–${M.RATE[1]} 回/分`]] },
  chemo: { text: "化学受容器：中枢（延髄）と末梢（大動脈小体と頸動脈小体）。", facts: () => [["おもな信号", "CO₂（H⁺ として感知される）"]] },
  lungsC: { text: "延髄が決める速さで呼吸する肺。", facts: s => { const c = M.ctlAt(M.U(s, 'control')); return [["現在のレート", c.rate ? `${Math.round(c.rate)} breaths/min` : 'holding']]; } },
  co2Meter: { text: "血液の PCO₂（説明用のループ）。", facts: s => [['now', `${M.ctlAt(M.U(s, 'control')).co2.toFixed(0)} mm Hg`], ['normal', "約 40 mm Hg"]] },
};
