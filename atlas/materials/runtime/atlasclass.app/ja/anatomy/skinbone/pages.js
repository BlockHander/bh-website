// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const part = s => M.BONE[M.cycle(s, 'longbone', M.BONE.length).k];
const layer = s => M.LAYERS[M.cycle(s, 'skin', 3).k];
const nine = k => M.NINES.find(r => r.key === k);

export const PAGES = [
  {
    kicker: "第2章", title: "皮膚、骨、関節", sub: "外皮系と骨格系",
    body: `
      <p class="lede">皮膚は体をおおい、骨格は体を支えます。どちらも生きている器官です。皮膚は表面を約 ${M.SKIN_WEEKS} 週間ごとに入れ替え、骨は一生を通して溶かされ、つくり直されます。</p>
      <p>図は、大腿骨や上腕骨のように、幅より長さが大きい<b>長管骨</b>です。骨幹を透かして描いています。</p>
      ${tbl(['part', "それは何か"], M.BONE.map(b => [b.name, b.does]))}
      <p>骨の役割は、体を支えることだけではありません。頭蓋骨や肋骨のように臓器を守り、筋肉のてことして働き、カルシウムとリン酸をたくわえ、黄色骨髄に脂肪をたくわえ、赤色骨髄で血液細胞をつくります（造血）。赤色骨髄は、寛骨、胸骨、椎骨、長管骨の両端の海綿骨にあります。</p>
      <p>この章は、皮膚とその層から始まります。次に、骨組織、骨の成長と再構築、骨格全体、そして骨と骨が出会う関節へと進みます。</p>`,
    cam: { target: [ST.longbone, 3.6, 0], az: -10, el: 14, dist: 42 }, lit: 'plate', look: {}, scene: 'longbone',
    fig: "長管骨",
  },
  {
    kicker: '2.1', title: "皮膚の層", sub: "表皮、真皮、皮下組織",
    body: `
      <p class="lede">毛、爪、腺をふくむ皮膚は外皮系とよばれ、体で最大の器官です。2つの層があり、それを固定する3つ目の層がその下にあります。</p>
      <ul>
        <li><b>表皮</b>は、角化した重層扁平上皮で、血管はありません。その細胞である<b>ケラチノサイト</b>（角化細胞）は、最も深い層で分裂して生まれ、表面に向かって押し上げられます。その途中で、丈夫なタンパク質ケラチンで満たされ、死んでいきます。図では、上昇して平たくなるようすを示します。</li>
        <li><b>真皮</b>は結合組織で、コラーゲン線維と弾性線維が豊富です。血管、神経、触覚の受容器、毛包、汗腺と皮脂腺があります。</li>
        <li><b>皮下組織</b>（皮下層）は皮膚そのものの下にあり、大部分が脂肪です。体温を保ち、エネルギーをたくわえ、皮膚を下の筋肉に固定します。</li>
      </ul>
      ${tbl(["層（上から下へ）", "そこにあるもの"], M.STRATA.map(x => [x.name, x.is]))}
      <p>体の大部分をおおう薄い皮膚には4つの層があります。手のひらと足の裏の厚い皮膚には、透明層が加わって5つの層があります。角質層は、約 ${M.SKIN_WEEKS} 週間ごとにはがれ落ち、入れ替わります。</p>`,
    cam: { target: [ST.skin, 3.6, 0], az: -24, el: 16, dist: 30 }, lit: 'epidermis', look: {}, scene: 'skin',
    fig: "皮膚の断面",
  },
  {
    kicker: '2.1', title: "皮膚の働きと、やけど", sub: "保護、体温、ビタミン D、9の法則",
    body: `
      <p class="lede">皮膚は、水分の喪失、微生物、紫外線を防ぐ壁です。同時に感覚器であり、体温を調節する主要な手段の1つでもあります。</p>
      <ul>
        <li><b>体温</b>：体が熱いとき、<b>エクリン汗腺</b>が汗を分泌し、汗は蒸発して熱をうばいます。真皮の血管は広がって熱を逃がします。寒いときは、血管は細くなります。</li>
        <li><b>メラニン</b>は、基底層のメラノサイトがつくり、紫外線を吸収して、分裂する細胞の DNA を守ります。肌の色は、メラノサイトの数ではなく、メラニンをどれだけつくるかで決まります。</li>
        <li><b>ビタミン D</b>：紫外線 B によって、皮膚の中のコレステロールをもとにした分子がビタミン D に変わります。体は、食べ物からカルシウムを吸収するのにビタミン D を必要とします。</li>
      </ul>
      ${tbl(['burn', 'reaches'], M.DEGREES.map(d => [d.name, d.reaches]))}
      <p>やけどの重症度は、深さと、体表面のどれだけをおおうかで決まります。後者は、患者がどれだけ体液を失うかを左右します。<b>9の法則</b>は、成人の面積を見積もる方法です。頭部と頸部が 9%、それぞれの腕が 9%、体幹の前面と背面が 18% ずつ、それぞれの脚が 18%、会陰部が 1% で、合計は ${M.NINES_TOTAL}% になります。</p>
      <p>図では、仮想の患者を部位ごとにやけどにしていきます。${M.CASE.map(k => `${nine(k).name.toLowerCase()} (${nine(k).pc}%)`).join(', ')}で、体の ${M.casePc(M.CASE.length)}% にあたります。</p>`,
    cam: { target: [ST.burns, 4.6, 0], az: -16, el: 8, dist: 30 }, lit: 'burned', look: {}, scene: 'burns',
    fig: "9の法則",
  },
  {
    kicker: '2.2', title: "骨組織", sub: "緻密骨と海綿骨、骨単位、骨の細胞",
    body: `
      <p class="lede">骨は、基質がかたくなった結合組織です。コラーゲン線維がしなやかさを、リン酸カルシウムの結晶（ヒドロキシアパタイト）がかたさを与えます。</p>
      <ul>
        <li><b>緻密骨</b>は密度が高く、すべての骨の外側の殻をつくります。その単位が<b>骨単位</b>（オステオン、ハバース系）です。<b>骨層板</b>とよばれる基質の輪が、血管と神経を通す<b>中心管</b>のまわりに重なっています。図では、1つを切り開いて見せます。</li>
        <li><b>海綿骨</b>は、長管骨の両端と、扁平骨の内部を満たします。力のかかる方向にそって並ぶ細い支柱（骨梁）の網目で、緻密骨より軽く、骨梁のあいだに赤色骨髄があります。</li>
      </ul>
      ${tbl(['cell', 'does'], M.CELLS.map(c => [c.name, c.does]))}
      <p>骨細胞は、骨層板のあいだの小さな空間（骨小腔）にあります。骨小管という細い通路で、たがいに、また中心管ともつながっているので、栄養分は、かたい骨の中を細胞から細胞へと伝わります。</p>`,
    cam: { target: [ST.osteon, 3.0, 0], az: -14, el: 24, dist: 36 }, lit: 'osteon', look: {}, scene: 'osteon',
    fig: "切り開いた骨単位",
  },
  {
    kicker: '2.2', title: "骨の成長と再構築", sub: "骨端板、破骨細胞と骨芽細胞、カルシウム",
    body: `
      <p class="lede">骨は完成することがありません。破骨細胞が古い骨を溶かし、骨芽細胞が新しい骨をつくることが、一生を通して続きます。そのため、骨格は自分で修復し、かかる負荷に合わせて変わります。</p>
      <p>図は、<b>再構築</b>の1サイクルを示します。破骨細胞（赤）が表面に穴を溶かし、カルシウムを血液に放出します。次に、骨芽細胞（青）がそこを新しい基質で満たし、基質はかたくなります。体重をかける運動は、つくる側にバランスを傾けます。だから、骨は使うと太くなり、寝たきりや宇宙では細くなるのです。</p>
      <p><b>長さの成長</b>は、<b>骨端板</b>で起こります。骨端板は、骨幹と両端のあいだにある軟骨の円盤です。軟骨は骨端の側で増え、骨幹の側で骨に置き換えられます。思春期のあと、軟骨は成長をやめ、骨端板は骨に置き換わり（骨端線）、骨はそれ以上伸びなくなります。骨の幅は、骨膜の下の骨芽細胞によって太くなります。</p>
      <p>骨は体のカルシウムの貯蔵庫でもあり、その約 ${M.CA_PC}% をたくわえています。2つのホルモンが骨からカルシウムを出し入れして、負のフィードバックで血中カルシウムを一定に保ちます。</p>
      <ul>
        <li>血中カルシウムが下がると、副甲状腺が<b>副甲状腺ホルモン（PTH）</b>を放出します。破骨細胞の働きが活発になり、カルシウムが骨から血液へ移ります。</li>
        <li>血中カルシウムが上がると、甲状腺が<b>カルシトニン</b>を放出します。破骨細胞の働きが遅くなり、カルシウムは骨にとどまります。</li>
      </ul>`,
    cam: { target: [ST.remodel, 2.8, 0], az: -10, el: 14, dist: 36 }, lit: 'osteoclast', look: {}, scene: 'remodel',
    fig: "骨が吸収され、つくり直される",
  },
  {
    kicker: '2.3', title: "骨格", sub: "軸骨格と付属肢骨格",
    body: `
      <p class="lede">成人の骨格は ${M.BONES.total} 個の骨からなり、2つの区分に分かれます。</p>
      <ul>
        <li><b>軸骨格</b>（赤）は ${M.BONES.axial} 個の骨で、体の中心の軸です。頭部と体幹を支え、脳、脊髄、胸部の臓器を守ります。</li>
        <li><b>付属肢骨格</b>（青）は ${M.BONES.appendicular} 個の骨で、四肢と、それをつなぐ<b>帯</b>からなります。腕には上肢帯（鎖骨と肩甲骨）、脚には下肢帯（左右の寛骨）があります。</li>
      </ul>
      ${tbl(['axial', 'bones'], M.AXIAL)}
      ${tbl(['appendicular', 'bones'], M.APPEND)}
      <p>骨は形でも分けられます。<b>長骨</b>（大腿骨、指骨）、<b>短骨</b>（手首の手根骨）、<b>扁平骨</b>（胸骨、頭蓋冠、肋骨）、<b>不規則骨</b>（椎骨）、そして腱の中にできる<b>種子骨</b>（膝蓋骨）です。</p>
      <p>新生児は、成人より、分かれている骨の数が多くなっています。頭蓋骨や仙骨など、いくつかの骨は成長のあいだに合わさります。</p>`,
    cam: { target: [ST.skeleton, 5.2, 0], az: -18, el: 8, dist: 26 }, lit: 'axial', look: {}, scene: 'skeleton',
    fig: "軸骨格と付属肢骨格",
  },
  {
    kicker: '2.4', title: "関節", sub: "線維性、軟骨性、滑膜性。滑膜性関節の種類",
    body: `
      <p class="lede">関節は、2つの骨が出会うところです。関節は、骨を結びつけているものによって分類され、それがおもに、どれだけ動けるかを決めます。</p>
      ${tbl(["構造による分類", "骨を結びつけるもの", 'movement', 'example'], M.JOINTS.map(j => [j.name, j.bound, j.moves, j.ex]))}
      <p>四肢の関節の多くは<b>滑膜性</b>で、図では、膝のような蝶番関節を曲げて見せます。骨の端は、なめらかな<b>関節軟骨</b>におおわれています。<b>関節包</b>がそれを包み、その内側の滑膜が<b>滑液</b>（青）を分泌して、関節をなめらかにし、軟骨に栄養を与えます。<b>靭帯</b>は骨と骨をつなぎ、関節を安定させます。</p>
      ${tbl(["滑膜性関節", "動く方向", 'example'], M.SYNOVIAL)}
      <p>動きは、反対の組になっています。<b>屈曲</b>は関節の角度を小さくし、<b>伸展</b>は大きくします。<b>外転</b>は四肢を正中線から遠ざけ、<b>内転</b>は近づけます。<b>回旋</b>は骨を自分自身の軸のまわりに回します。</p>`,
    cam: { target: [ST.joints, 4.4, 0], az: -64, el: 10, dist: 26 }, lit: 'fluid', look: {}, scene: 'joints',
    fig: "曲がる蝶番関節",
  },
];

