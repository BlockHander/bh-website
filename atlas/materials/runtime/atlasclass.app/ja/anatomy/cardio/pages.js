// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const pathNow = s => M.PATH[M.cycle(s, 'flow', M.PATH.length).k];
const aboNow = s => M.ABO[M.cycle(s, 'abo', M.ABO.length).k];
const condNow = s => { const k = M.condAt(M.clk(s, 'ecg') % (2 * M.BEAT)); return k < 0 ? "なし：拍動と拍動のあいだ" : M.COND[k].name; };
const receives = r => M.ABO.filter(d => M.canGive(d, r)).map(d => d.type).join(', ');

export const PAGES = [
  {
    kicker: "第6章", title: "血液、心臓、血管", sub: "血液、ポンプとしての心臓、血管と血圧、リンパと免疫",
    body: `
      <p class="lede">血液は、液体の基質をもつ結合組織です。酸素、栄養分、ホルモン、老廃物、熱を運び、体を守り、血液凝固で自分の傷口をふさぎます。</p>
      <p>血液の入った試験管を遠心すると、血液は分かれます。図はその結果を示しています。</p>
      <ul>
        <li><b>血しょう</b>が上にあり、体積の約 ${M.SPUN.plasma}% です。</li>
        <li>白血球と血小板でできた薄い<b>バフィーコート</b>が、${M.SPUN.buffy}% 未満です。</li>
        <li><b>赤血球</b>が下にあり、約 ${M.SPUN.rbc}% です。この割合が<b>ヘマトクリット</b>です。</li>
      </ul>
      ${tbl(["血しょうの部分", 'what', 'role'], M.PLASMA)}
      ${tbl(["有形成分", "人数", 'role'], M.CELLS)}
      <p>すべての有形成分は、赤色骨髄の幹細胞からつくられます（<b>造血</b>）。この章では、血液を追っていきます。血液の細胞、血液型、血液を送り出す心臓、血液を運ぶ血管、そしてもれ出たものをもどすリンパ系です。</p>`,
    cam: { target: [ST.blood, 4.6, 0], az: -10, el: 6, dist: 34 }, lit: 'rbcLayer', look: {}, scene: 'blood',
    fig: "遠心分離した血液",
  },
  {
    kicker: '6.1', title: "赤血球とヘモグロビン", sub: "血液が酸素を運ぶしくみ",
    body: `
      <p class="lede">赤血球は、ヘモグロビンの入った袋です。成熟した赤血球には核もミトコンドリアもありません。その分ヘモグロビンをたくさん入れられ、運んでいる O₂ を自分では少しも使いません。</p>
      <p>1個の<b>ヘモグロビン</b>分子には、${M.RBC.hemes}本のタンパク質の鎖があり、それぞれが鉄原子をもつ<b>ヘム</b>を抱えています。鉄原子は O₂ を1個結合するので、1個のヘモグロビンは最大 ${M.RBC.hemes} 個の O₂ を運べます。O₂ の多い肺ではヘモグロビンが O₂ を受け取り、O₂ の少ない組織では手放します。図では、1個の細胞が行ったり来たりします。</p>
      <p>細胞の<b>両凹円盤</b>の形は、ガス交換のための広い表面をつくり、自分より細い毛細血管でも折りたたまれて通りぬけられるようにします。赤血球の寿命は最大 ${M.RBC.life} 日です。そのあと、脾臓や肝臓のマクロファージが赤血球を分解し、鉄を再利用して、ヘムを<b>ビリルビン</b>に変えます。ビリルビンは肝臓から胆汁に排出されます。</p>
      <p>赤血球の生産は、<b>エリスロポエチン（EPO）</b>で調節されます。これは腎臓から出るホルモンで、高地などで血液中の O₂ が少ないときに放出されます。赤血球やヘモグロビンが少なすぎる状態が<b>貧血</b>です。</p>`,
    cam: { target: [ST.rbc, 4.8, 0], az: -6, el: 8, dist: 36 }, lit: 'rbcCell', look: {}, scene: 'rbc',
    fig: "O₂ の受け取りと放出",
  },
  {
    kicker: '6.2', title: "血液型", sub: "ABO 式と Rh 式",
    body: `
      <p class="lede">赤血球は表面に分子をもっていて、これを<b>抗原</b>といいます。抗原は人によって違います。輸血で、受け取る人にない抗原をもつ細胞が入ると、その人の抗体が細胞に結合して、細胞が凝集（くっつきあう）し、破裂します。</p>
      ${tbl(['type', "赤血球の抗原", "血しょうの抗体", "赤血球を受け取れる型"], M.ABO.map(t => [t.type, t.antigens.join(' and ') || 'none', t.antibodies, receives(t)]))}
      <p>ルールは、提供する人の赤血球が、受け取る人にない抗原をもたないことです。だから O 型（A 抗原も B 抗原もない）は、だれにでも赤血球を与えられる<b>万能供血者</b>で、AB 型（抗 A も抗 B もない）は、だれからでも受け取れる<b>万能受血者</b>です。図では、各型が順に光ります。</p>
      <p><b>Rh 式</b>は、抗原（D）をもう1つ加えます。Rh 陽性の人はそれをもち、Rh 陰性の人はもちません。抗 A や抗 B と違って、抗 Rh 抗体は、Rh 陰性の母親が Rh 陽性の赤ちゃんを妊娠したときのように、接触したあとにはじめてできます。その後に Rh 陽性の妊娠をすると、赤ちゃんが攻撃されることがあります（新生児溶血性疾患）。母親に注射をすれば、これは防げます。</p>`,
    cam: { target: [ST.abo, 4.6, 0], az: -6, el: 6, dist: 40 }, lit: 'typeA', look: {}, scene: 'abo',
    fig: "A、B、AB、O",
  },
  {
    kicker: '6.3', title: "心臓と血液の通り道", sub: "4つの部屋、4つの弁、2つの循環",
    body: `
      <p class="lede">心臓は、2つのポンプが並んだものです。右側は血液を肺へ送り、左側は血液を体のほかの部分へ送ります。</p>
      <ol>${M.PATH.map(p => `<li><b>${p.name}:</b> ${p.say}.</li>`).join('')}</ol>
      <p>弁が、血液の流れを一方向に保ちます。心房と心室のあいだには<b>三尖弁</b>と<b>僧帽弁</b>（二尖弁）が、血液が心室から出ていくところには<b>肺動脈弁</b>と<b>大動脈弁</b>の半月弁があります。弁が閉じるときに心音が出ます。「ドッ」（房室弁）と「クッ」（半月弁）です。</p>
      <p><b>肺循環</b>は短く、圧力が低い循環です。<b>体循環</b>はすべての器官に届くので、左心室の壁はずっと厚くなっています。どちらの側も、1拍ごとに同じ量を送り出します。心筋自身には<b>冠動脈</b>が血液を送ります。冠動脈がふさがると、壁の一部が血液不足になります。これが心臓発作（心筋梗塞）です。</p>
      <p>図では、2つの循環を回る血液を追います。O₂ の少ない所は青、豊富な所は赤で、通る場所が順に光ります。図は正面から描かれているので、心臓の右側があなたの左側にあります。</p>`,
    cam: { target: [ST.flow, 4.6, 0], az: -8, el: 6, dist: 46 }, lit: 'lv', look: {}, scene: 'flow',
    fig: "2つの循環",
  },
  {
    kicker: '6.4', title: "心拍と心電図", sub: "刺激伝導系",
    body: `
      <p class="lede">心筋は自分で拍動します。特別な細胞がリズムをつくり、信号を順番に広げるので、心房が心室より先に収縮します。</p>
      ${tbl(['part', 'does'], M.COND.map(c => [c.name, c.say]))}
      <p>洞房結節は、単独では1分間に ${M.SA[0]}–${M.SA[1]} 回興奮します。安静時は、副交感神経である迷走神経がそれを約 ${M.HR} に遅くします。房室結節での約 ${M.AV_MS} ms の遅れが、心房が空になりきる時間をつくります。</p>
      <p><b>心電図（ECG）</b>は、これらの信号を皮膚の上から記録します。</p>
      <ul>
        <li><b>P 波：</b>心房が脱分極する（そのあと収縮する）。</li>
        <li><b>QRS 波：</b>心室が脱分極する（そのあと収縮する）。心房の再分極も同時に起こり、QRS 波の中に隠れている。</li>
        <li><b>T 波：</b>心室が再分極する。</li>
      </ul>
      <p>図では、記録（説明用の形、1分間に ${M.HR} 拍）が対応する波を描くにつれて、刺激伝導系の各部分が光ります。</p>`,
    cam: { target: [ST.ecg, 6.2, 0], az: -6, el: 4, dist: 38 }, lit: 'sa', look: {}, scene: 'ecg',
    fig: "信号と記録",
  },
  {
    kicker: '6.5', title: "心周期と心拍出量", sub: "収縮期、拡張期、そして心臓が送り出す量",
    body: `
      <p class="lede">1回の拍動、つまり収縮（<b>収縮期</b>）と弛緩（<b>拡張期</b>）が、1回の心周期です。1分間に ${M.HR} 拍なら、その長さは 60/${M.HR} s = ${M.CC_MS} ms です。</p>
      <ul>
        <li><b>心房収縮期</b>は約 ${M.CC.atrial} ms：心房が心室に血液を足します。</li>
        <li><b>心室収縮期</b>は約 ${M.CC.vsys} ms：心室が収縮し、房室弁が閉じ、半月弁が開いて、血液が送り出されます。</li>
        <li><b>拡張期</b>は約 ${M.CC.diast} ms：部屋がゆるんで満たされます。血液が入るのは、ほとんどがここで、受動的に起こります。</li>
      </ul>
      <p>左心室は約 ${M.EDV} mL まで満たされ（<b>拡張末期容積</b>）、約 ${M.SV} mL を送り出します。これが<b>一回拍出量</b>で、約 ${M.ESV} mL が残ります。図では、1回の周期のあいだの容積を描きます（説明用のタイミング）。</p>
      <p><b>心拍出量</b>は、1分間に送り出される量です。</p>
      <p class="eq">CO = HR × SV = ${M.HR} 拍/分 × ${M.SV} mL = ${M.HR * M.SV} mL/分 ≈ ${M.CO} L/分</p>
      <p>これは、1分間に血液の全量とほぼ同じです。運動すると、数倍に増やせます。心拍数（交感神経、エピネフリン）と一回拍出量（収縮が強まる。血液がより多く入る：<b>フランク・スターリング</b>の機構）の両方を増やすからです。</p>`,
    cam: { target: [ST.cycle, 5.8, 0], az: -6, el: 4, dist: 38 }, lit: 'lvVol', look: {}, scene: 'cycle',
    fig: "満たされて、空になる",
  },
  {
    kicker: '6.6', title: "血管と血圧", sub: "動脈、毛細血管、静脈。収縮期血圧、拡張期血圧、平均血圧",
    body: `
      <p class="lede">動脈は血液を心臓から運び出し、静脈は心臓へ運びもどします。そのあいだの毛細血管で、組織との物質交換が行われます。</p>
      ${tbl(['vessel', 'wall', 'job'], M.VESSELS)}
      <p><b>血圧</b>は、血液が血管の壁に及ぼす力です。太い動脈では拍動のたびに上下します。成人の正常値は <b>${M.BP.sys}/${M.BP.dia} mm Hg</b> で、収縮期血圧 / 拡張期血圧です。血流を動かす平均値は<b>平均動脈圧</b>です。</p>
      <p class="eq">MAP = 拡張期血圧 + (収縮期血圧 − 拡張期血圧)/3 = ${M.BP.dia} + (${M.BP.sys} − ${M.BP.dia})/3 ≈ ${Math.round(M.MAP)} mm Hg</p>
      <p>（心臓は拡張期のほうが長いので、拡張期の値の重みが大きくなります。）圧力は循環にそって少しずつ下がり、<b>細動脈</b>で最も急に下がります。細動脈の筋肉の壁が、各器官に行く血液の量を決めます。静脈では圧力が低いので、静脈は、弁と、まわりの骨格筋が押すことに頼って血液をもどします。図では、体循環にそった圧力（説明用の形）を、拍動のたびに脈打つ形で描きます。</p>
      <p>血圧が長く高いこと（<b>高血圧</b>）は、心臓に負担をかけ、血管を傷めます。症状がないことも多くあります。</p>`,
    cam: { target: [ST.bp, 5.6, 0], az: -6, el: 4, dist: 40 }, lit: 'pressure', look: {}, scene: 'bp',
    fig: "途中の圧力",
  },
  {
    kicker: '6.7', title: "リンパと免疫", sub: "リンパ系、自然免疫と獲得免疫",
    body: `
      <p class="lede">毛細血管では、もどってくる量より少し多い液体がもれ出ます。<b>リンパ系</b>はその液体を集めます。この液体を<b>リンパ</b>といい、心臓の近くの静脈で血液にもどします。</p>
      <p>途中で、リンパは<b>リンパ節</b>を通り、ろ過されます。リンパ節のリンパ球は、リンパが運んできた病原体に出会います。感染のとき、リンパ節がはれるのはこのためです。ほかのリンパ器官には、<b>脾臓</b>（血液をろ過し、古い赤血球を取り除く）、<b>胸腺</b>（T 細胞が成熟する）、赤色骨髄（すべての血球がつくられる）があります。</p>
      ${tbl(['defense', 'what', 'how'], M.DEFENSE)}
      <p>自然免疫による防御は、数分から数時間で反応し、毎回同じようにはたらきます。獲得免疫の反応は、初回には数日かかりますが、特異的で、<b>記憶細胞</b>を残すので、2回目の接触には素早く強く対応します。<b>ワクチン</b>はこれを利用します。害のない形の抗原が、獲得免疫系を前もって鍛えるのです。</p>`,
    cam: { target: [ST.lymph - 0.6, 4.6, 0], az: -6, el: 8, dist: 46 }, lit: 'node', look: {}, scene: 'lymph',
    fig: "血液にもどる液体",
  },
];

