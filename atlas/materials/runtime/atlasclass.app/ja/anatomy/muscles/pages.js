// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const ty = k => M.TYPES.find(t => t.key === k);
const lv = k => M.LEVELS.find(l => l.key === k);
const src = k => M.SOURCES.find(x => x.key === k);
const step = s => M.STEPS[M.stepAt(M.U(s, 'crossbridge'))].say;
const len = s => M.lenAt(M.U(s, 'sarcomere'));

export const PAGES = [
  {
    kicker: "第3章", title: "筋肉と運動", sub: "3種類の筋肉。筋肉が収縮して骨を動かすしくみ",
    body: `
      <p class="lede">心拍から全力疾走、消化管を食べ物が進むことまで、体のあらゆる動きは、筋組織がちぢむことです。筋肉には3種類あり、それぞれ違う仕事のために違うつくりをしています。</p>
      ${tbl(['muscle', 'cells', 'control', 'found'], M.TYPES.map(t => [t.name, t.cells, t.control, t.where]))}
      <p><b>横紋</b>筋（骨格筋と心筋）は、顕微鏡で見ると縞模様に見えます。収縮するタンパク質が、くり返しの単位に並んでいるからです。<b>平滑</b>筋は、同じタンパク質をもちますが、並び方が不規則なので縞がありません。収縮はゆっくりですが、長く収縮を保てます。</p>
      <p>心筋細胞は、端と端が<b>介在板</b>でつながっていて、電気信号をそのまま細胞から細胞へ伝えるので、心臓はひとつのものとして収縮します。消化管の平滑筋は、自分で波のように収縮します。</p>
      <p>体には、${M.MUSCLES} をこえる骨格筋があります。骨格筋は、骨格を動かすだけでなく、姿勢を保ち、開口部を守り（括約筋）、体の熱のほとんどをつくります。ふるえは、体を温めるために骨格筋が収縮することです。</p>`,
    cam: { target: [ST.types, 2.0, 0], az: -10, el: 20, dist: 64 }, lit: 'skeletal', look: {}, scene: 'types',
    fig: "3種類の筋肉",
  },
  {
    kicker: '3.1', title: "骨格筋の内部", sub: "筋、筋束、筋線維、筋原線維、サルコメア",
    body: `
      <p class="lede">骨格筋は束の中の束で、それぞれが結合組織の層に包まれ、引っぱるはたらきをするタンパク質のフィラメントまで続きます。</p>
      ${tbl(['level', "それは何か"], M.LEVELS.map(l => [l.name, l.is]))}
      <p>結合組織の包み（各線維を包む筋内膜、各筋束を包む筋周膜、筋全体を包む筋上膜）は、端で一つにまとまって<b>腱</b>になり、筋肉を骨につなぎます。筋肉は腱を引っぱるだけで、押すことはできません。</p>
      <p><b>筋線維</b>は、とても長い1つの細胞で、多くの胚の細胞が融合してできます。だから核がたくさんあります。細胞膜は<b>筋鞘（サルコレンマ）</b>で、そのひだの<b>T 管</b>が、電気信号を線維の奥深くまで運びます。各筋原線維のまわりを包む<b>筋小胞体</b>は、カルシウムイオンをたくわえています。</p>
      <p>1本の<b>筋原線維</b>は、<b>サルコメア</b>が端から端までつながった鎖です。収縮が起こるのはサルコメアで、次のページで開いて見ます。</p>`,
    cam: { target: [ST.hierarchy, 2.2, 0], az: -10, el: 16, dist: 84 }, lit: 'fiber', look: {}, scene: 'hierarchy',
    fig: "筋肉からサルコメアまで",
  },
  {
    kicker: '3.2', title: "滑り説", sub: "アクチン、ミオシン、サルコメアの帯",
    body: `
      <p class="lede">サルコメアは、どのフィラメントも短くならずに縮みます。細いフィラメントが太いフィラメントのあいだをすべり、サルコメアの両端を引き寄せます。</p>
      <ul>
        <li><b>細いフィラメント</b>（赤）は、おもに<b>アクチン</b>でできていて、サルコメアの両端の <b>Z 板</b>に固定されています。</li>
        <li><b>太いフィラメント</b>（青）は<b>ミオシン</b>で、中央の <b>M 線</b>に保たれています。各ミオシン分子には、アクチンをつかめる頭部があります。</li>
      </ul>
      <p>重なりが縞をつくります。<b>A 帯</b>は太いフィラメントの長さです。Z 板の両側の <b>I 帯</b>には、細いフィラメントだけがあります。A 帯の中央の <b>H 帯</b>には、太いフィラメントだけがあります。</p>
      <p>図では、ミオシン頭部が細いフィラメントを M 線へ引くと、Z 板が近づきます。帯に注目しましょう。<b>A 帯の長さは変わらず</b>（太いフィラメントは変わらないため）、<b>I 帯と H 帯は縮み</b>、H 帯は完全に収縮すると消えます。1954 年のこの観察が、滑り説の証拠です。</p>
      <p>どの筋原線維のサルコメアも、すべて同時に縮むので、線維全体が縮みます。</p>`,
    cam: { target: [ST.sarcomere, 3.6, 0], az: -8, el: 10, dist: 38 }, lit: 'thin', look: {}, scene: 'sarcomere',
    fig: "縮むサルコメア",
  },
  {
    kicker: '3.2', title: "神経からクロスブリッジまで", sub: "神経筋接合部、カルシウム、クロスブリッジ周期",
    body: `
      <p class="lede">骨格筋は、運動ニューロンが指令したときだけ収縮します。その指令は、フィラメントでの化学的な出来事に変えられなければなりません。</p>
      <ol>
        <li><b>神経筋接合部</b>で、運動ニューロンが<b>アセチルコリン（ACh）</b>を放出し、筋鞘の受容体に結合する。</li>
        <li>これが筋線維に活動電位を起こし、活動電位は筋鞘にそって、T 管を下って進む。</li>
        <li>筋小胞体が、フィラメントのあいだに<b>カルシウムイオン（Ca²⁺）</b>を放出する。</li>
        <li>カルシウムが<b>トロポニン</b>に結合し、トロポニンが<b>トロポミオシン</b>をアクチンの結合部位からどける。</li>
        <li>ミオシン頭部がアクチンに結合して引く。図で動いているのがこの周期。</li>
      </ol>
      ${tbl(["クロスブリッジ周期", ''], M.STEPS.map((x, i) => [`${i + 1}`, x.say]))}
      <p>ATP は、頭部を動かすだけでなく、頭部を<i>放す</i>ためにも必要です。死後には ATP が尽き、頭部がアクチンに固定されたままになります。これが<b>死後硬直</b>のこわばりです。</p>
      <p>神経が興奮をやめると、収縮が終わります。アセチルコリンエステラーゼが ACh を分解し、カルシウムが筋小胞体へもどされ（これにも ATP を使う）、トロポミオシンが結合部位を再びおおいます。</p>`,
    cam: { target: [ST.crossbridge, 3.0, 0], az: -8, el: 8, dist: 46 }, lit: 'myosin', look: {}, scene: 'crossbridge',
    fig: "クロスブリッジ周期",
  },
  {
    kicker: '3.3', title: "単収縮、加重、強縮", sub: "筋肉が力を段階的に変えるしくみ。運動単位",
    body: `
      <p class="lede">筋繊維に活動電位が1回届くと、<b>単収縮</b>が1回起こります。これは、1秒に満たない短い時間で力が立ち上がり、また下がる収縮です。なめらかで強い動きは、単収縮が重なり合うことと、より多くの筋繊維が使われることから生まれます。</p>
      <p>図は、刺激（青）がだんだん速く届くときの、筋肉の張力の変化を1秒間にわたって示した例です。</p>
      <ul>
        <li><b>単収縮</b>：どれも、短い<b>潜伏期</b>（前のページの手順）、<b>収縮期</b>、<b>弛緩期</b>の順に進みます。刺激の間隔が長いと、単収縮は別々に起こります。</li>
        <li><b>加重</b>：筋繊維がゆるむ前に2つ目の刺激が来ると、最初の収縮に上乗せされ、張力はより高くなります。カルシウムがまだ片づいていないためです。</li>
        <li><b>強縮</b>：刺激が速すぎて筋繊維がゆるまず、張力がなめらかで安定した最大値まで上がります。随意運動のほとんどは、短い強縮です。</li>
      </ul>
      <p><b>運動単位</b>とは、1本の運動ニューロンと、それが支配するすべての筋繊維のことです。目や指のような細かい動きの筋肉では、運動単位は数本の筋繊維からなる小さなものです。姿勢を保つ大きな筋肉では、数百から数千本になります。より強く引くとき、神経系はより多く、より大きな運動単位を<b>動員</b>します。</p>
      <p>安静時でも、いくつかの運動単位はつねに働いていて、筋肉に軽い張りを与えています。これが<b>筋緊張</b>（筋トーヌス）です。</p>`,
    cam: { target: [ST.twitch, 3.0, 0], az: -6, el: 6, dist: 52 }, lit: 'tension', look: {}, scene: 'twitch',
    fig: "単収縮、加重、強縮",
  },
  {
    kicker: '3.4', title: "収縮のためのエネルギー", sub: "クレアチンリン酸、解糖、好気呼吸、疲労",
    body: `
      <p class="lede">はたらく筋肉は ATP を速く使い、筋繊維にたくわえられている量は数秒分しかありません。筋肉は、ATP をつくる3つの方法を切り替えながら動き続けます。</p>
      ${tbl(['source', 'lasts'], M.SOURCES.map(x => [x.name, x.lasts]))}
      <ul>
        <li><b>クレアチンリン酸</b>は、リン酸を ADP にそのまま渡します。最も速い補充方法で、短い全力疾走で使い果たされます。</li>
        <li><b>嫌気的解糖</b>は、酸素を使わずにグルコースを分解し、グルコース1分子あたり ${M.ATP_PER_GLUCOSE.anaerobic} ATP と<b>乳酸</b>をつくります。速いものの、効率はよくありません。</li>
        <li>ミトコンドリアでの<b>好気呼吸</b>は、酸素を使ってグルコースや脂肪酸を完全に分解し、グルコース1分子あたり約 ${M.ATP_PER_GLUCOSE.aerobic} ATP をつくります。立ち上がりは遅いですが、長く続く運動のエネルギーのほとんどをまかないます。</li>
      </ul>
      <p>図は、2分間の激しい運動での目安のパターンを示しています。それぞれの供給源がピークを迎えると、次の供給源に交代します。運動のあとも、体は荒い呼吸を続け、酸素とクレアチンリン酸を元に戻し、乳酸を取り除きます（運動後過剰酸素消費。かつては酸素負債とよばれました）。</p>
      <p>筋繊維には種類があります。<b>遅筋</b>（赤筋）の繊維は、ミオグロビンと多くの毛細血管のために赤く、好気的に働き、疲れにくい筋繊維です。姿勢の維持や長距離走で使われます。<b>速筋</b>（白筋）の繊維は、色が淡く、強く速く収縮しますが、すぐに疲れます。短距離走や重いものを持ち上げるときに使われます。</p>`,
    cam: { target: [ST.energy, 2.4, 0], az: -6, el: 6, dist: 52 }, lit: 'cp', look: {}, scene: 'energy',
    fig: "ATP はどこから来るか",
  },
  {
    kicker: '3.5', title: "筋肉は骨を動かす", sub: "てこ、起始と停止、拮抗筋",
    body: `
      <p class="lede">筋肉は、関節をまたいで骨を引くことで、骨を動かします。骨はてこ、関節はその支点です。</p>
      <p>どの筋肉にも<b>起始</b>と<b>停止</b>があります。起始は動かない骨についている部分、停止は動く骨についている部分です。上腕二頭筋は、肩甲骨から起こり、肘のすぐ下で橈骨に付着します。</p>
      ${tbl(['lever', 'arrangement', 'example'], M.LEVERS.map(l => [l.cls, l.order, l.ex]))}
      <p>図の前腕は<b>第3種てこ</b>です。力（上腕二頭筋、赤）は、支点（肘）と荷重（青）のあいだに働きます。仮の数値で考えましょう。上腕二頭筋は肘から ${M.ARM.effort} cm のところに付着し、${M.ARM.kg} kg のおもりが ${M.ARM.load} cm 離れたところで支えられています。力のモーメントのつり合いから、筋力 × ${M.ARM.effort} = 荷重 × ${M.ARM.load} となり、上腕二頭筋はおもりの重さの ${M.ARM.load / M.ARM.effort} 倍の力で引く必要があります。つまり、腕が水平のとき、${Math.round(M.LOAD_N)} N × ${M.ARM.load / M.ARM.effort} = ${Math.round(M.EFFORT_N)} N です。</p>
      <p>これは力の面では不利です（${M.ARM.effort}/${M.ARM.load} = ${M.MA}）。しかしその代わりに、速さと動く範囲が得られます。筋肉がわずかに縮むだけで、手が大きく動くのです。</p>
      <p>筋肉は、反対に働く組になって働きます。動きを起こす筋肉が<b>主動筋</b>、反対の動きをする筋肉が<b>拮抗筋</b>で、拮抗筋はゆるみます。肘を曲げるときは、上腕二頭筋が主動筋、上腕三頭筋が拮抗筋です。肘を伸ばすときは、役割が入れ替わります。<b>協力筋</b>は主動筋を助けます。</p>`,
    cam: { target: [ST.lever + 1, 5.4, 0], az: -6, el: 6, dist: 34 }, lit: 'biceps', look: {}, scene: 'lever',
    fig: "てことしての前腕",
  },
];