const bonePart = k => ({ text: `${M.BONE.find(b => b.key === k).name}: ${M.BONE.find(b => b.key === k).does}.`, facts: s => [["現在点灯中", part(s).name]] });
const lay = k => ({ text: `${M.LAYERS.find(l => l.key === k).name}: ${M.LAYERS.find(l => l.key === k).is}.`, facts: s => [["現在点灯中", layer(s).name]] });
const cell = k => ({ text: `${M.CELLS.find(c => c.key === k).name}: ${M.CELLS.find(c => c.key === k).does}.`, facts: s => [['now', M.remStep(M.U(s, 'remodel'))]] });
export const PLATES = {
  diaphysis: bonePart('diaphysis'), epiphysis: bonePart('epiphysis'), plate: bonePart('plate'), cavity: bonePart('cavity'), cartilage: bonePart('cartilage'), periosteum: bonePart('periosteum'),
  epidermis: lay('epidermis'), dermis: lay('dermis'), hypodermis: lay('hypodermis'),
  appendages: { text: "真皮には、毛包、毛を立てる立毛筋、血管、触覚の受容器があります。", facts: () => [["皮脂腺", "皮脂腺。毛包に開く"]] },
  sweat: { text: "エクリン汗腺：真皮にあるコイル状の部分と、表面へつづく導管。汗が蒸発して、皮膚を冷やします。", facts: () => [["制御するのは", "視床下部が、交感神経を通して"]] },
  body9: { text: "9の法則で区分した成人。", facts: () => M.NINES.map(r => [r.name.toLowerCase(), `${r.pc}%`]) },
  burned: { text: "仮想の患者のやけどの部位を、合計したもの。", facts: () => [...M.CASE.map(k => [nine(k).name.toLowerCase(), `${nine(k).pc}%`]), ['total', `${M.casePc(M.CASE.length)}%`]] },
  osteon: { text: "骨単位：中心管のまわりの同心円状の骨層板。輪が見えるように切り開いています。", facts: () => [["描いた骨層板", M.LAMELLAE], ["使われるもの", "緻密骨"]] },
  canal: { text: "中心管：骨単位の長さ方向に走る血管と神経。", facts: () => [["つなぐ言葉", "貫通管（横向きに走る）"]] },
  osteocyte: cell('osteocyte'), osteoclast: cell('osteoclast'), osteoblast: cell('osteoblast'),
  flow: { text: "中心管を流れる血液。", facts: () => [["骨細胞に届く", "骨小管を通って"]] },
  surface: { text: "再構築されている骨の表面：古い骨が溶かされ、新しい骨（青）がつくられる。", facts: s => [['now', M.remStep(M.U(s, 'remodel'))]] },
  calcium: { text: "骨吸収で放出されたカルシウムイオンは血液に入ります。血中カルシウムが低いと、PTH がこれを速めます。", facts: () => [["骨がたくわえる量", `体のカルシウムの約 ${M.CA_PC}%`]] },
  axial: { text: `軸骨格：${M.BONES.axial} 個の骨。`, facts: () => M.AXIAL.map(([a, b]) => [a, b]) },
  appendicular: { text: `付属肢骨格：${M.BONES.appendicular} 個の骨。`, facts: () => M.APPEND.map(([a, b]) => [a, b]) },
  femurJ: { text: "関節の上側の骨。", facts: () => [["終わるところ", "軟骨におおわれた顆"]] },
  tibiaJ: { text: "下側の骨：蝶番を軸に振れる。", facts: s => [['flexion', `${Math.round(M.flexAt(M.U(s, 'joints')))}°`]] },
  cartilageJ: { text: "関節軟骨：血管のない、なめらかな硝子軟骨。滑液から栄養を受ける。", facts: () => [["すり減る病気", 'osteoarthritis']] },
  capsule: { text: "関節包：外側の線維層と、内側の滑膜。", facts: () => [['encloses', "関節腔"]] },
  fluid: { text: "滑液：薄くすべりやすい膜で、軟骨の面をなめらかに動かす。", facts: () => [["分泌する器官：", "滑膜"]] },
  ligament: { text: "靭帯は骨と骨をつなぎ、関節が間違った方向に動くのを防ぐ。", facts: () => [["これに対して腱は", "筋肉を骨に結びつける"]] },
};
