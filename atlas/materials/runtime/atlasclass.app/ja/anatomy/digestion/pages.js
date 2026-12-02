// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const org = k => M.ORGANS.find(o => o.key === k);
const orgNow = s => M.ORGANS[M.cycle(s, 'tract', M.ORGANS.length).k];
const sp = k => M.SPLIT.find(p => p.key === k);
const dc = k => M.DUCTS.find(d => d.key === k);
const at = k => M.ATP.find(a => a.key === k);
const mk = M.MEAL, kc = M.KCAL;

export const PAGES = [
  {
    kicker: "第8章", title: "消化と代謝", sub: "消化管、化学的消化、吸収、そして細胞が食べ物からエネルギーを得るしくみ",
    body: `
      <p class="lede">食べ物は、細胞膜を通れない大きな分子でできています。消化はそれを、血液に吸収できる小さな分子に分解します。そして代謝が、それをエネルギーと材料に変えます。</p>
      <p><b>消化管</b>は、口から肛門まで続く1本の長い管です。<b>付属器官</b>（歯、舌、唾液腺、肝臓、胆のう、膵臓）は消化を助けますが、食べ物はそこを通りません。図では、それぞれが順に光ります。</p>
      ${tbl(['organ', 'does'], M.ORGANS.map(o => [o.name, o.does]))}
      <p>その途中で、消化系は6つの過程を行います。<b>摂取</b>、<b>推進</b>（飲み込み、蠕動運動）、<b>機械的消化</b>（かむこと、かくはん）、<b>化学的消化</b>（酵素）、<b>吸収</b>、そして<b>排便</b>です。大腸では水が吸収され、膨大な数の細菌が、残った食物繊維を発酵させて、いくつかのビタミン（ビタミン K と一部のビタミン B）をつくります。</p>`,
    cam: { target: [ST.tract, 6.2, 0], az: -10, el: 6, dist: 22 }, lit: 'stomach', look: {}, scene: 'tract',
    fig: "消化系",
  },
  {
    kicker: '8.1', title: "口、食道、胃", sub: "かむ、飲み込む、蠕動運動、酸",
    body: `
      <p class="lede">口の中では、かむことで食べ物がちぎられ、だ液が食べ物をしめらせてデンプンの消化を始め、やわらかい塊の<b>食塊</b>ができます。</p>
      <p>飲み込むと、食塊は咽頭へ押されます。喉頭蓋が喉頭にかぶさるので、食べ物は気道ではなく<b>食道</b>を下ります。そのあとは<b>蠕動運動</b>が引き継ぎます。食塊のうしろで筋肉の輪が収縮し、前では弛緩して、その波が下へ進みます。落ちるのではなく絞るので、横になっていても、さかさまでも飲み込めます。図では、1つの波が動きます。</p>
      <p><b>胃</b>は食べ物をためて、胃液でかき混ぜます。</p>
      <ul>
        <li><b>塩酸</b>は、内容物を pH ${M.PH[0]}–${M.PH[1]} のきわめて酸性にします。ほとんどの微生物を殺し、タンパク質をほどきます。</li>
        <li><b>ペプシン</b>は、不活性なペプシノーゲンとしてつくられ、酸で活性化されて、タンパク質の消化を始めます。</li>
        <li>厚い<b>粘液</b>の層が、胃の壁を自分の酸から守ります。これが破れると潰瘍ができます（ピロリ菌 <i>H. pylori</i> が関係することが多い）。</li>
      </ul>
      <p>できあがったどろどろの<b>キームス</b>（糜粥）は、幽門括約筋を通って、少しずつ小腸に送り出されます。</p>`,
    cam: { target: [ST.esoph, 5.0, 0], az: -10, el: 6, dist: 32 }, lit: 'squeeze', look: {}, scene: 'esoph',
    fig: "蠕動運動",
  },
  {
    kicker: '8.2', title: "化学的消化", sub: "酵素が重合体を単量体に分ける",
    body: `
      <p class="lede">どの栄養素も、小さな単位がつながった重合体です。消化酵素は、単位と単位のあいだの結合を切り、そのたびに水分子を1つ加えます。これが<b>加水分解</b>です。</p>
      ${tbl(['nutrient', "分解されて", 'enzymes', 'where'], M.SPLIT.map(p => [p.name, p.into, p.enzyme, p.where]))}
      <p>それぞれの酵素は、鍵が1つの鍵穴に合うように、1種類の結合にだけ合います。だから、1回の食事を消化するには、いくつもの場所で、何種類もの酵素が必要なのです。図では、各重合体が順に切られます。</p>
      <p>脂肪は特別です。水と混ざらないので、かたまりになります。肝臓がつくる<b>胆汁</b>は、これを小さな粒にします（<b>乳化</b>）。これでリパーゼがはたらく表面積がずっと広がります。胆汁には酵素がなく、食器用洗剤のようにはたらきます。</p>
      <p>炭水化物とタンパク質の消化の最後の段階は、小腸の表面で、細胞の<b>刷子縁酵素</b>によって行われます。乳糖不耐症の人は、その1つであるラクターゼが足りません。</p>`,
    cam: { target: [ST.enzymes, 5.4, 0], az: -6, el: 6, dist: 30 }, lit: 'carb', look: {}, scene: 'enzymes',
    fig: "鎖を切る",
  },
  {
    kicker: '8.3', title: "小腸での吸収", sub: "ひだ、絨毛、微絨毛",
    body: `
      <p class="lede">吸収のほとんどすべては小腸で行われます。生きている人では長さ約 ${M.SI.m} m（${M.SI.ft} ft）です。いちばん大切なのは、その表面積です。</p>
      <p>3段階の折りたたみが、その表面積を何倍にもします。</p>
      <ul>
        <li>壁そのものの<b>輪状ひだ</b>。</li>
        <li>ひだをおおう、高さ約1ミリの指のような突起の<b>絨毛</b>。</li>
        <li>吸収する細胞1つ1つにある、「刷子縁」の<b>微絨毛</b>。</li>
      </ul>
      <p>これらが合わさって、吸収する面積は ${M.SI.fold} 倍以上、約 ${M.SI.area} m² になります。</p>
      <p>絨毛には、毛細血管網と、中心にあるリンパ毛細管の<b>乳び管</b>があります。糖、アミノ酸、水、無機塩類は、血液の毛細血管に入り、<b>肝門脈</b>を通ってまず肝臓へ行き、そこで処理され、たくわえられます。脂肪は<b>カイロミクロン</b>に包まれて乳び管に入り、リンパ系を通って、あとで血液に届きます。図では、両方の経路を示します。</p>
      <p><b>セリアック病</b>では、グルテンに対する免疫反応が絨毛を平らにし、吸収が大きく落ちます。</p>`,
    cam: { target: [ST.villi, 4.6, 0], az: -8, el: 10, dist: 38 }, lit: 'villus', look: {}, scene: 'villi',
    fig: "絨毛の森",
  },
  {
    kicker: '8.4', title: "肝臓、胆のう、膵臓", sub: "十二指腸に注ぐもの",
    body: `
      <p class="lede">小腸の最初の部分の<b>十二指腸</b>は、3つのものを同時に受け取ります。胃からの酸性のキームス、胆汁、そして膵液です。</p>
      ${tbl(['', 'from', 'does'], M.DUCTS.map(d => [d.name, d.from, d.does]))}
      <p>膵臓からの炭酸水素イオンは、酵素と同じくらい大切です。腸の酵素は中性に近い pH でいちばんよくはたらき、十二指腸の内壁には、胃のような酸に対する守りがないからです。</p>
      <p><b>肝臓</b>は胆汁をつくるだけではありません。体の化学工場です。グリコーゲン、ビタミン、鉄をたくわえ、アルブミンやフィブリノーゲンなどの血しょうタンパク質をつくり、タンパク質の分解でできたアンモニアを<b>尿素</b>に変え、薬物やアルコールを解毒します。腸からの栄養分に富んだ血液は、肝門脈を通ってまず肝臓に届きます。</p>
      <p>図では、胆汁（青）、膵液（赤）、キームス（暗い色）が十二指腸に流れこむにつれて、それぞれの出どころが順に光ります。</p>`,
    cam: { target: [ST.ducts - 0.4, 5.2, 0], az: -8, el: 6, dist: 42 }, lit: 'bile', look: {}, scene: 'ducts',
    fig: "十二指腸へ",
  },
  {
    kicker: '8.5', title: "細胞呼吸", sub: "グルコースを ATP に変える",
    body: `
      <p class="lede">吸収されたグルコースは、細胞のおもな燃料です。細胞呼吸は、そのエネルギーを少しずつ取り出し、細胞のエネルギーの通貨である <b>ATP</b> にたくわえます。</p>
      <p class="eq">グルコース + 6 O₂ → 6 CO₂ + 6 H₂O + ATP（と熱）</p>
      ${tbl(['stage', 'where', "グルコースあたりの ATP", "O₂ が必要"], M.ATP.map(a => [a.name, a.where, a.n, a.o2]))}
      <p>全部で、好気呼吸はグルコース1分子あたり、正味で約 ${at('glyc').n} + ${at('krebs').n} + ${at('etc').n} = ${M.ATP_TOTAL} ATP をつくります。そのほとんどは、O₂ を必要とする電子伝達系からです。O₂ がないと、細胞は解糖系だけに頼り、グルコース1分子あたり ${at('glyc').n} ATP で、ピルビン酸を乳酸に変えます。短距離走のときに、筋肉がすばやく ATP をつくるのは、このためです。</p>
      <p>脂肪とタンパク質も、同じ経路に入ります。脂肪酸は炭素2個の断片に切られてクエン酸回路に入り、アミノ酸は、窒素が取り除かれたあと（尿素になる）、いくつかの点で入ります。図では、段階ごとに ATP が埋まっていきます。</p>`,
    cam: { target: [ST.atp - 1, 3.6, 0], az: -6, el: 6, dist: 36 }, lit: 'etc', look: {}, scene: 'atp',
    fig: "1分子のグルコースからの ATP",
  },
  {
    kicker: '8.6', title: "エネルギーと栄養", sub: "カロリー、代謝率、そしてバランス",
    body: `
      <p class="lede">食べ物のエネルギーは、キロカロリー（kcal）ではかります。食品表示の「カロリー」のことです。炭水化物とタンパク質は1グラムあたり約 ${kc.carb} kcal、脂肪は約 ${kc.fat} kcal で、2倍以上です。</p>
      <p>炭水化物 ${mk.carb} g、タンパク質 ${mk.prot} g、脂肪 ${mk.fat} g の例の食事（仮のもの）では次のようになります。</p>
      <p class="eq">${mk.carb} × ${kc.carb} + ${mk.prot} × ${kc.prot} + ${mk.fat} × ${kc.fat} = ${mk.carb * kc.carb} + ${mk.prot * kc.prot} + ${mk.fat * kc.fat} = ${M.mealKcal(mk)} kcal</p>
      <p>図では、その合計を組み立てます。体は、エネルギーを3つのことに使います。<b>基礎代謝率</b>（安静時に細胞を生かしておくこと。多くの人でいちばん大きな割合）、身体活動、そして食べ物の消化です。摂取量と消費量が等しければ体重は安定し、余った分は、おもに脂肪としてたくわえられます。脂肪は1グラムあたりのエネルギーがいちばん大きいのです。</p>
      <p>エネルギーのほかに、食べ物は、体がつくれないものも与えます。必須アミノ酸と必須脂肪酸、<b>ビタミン</b>（脂溶性の A、D、E、K は体にたくわえられ、水溶性の B と C はたくわえられない）、そしてカルシウム、鉄、ヨウ素などの<b>無機質</b>（ミネラル）です。</p>`,
    cam: { target: [ST.kcal, 3.6, 0], az: -6, el: 6, dist: 38 }, lit: 'meal', look: {}, scene: 'kcal',
    fig: "エネルギーを数える",
  },
];