const step = k => ({ text: `${M.PATH.find(p => p.key === k).name}: ${M.PATH.find(p => p.key === k).say}.`, facts: s => [["現在点灯中", pathNow(s).name]] });
const cond = k => ({ text: `${M.COND.find(c => c.key === k).name}: ${M.COND.find(c => c.key === k).say}.`, facts: s => [["今はたらいている", condNow(s)]] });
const typ = t => ({ text: `${t.type}型：抗原 ${t.antigens.join(' and ') || 'none'}、血しょうの抗体 ${t.antibodies}。`, facts: () => [["受け取れる型", receives(t)]] });
export const PLATES = {
  tube: { text: "遠心したあとの血液の試験管。", facts: () => [['plasma', `${M.SPUN.plasma}%`], ["バフィーコート", `${M.SPUN.buffy}%未満`], ["赤血球", `${M.SPUN.rbc}%`]] },
  rbcLayer: { text: "つまった赤血球：ヘマトクリット。", facts: () => [['hematocrit', `約 ${M.SPUN.rbc}%`]] },
  buffy: { text: "バフィーコート：白血球と血小板。", facts: () => [["白血球", "1 µL あたり 5000–10,000 個"]] },
  plasma: { text: "血しょう：ほとんどが水で、タンパク質と溶けた溶質を含む。", facts: () => M.PLASMA.map(p => [p[0], p[1]]) },
  lungSide: { text: "肺の肺胞。O₂ が多い。", facts: () => [['hemoglobin', "O₂ を受け取る"]] },
  tissueSide: { text: "体の組織。O₂ が少ない。", facts: () => [['hemoglobin', "O₂ を放出する"]] },
  rbcCell: { text: "赤血球：核のない両凹円盤。", facts: () => [['lives', `最長${M.RBC.life}日`], ["調節するもの", "エリスロポエチン（EPO）"]] },
  hb: { text: "ヘモグロビンのヘム。それぞれが鉄原子をもつ。", facts: () => [["ヘモグロビン1個あたりの O₂", `${M.RBC.hemes}まで`]] },
  o2: { text: "ヘモグロビンに結合した酸素。", facts: s => [["今うまっている結合部位", `${Math.round(M.loadAt(M.U(s, 'rbc')) * M.RBC.hemes)} of ${M.RBC.hemes}`]] },
  typeA: typ(M.ABO[0]), typeB: typ(M.ABO[1]), typeAB: typ(M.ABO[2]), typeO: typ(M.ABO[3]),
  antibodies: { text: "各型が血しょうにもつ抗体：自分にない抗原に対するもの。", facts: s => [["光っている型", aboNow(s).type]] },
  ra: step('ra'), rv: step('rv'), lungs: step('lungs'), la: step('la'), lv: step('lv'), bodyH: step('bodyH'),
  bloodFlow: { text: "2つの循環を回る血液：O₂ の少ない所は青、豊富な所は赤。", facts: s => [["現在点灯中", pathNow(s).name]] },
  heartC: { text: "心臓。透かして描いている。", facts: () => [["安静時の回数", `1分間に約 ${M.HR} 拍`]] },
  sa: cond('sa'), av: cond('av'), his: cond('his'), purk: cond('purk'),
  ecgTrace: { text: "心電図：P 波、QRS 波、T 波（説明用の形）。", facts: s => [['now', M.ecgSay(M.clk(s, 'ecg') % (2 * M.BEAT))]] },
  lvVol: { text: "1回の周期のあいだの左心室の容積（説明用のタイミング）。", facts: () => [['end-diastolic', `約 ${M.EDV} mL`], ["一回拍出量", `約 ${M.SV} mL`], ['end-systolic', `約 ${M.ESV} mL`]] },
  phases: { text: "800 ms の周期の3つの時期。", facts: () => [["心房収縮期", `${M.CC.atrial} ms`], ["心室収縮期", `${M.CC.vsys} ms`], ['diastole', `${M.CC.diast} ms`]] },
  heartV: { text: "容積に合わせてふくらみ、ちぢむ心室。", facts: () => [["心拍出量", `${M.HR} × ${M.SV} mL ≈ ${M.CO} L/分`]] },
  artery: { text: `動脈：${M.VESSELS[0][1]}。`, facts: () => [['job', M.VESSELS[0][2]]] },
  capillary: { text: `毛細血管：${M.VESSELS[1][1]}。`, facts: () => [['job', M.VESSELS[1][2]]] },
  vein: { text: `静脈：${M.VESSELS[2][1]}。`, facts: () => [['job', M.VESSELS[2][2]]] },
  pressure: { text: "体循環にそった圧力（説明用の形）：動脈で脈打ち、細動脈で最も大きく下がる。", facts: () => [['normal', `${M.BP.sys}/${M.BP.dia} mm Hg`]] },
  mapLine: { text: "平均動脈圧。", facts: () => [['MAP', `${Math.round(M.MAP)} mm Hg`]] },
  capBed: { text: "毛細血管：もどる量より多い液体がもれ出る。", facts: () => [["もれ出た液体", "リンパとして集められる"]] },
  lymphVessel: { text: "弁をもつリンパ管。リンパを心臓へ向けて運ぶ。", facts: () => [["注ぎこむ先", "心臓の近くの静脈"]] },
  node: { text: "リンパ節。リンパをろ過する。", facts: () => [['swells', "感染のとき"]] },
  lymphocytes: { text: "リンパ節の中のリンパ球：B 細胞と T 細胞。", facts: () => [["B 細胞", 'antibodies'], ["T 細胞", "調整する。感染した細胞を殺す"]] },
  veinL: { text: "心臓の近くの静脈。リンパが血液にもどる場所。", facts: () => [['vein', 'subclavian']] },
};
