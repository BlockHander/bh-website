// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const gl = k => M.GLANDS.find(q => q.key === k);
const zn = k => M.ZONES.find(z => z.key === k);
const glandNow = s => M.GLANDS[M.cycle(s, 'glands', M.GLANDS.length).k];
const zoneNow = s => M.ZONES[M.cycle(s, 'adrenal', M.ZONES.length).k];

export const PAGES = [
  {
    kicker: "第5章", title: "ホルモンと生殖", sub: "内分泌腺、ホルモンのはたらきと調節、そして生殖周期",
    body: `
      <p class="lede">内分泌系は、体のゆっくりと長く続く調節のしくみです。腺が<b>ホルモン</b>を血液中に放出し、血液がそれをあらゆる所へ運びます。対応する<b>受容体</b>をもつ細胞だけが反応します。</p>
      <p>神経系と比べると、はたらきはゆっくり（ミリ秒ではなく、数秒から数日）ですが、効果が長く続きます。成長、代謝、水と塩類のバランス、ストレス反応、そして生殖です。2つの系は協力してはたらき、その出会う場所が<b>視床下部</b>です。</p>
      ${tbl(['gland', "おもなホルモン", 'does'], M.GLANDS.map(q => [q.name, q.makes, q.does]))}
      <p>図では、各腺が順に光ります。ふつうは腺とよばれない器官にも、ホルモンをつくるものがあります。心臓、腎臓、胃、脂肪組織などです。</p>`,
    cam: { target: [ST.glands, 6.2, 0], az: -12, el: 6, dist: 30 }, lit: 'thyroidE', look: {}, scene: 'glands',
    fig: "内分泌腺",
  },
  {
    kicker: '5.1', title: "ホルモンのはたらき", sub: "受容体、二次メッセンジャー、ステロイド",
    body: `
      <p class="lede">ホルモンは、受容体に結合するまで何もしません。受容体がどこにあるかは、ホルモンが水に溶けるか、脂肪に溶けるかで決まります。</p>
      <ul>
        <li><b>水溶性ホルモン</b>（インスリンなどのペプチドやタンパク質、エピネフリンなどのアミン系ホルモン）は、細胞膜を通れません。<b>細胞表面の受容体</b>に結合し、内側で<b>二次メッセンジャー</b>、多くは<b>環状 AMP（cAMP）</b>を動かします。二次メッセンジャーが酵素を活性化し、信号は増幅されます。1個のホルモン分子が、何千もの反応を変えることがあります。</li>
        <li><b>脂溶性ホルモン</b>（コルチゾール、エストロゲン、テストステロンなどのコレステロールからつくられるステロイドと、甲状腺ホルモン）は、膜をそのまま通りぬけ、<b>細胞の内側の受容体</b>に結合します。ホルモンと受容体の組が DNA にはたらき、どの遺伝子が読まれるかを変えるので、効果は始まるのが遅く、長く続きます。</li>
      </ul>
      <p>図では、その両方を示します。ペプチドが表面の受容体に結合し、cAMP が内側に広がる様子（左）と、ステロイドが入って、核の近くで受容体に結合する様子（右）です。</p>
      <p>細胞の反応は、受容体の数にもよります。ホルモンの濃度が高いままだと、細胞は受容体を減らし（<b>ダウンレギュレーション</b>）、低いと増やします（<b>アップレギュレーション</b>）。</p>`,
    cam: { target: [ST.receptors, 5.4, 0], az: -8, el: 6, dist: 40 }, lit: 'surfaceR', look: {}, scene: 'receptors',
    fig: "2つの入り口",
  },
  {
    kicker: '5.2', title: "視床下部と下垂体", sub: "脳と腺をつなぐ中心のかなめ",
    body: `
      <p class="lede">エンドウ豆ほどの大きさの下垂体は、柄で視床下部にぶら下がっています。まったく違うはたらきをする2つの部分があります。</p>
      <p><b>下垂体前葉</b>は腺組織です。視床下部は、<b>門脈系</b>という短い血管のつながりを通して、<b>放出</b>ホルモンと<b>抑制</b>ホルモンを送ります。それに応じて、前葉は自分のホルモンをつくって放出します。</p>
      ${tbl(['hormone', 'target', 'effect'], M.ANTERIOR)}
      <p><b>下垂体後葉</b>は神経組織で、ホルモンをつくりません。視床下部のニューロンが2つのホルモンをつくり、軸索を通して送り、下垂体後葉がそれをためて放出します。</p>
      ${tbl(['hormone', 'target', 'effect'], M.POSTERIOR)}
      <p>図では、2つの経路が交互に示されます。前葉へは血液（赤）、後葉へは軸索（青）です。</p>`,
    cam: { target: [ST.pituitary, 5.0, 0], az: -10, el: 6, dist: 34 }, lit: 'anterior', look: {}, scene: 'pituitary',
    fig: "2つの葉、2つの経路",
  },
  {
    kicker: '5.3', title: "負のフィードバック：甲状腺", sub: "ホルモンの量が範囲内に保たれるしくみ",
    body: `
      <p class="lede">ほとんどのホルモンは<b>負のフィードバック</b>で調節されます。ホルモン自身の効果が、そのホルモンの放出を止めるのです。甲状腺が代表的な例です。</p>
      <ol>
        <li>視床下部が <b>TRH</b>（甲状腺刺激ホルモン放出ホルモン）を放出する。</li>
        <li>TRH が、下垂体前葉に <b>TSH</b>（甲状腺刺激ホルモン）を放出させる。</li>
        <li>TSH が、甲状腺に <b>T₄ と T₃</b> を放出させる。これらはアミノ酸のチロシンとヨウ素からつくられる。T₄ のほうがずっと多くつくられるが、はたらきが強いのは T₃ で、細胞は T₄ を T₃ に変える。</li>
        <li>T₃ と T₄ は、ほぼすべての細胞の代謝率を上げ、さらに視床下部と下垂体にフィードバックして、<b>TRH と TSH</b> の放出を遅くする。</li>
      </ol>
      <p>量が少ないときは、フィードバックが弱いので、TRH と TSH がより多く出て、量が増えます。量が多いときは、フィードバックが強く、放出が減ります。図では、このループが動きます。</p>
      <p>食事のヨウ素が少なすぎると、甲状腺ホルモンも少なすぎるので、フィードバックが弱く、TSH が高いままになり、腺が大きくなります。これが<b>甲状腺腫</b>です。食卓塩にヨウ素が加えられているのは、このためです。</p>`,
    cam: { target: [ST.thyroid, 5.2, 0], az: -8, el: 6, dist: 38 }, lit: 'feedbackT', look: {}, scene: 'thyroid',
    fig: "安定を保つループ",
  },
  {
    kicker: '5.4', title: "血糖値：インスリンとグルカゴン", sub: "膵臓から出る、反対向きにはたらく2つのホルモン",
    body: `
      <p class="lede">膵臓は、消化腺であると同時に内分泌腺でもあります。<b>膵島（ランゲルハンス島）</b>は、空腹時の血糖値を、約 ${M.GLU.normal[0]}–${M.GLU.normal[1]} mg/dL の狭い範囲に保ちます。</p>
      <ul>
        <li>食後にグルコースが増えると、<b>β 細胞</b>が<b>インスリン</b>を放出します。インスリンは、筋肉や脂肪の細胞にグルコースを取りこませ、肝臓には<b>グリコーゲン</b>としてたくわえさせます。血糖値が下がります。</li>
        <li>食事と食事のあいだにグルコースが減ると、<b>α 細胞</b>が<b>グルカゴン</b>を放出します。肝臓はグリコーゲンを分解し、新しくグルコースをつくって血液中に放出します。血糖値が上がります。</li>
      </ul>
      <p>図では、ある1日の一場面を説明用に描きます。食事を半時間後にとる場面、血糖値の上昇とインスリンの反応、そして数時間後の低下をグルカゴンが受け止める様子です。</p>
      <p><b>糖尿病</b>では、これがうまくいきません。<b>1型</b>では、免疫系が β 細胞を壊すので、インスリンがありません。多いのは<b>2型</b>で、細胞がインスリンにうまく反応しません。血糖値が高いまま（高血糖）になります。2回の検査で空腹時の値が ${M.GLU.diabetes} mg/dL 以上なら、診断の基準になります（米国糖尿病学会）。</p>`,
    cam: { target: [ST.glucose, 4.4, 0], az: -6, el: 4, dist: 46 }, lit: 'glucoseG', look: {}, scene: 'glucose',
    fig: "食後",
  },
  {
    kicker: '5.5', title: "副腎とストレス", sub: "皮質と髄質",
    body: `
      <p class="lede">腎臓の上にある副腎は、じつは2つの腺が1つになったものです。ステロイドホルモンをつくる外側の<b>皮質</b>と、交感神経系の一部のようにはたらく内側の<b>髄質</b>です。</p>
      ${tbl(['layer', 'makes', 'effect'], M.ZONES.map(z => [z.name, z.makes, z.does]))}
      <p>ストレス反応には、2つの速さがあります。</p>
      <ul>
        <li><b>速い反応：</b>交感神経が髄質を刺激し、髄質が数秒のうちに<b>エピネフリン</b>と<b>ノルエピネフリン</b>（約 4 対 1）を放出します。心拍数、血圧、血糖値が上がります。</li>
        <li><b>ゆっくりの反応：</b>視床下部が CRH を、下垂体が ACTH を放出し、皮質が<b>コルチゾール</b>を放出します。コルチゾールは、数時間かけて血糖値を上げ（タンパク質と脂肪から）、炎症と免疫系をおさえます。コルチゾールが長く高いと代償があります。筋肉がやせ、傷が治りにくくなり、感染が増えます。</li>
      </ul>
      <p>図では、腺を切り開いて、外側から内側へ各層を順に光らせます。</p>`,
    cam: { target: [ST.adrenal + 1, 4.6, 0], az: -6, el: 8, dist: 34 }, lit: 'fasc', look: {}, scene: 'adrenal',
    fig: "副腎を外側から内側へ",
  },
  {
    kicker: '5.6', title: "卵巣周期と子宮周期", sub: "約 28 日間の FSH、LH、エストロゲン、プロゲステロン",
    body: `
      <p class="lede">生殖器系は、減数分裂によって<b>配偶子</b>（卵子と精子）をつくります。それぞれ染色体を ${M.CHROMO.gamete} 本もっています。男性では、精巣が思春期から絶えず精子をつくり、FSH とテストステロン（LH に応じて放出される）が調節します。女性では、卵子が月ごとの周期で成熟します。図では、典型的な ${M.DAYS} 日の周期を描きます（形は説明用です）。</p>
      <ul>
        <li><b>1–${M.MENSES} 日目、月経：</b>子宮の内膜（子宮内膜）がはがれ落ちます。</li>
        <li><b>卵胞期：</b>FSH が卵巣の卵胞を育てます。卵胞は<b>エストロゲン</b>をつくり、これが内膜を再生させます。</li>
        <li><b>排卵、約 ${M.OVULATE} 日目：</b>エストロゲンが高くなると、下垂体は負のフィードバックから正のフィードバックに切り替わり、<b>LH サージ</b>が卵胞に卵子を放出させます。</li>
        <li><b>黄体期：</b>空になった卵胞は<b>黄体</b>になり、<b>プロゲステロン</b>（とエストロゲン）をつくって内膜の準備を保ちます。妊娠しなければ、約2週間後に黄体は崩れ、プロゲステロンが減って、また月経が始まります。</li>
      </ul>
      <p>周期の長さは人によって違います。黄体期は、より一定の部分なので、排卵は次の月経の約 14 日<i>前</i>になります。</p>`,
    cam: { target: [ST.cycle, 5.0, 0], az: -6, el: 4, dist: 38 }, lit: 'lhC', look: {}, scene: 'cycle',
    fig: "1サイクル",
  },
  {
    kicker: '5.7', title: "受精と妊娠", sub: "受精卵、卵割、着床、hCG",
    body: `
      <p class="lede">受精は、ふつう卵管で起こります。卵にたどりついた多くの精子のうち、卵と融合するのは1つだけで、そのあと卵の外側のおおいが、ほかの精子を止めます。</p>
      <p>融合した細胞、<b>受精卵</b>は、${M.CHROMO.gamete} + ${M.CHROMO.gamete} = ${M.CHROMO.zygote} 本の染色体をもちます。受精卵は、大きくならずに体細胞分裂で分かれます（<b>卵割</b>）。2細胞、4細胞、8細胞、そして詰まった球の<b>桑実胚</b>、さらに中空の<b>胚盤胞</b>になり、受精から約1週間後に子宮の内膜に着床します。図では、最初の段階が動きます。</p>
      <p>着床する胚盤胞の外側の層が<b>ヒト絨毛性ゴナドトロピン（hCG）</b>を放出します。これが黄体を生かしてプロゲステロンをつくり続けさせるので、内膜ははがれ落ちません。妊娠検査は hCG を検出します。のちに、胎盤がプロゲステロンとエストロゲンをつくる役を引き継ぎます。</p>
      <p>満期の妊娠は、受精から約 ${M.WEEKS} 週間続きます（最後の月経から数えると約 40）。分娩は正のフィードバックの例です。子宮頸部が引き伸ばされて<b>オキシトシン</b>が放出され、陣痛が強まり、子宮頸部がさらに引き伸ばされます。</p>`,
    cam: { target: [ST.fert, 5.0, 0], az: -8, el: 6, dist: 32 }, lit: 'zygoteF', look: {}, scene: 'fert',
    fig: "最初の分裂",
  },
];