const organ = k => ({ text: `${org(k).name}: ${org(k).does}.`, facts: s => [["の一部", org(k).tract ? "消化管" : "付属器官"], ["現在点灯中", orgNow(s).name]] });
const split = k => ({ text: `${sp(k).name} → ${sp(k).into}.`, facts: () => [['enzymes', sp(k).enzyme], ['where', sp(k).where]] });
const duct = k => ({ text: `${dc(k).name}：${dc(k).from}から。`, facts: () => [['does', dc(k).does]] });
const stage = k => ({ text: `${at(k).name}：${at(k).where}にある。`, facts: () => [['ATP', `グルコース1分子あたり ${at(k).n}`], ['O₂', at(k).o2]] });
export const PLATES = {
  bodyD: { text: "透かして描いた体。", facts: () => [["小腸", `長さ約 ${M.SI.m} m`]] },
  mouth: organ('mouth'), esophagus: organ('esophagus'), stomach: organ('stomach'), liver: organ('liver'), pancreas: organ('pancreas'), small: organ('small'), large: organ('large'), rectum: organ('rectum'),
  esoTube: { text: "輪状筋の輪をもつ食道。", facts: () => [["食べ物を動かすしくみ", 'peristalsis']] },
  stomachE: { text: "胃。", facts: () => [["内容物の pH", `${M.PH[0]}–${M.PH[1]}`], ['enzyme', 'pepsin']] },
  squeeze: { text: "食塊のうしろで収縮する筋肉の輪。", facts: () => [['wave', 'peristalsis']] },
  bolus: { text: "食塊：だ液と混ざった、かんだ食べ物。", facts: s => [['position', `下りきるまでの ${Math.round(100 * M.U(s, 'esoph'))}%`]] },
  carb: split('carb'), prot: split('prot'), fat: split('fat'),
  enzymeD: { text: "加水分解で結合を切る消化酵素。", facts: () => [['adds', "結合1か所につき水分子1個"]] },
  wall: { text: "小腸の壁。", facts: () => [["吸収する面積", `約${M.SI.area} m²`]] },
  villus: { text: "絨毛。それぞれに毛細血管網と乳び管がある。", facts: () => [["面積を広げる", `ひだと微絨毛で ${M.SI.fold} 倍以上`]] },
  capV: { text: "絨毛の中の毛細血管。", facts: () => [["取りこむもの", "糖、アミノ酸、水、無機塩類"], ["まず向かう先", "肝臓"]] },
  lacteal: { text: "乳び管：リンパ毛細管。", facts: () => [["取りこむもの", "脂肪（カイロミクロンとして）"]] },
  nutrients: { text: "吸収された栄養分。", facts: () => [['dark', "血液へ"], ['blue', "リンパへ"]] },
  bile: duct('bile'), juice: duct('juice'), cck: duct('cck'),
  flowsD: { text: "十二指腸で出会う胆汁、膵液、キームス。", facts: () => [['bicarbonate', "酸を中和する"]] },
  glucoseA: { text: "2分子のピルビン酸に分けられたグルコース。", facts: () => [['glycolysis', `${at('glyc').n} ATP。O₂ は不要`]] },
  mito: { text: "ミトコンドリア。", facts: () => [['makes', `${M.ATP_TOTAL} ATP のうち約 ${at('krebs').n + at('etc').n}`]] },
  glyc: stage('glyc'), krebs: stage('krebs'), etc: stage('etc'),
  perGram: { text: "各栄養素の1グラムあたりのエネルギー。", facts: () => [['carbohydrate', `${kc.carb} kcal`], ['protein', `${kc.prot} kcal`], ['fat', `${kc.fat} kcal`]] },
  meal: { text: "例の食事のエネルギーを、栄養素ごとに（仮のもの）。", facts: () => [['total', `${M.mealKcal(mk)} kcal`]] },
};