const tissue = k => ({ text: `${ty(k).name}筋：${ty(k).cells}。`, facts: () => [['control', ty(k).control], ['found', ty(k).where]] });
const level = k => ({ text: `${lv(k).name}: ${lv(k).is}.`, facts: s => [["現在点灯中", M.LEVELS[M.cycle(s, 'hierarchy', M.LEVELS.length).k].name]] });
const source = k => ({ text: `${src(k).name}：持続は${src(k).lasts}。`, facts: s => { const t = M.SPAN * M.U(s, 'energy'); return [['time', `${Math.round(t)} s`], ["現在の割合", `ピークの ${Math.round(100 * src(k).f(t))}%`]]; } });
export const PLATES = {
  skeletal: tissue('skeletal'), cardiac: tissue('cardiac'), smooth: tissue('smooth'),
  muscle: level('muscle'), fascicle: level('fascicle'), fiber: level('fiber'), myofibril: level('myofibril'), sarcomere: level('sarcomere'),
  zdisc: { text: "Z膜：筋節の境界。筋節が縮むとき、いっしょに近づきます。", facts: s => [['sarcomere', `${len(s).toFixed(2)}（目安の単位）`]] },
  thick: { text: "太いフィラメント：ミオシン。M線で固定されています。その長さが A帯で、変わりません。", facts: () => [["A帯", `${M.SARC.thick}（目安の単位）`]] },
  thin: { text: "細いフィラメント：アクチン。Z膜に固定されていて、M線に向かってすべり込みます。", facts: s => { const b = M.bands(len(s)); return [["I帯", b.I.toFixed(2)], ["H帯", b.H.toFixed(2)]]; } },
  actin: { text: "細いフィラメント：ミオシンの結合部位をもつアクチンの粒がつながっています。", facts: s => [['now', step(s)]] },
  tropomyosin: { text: "トロポミオシンが結合部位をおおっています。それに結合したトロポニンは、カルシウムが結合すると、トロポミオシンを動かします。", facts: () => [["動いた幅", "Ca²⁺ がトロポニンに結合"]] },
  myosin: { text: "太いフィラメントのミオシン頭部：アクチンに結合し、首を振り、はなれ、もとの形にもどります。", facts: s => [['now', step(s)]] },
  ions: { text: "筋小胞体からのカルシウムイオンがサイクルを始めます。ATP によって、頭部はそれぞれはなれ、もとの形にもどります。", facts: () => [["ATP がないと", "頭部が結合したままになる：死後硬直"]] },
  tension: { text: "筋肉の張力（目安）：単収縮、そして加重、そして強縮。", facts: s => { const t = M.U(s, 'twitch'); return [['time', `${t.toFixed(2)} s`], ['now', M.phaseAt(t)]]; } },
  stimuli: { text: "目盛り1つが、筋肉に届く活動電位1回です。", facts: () => [['stimuli', `その1秒間に ${M.STIM.length}`]] },
  atp: source('atp'), cp: source('cp'), glyco: source('glyco'), aero: source('aero'),
  now: { text: "運動がどれだけ続いたか。", facts: s => [['time', `${Math.round(M.SPAN * M.U(s, 'energy'))} s`]] },
  humerus: { text: "上腕。上腕二頭筋の起始（上の肩甲骨）があります。", facts: () => [['bone', 'humerus']] },
  fulcrum: { text: "肘：前腕が回る支点です。", facts: () => [['joint', 'hinge']] },
  forearm: { text: "前腕：第3種てこ。", facts: () => [["力点までの距離", `${M.ARM.effort} cm`], ["作用点までの距離", `${M.ARM.load} cm`], ["力学的利益", `${M.MA}`]] },
  load: { text: `手に持った ${M.ARM.kg} kg のおもり（仮定）。`, facts: () => [['weight', `${Math.round(M.LOAD_N)} N`]] },
  biceps: { text: "上腕二頭筋。肘を曲げるときの主動筋です。停止が支点に近いので、荷重の重さよりずっと強く引きます。", facts: () => [["必要な筋力", `${Math.round(M.EFFORT_N)} N、腕は水平`], ['antagonist', "上腕三頭筋"]] },
};