const gland = k => ({ text: `${gl(k).name}: ${gl(k).makes}; ${gl(k).does}.`, facts: s => [["現在点灯中", glandNow(s).name]] });
const zone = k => ({ text: `${zn(k).name}: ${zn(k).makes}. ${zn(k).does}.`, facts: s => [["現在点灯中", zoneNow(s).name]] });
export const PLATES = {
  bodyE: { text: "透かして描いた体。内分泌腺が見える。", facts: () => [["示している腺", `${M.GLANDS.length}`]] },
  hypothalamusE: gland('hypothalamusE'), pituitaryE: gland('pituitaryE'), pineal: gland('pineal'), thyroidE: gland('thyroidE'), parathyroid: gland('parathyroid'),
  thymus: gland('thymus'), adrenalE: gland('adrenalE'), pancreasE: gland('pancreasE'), gonads: gland('gonads'),
  cellsR: { text: "2つの標的細胞。ホルモンは、その受容体をもつ細胞にだけはたらく。", facts: () => [['receptor', "1つのホルモンに特異的"]] },
  surfaceR: { text: "細胞膜にある受容体。膜を通れないホルモンのためのもの。", facts: () => [['hormones', "ペプチド、タンパク質、エピネフリン"]] },
  innerR: { text: "細胞の内側にある受容体。膜を拡散して通れるホルモンのためのもの。", facts: () => [['hormones', "ステロイド、甲状腺ホルモン"], ["が作用する先", "遺伝子の発現"]] },
  hormoneR: { text: "ペプチドホルモン（左）とステロイドホルモン（右）。", facts: s => [['now', M.recStep(M.U(s, 'receptors'))]] },
  cAMP: { text: "環状 AMP：いちばん一般的な二次メッセンジャー。細胞の内側で信号を中継し、増幅する。", facts: () => [["原料", 'ATP']] },
  hypo: { text: "視床下部と、下垂体を支える柄（漏斗）。", facts: () => [['makes', "放出ホルモン。ADH とオキシトシン"]] },
  anterior: { text: "下垂体前葉：腺組織。門脈の血液で届くホルモンに調節される。", facts: () => M.ANTERIOR.map(a => [a[0], a[1]]) },
  posterior: { text: "下垂体後葉：神経組織。視床下部の2つのホルモンをためて放出する。", facts: () => M.POSTERIOR.map(a => [a[0], a[1]]) },
  pitH: { text: "動いているホルモン：放出ホルモンは前葉へ、ADH とオキシトシンは軸索を下って後葉へ。", facts: s => [["現在の経路", M.cycle(s, 'pituitary', 2).k ? "軸索（後葉）" : "門脈の血液（前葉）"]] },
  axisT: { text: "甲状腺の系を、上から下へ。", facts: () => M.AXIS.slice(0, 3).map((a, i) => [a, `releases ${M.AXIS_H[i]}`]) },
  thyroidT: { text: "甲状腺：気管の前にある、峡部でつながった2つの葉。", facts: () => [['needs', 'iodine'], ["はたらきが強い", 'T₃']] },
  downT: { text: "各ホルモンが、すぐ下の腺を動かす。", facts: s => [["今の放出", M.driveAt(M.U(s, 'thyroid')) > 0.5 ? 'high' : 'low']] },
  feedbackT: { text: "負のフィードバック：甲状腺ホルモンが TRH と TSH の放出を遅くする。", facts: s => [["現在の準位", M.levelAt(M.U(s, 'thyroid')) > 0.5 ? "高い：強いフィードバック" : "低い：弱いフィードバック"]] },
  levelT: { text: "血液中の甲状腺ホルモンの量（相対値）。", facts: s => [['now', `目盛りの ${Math.round(100 * M.levelAt(M.U(s, 'thyroid')))}%`]] },
  glucoseG: { text: "食事をした場合の、5時間の血糖値（説明用）。", facts: s => { const t = M.tGlu(M.U(s, 'glucose')); return [['now', `${Math.round(M.gluAt(t))} mg/dL`], ['hour', t.toFixed(1)]]; } },
  normalG: { text: "空腹時の正常範囲。", facts: () => [['range', `${M.GLU.normal[0]}–${M.GLU.normal[1]} mg/dL`], ["糖尿病（空腹時）", `${M.GLU.diabetes} mg/dL 以上`]] },
  islets: { text: "膵島。放出する2つのホルモンを棒で示している。", facts: () => [["β 細胞", 'insulin'], ["α 細胞", 'glucagon']] },
  insulin: { text: "インスリン：血糖値が高いときに放出され、血糖値を下げる。", facts: () => [['from', "β 細胞"], ['liver', "グリコーゲンをためる"]] },
  glucagon: { text: "グルカゴン：血糖値が低いときに放出され、血糖値を上げる。", facts: () => [['from', "α 細胞"], ['liver', "グリコーゲンを分解する"]] },
  kidneyA: { text: "腎臓。上に副腎がのっている。", facts: () => [["副腎の別名", "腎上体"]] },
  glom: zone('glom'), fasc: zone('fasc'), retic: zone('retic'), medulla: zone('medulla'),
  hormonesC: { text: "28 日周期のホルモンの量（説明用の形）：FSH、エストロゲン、今日の印。", facts: s => [['day', `${Math.min(Math.floor(M.dayAt(M.U(s, 'cycle'))) + 1, M.DAYS)}`]] },
  lhC: { text: "LH：高いエストロゲンが引き起こすサージが、排卵を起こす。", facts: () => [['ovulation', `約 ${M.OVULATE} 日目`]] },
  progC: { text: "プロゲステロン：排卵のあと、黄体から。", facts: () => [['keeps', "着床の準備ができた内膜"]] },
  ovaryC: { text: "卵巣：卵胞が育ち、排卵し、黄体になる。", facts: s => [['now', M.phase(M.dayAt(M.U(s, 'cycle')))]] },
  liningC: { text: "子宮の内膜：はがれ落ち、再生し、保たれる。", facts: s => [['now', M.phase(M.dayAt(M.U(s, 'cycle')))]] },
  eggF: { text: "卵（二次卵母細胞）。おおいの内側。", facts: () => [['chromosomes', `${M.CHROMO.gamete}`]] },
  spermF: { text: "卵にたどりつく精子。", facts: () => [["それぞれの染色体の数", `${M.CHROMO.gamete}`]] },
  zygoteF: { text: "受精卵と最初の分裂（卵割）。", facts: s => [['now', M.FERT[M.fertAt(M.U(s, 'fert'))]], ['chromosomes', `${M.CHROMO.zygote}`]] },
};
