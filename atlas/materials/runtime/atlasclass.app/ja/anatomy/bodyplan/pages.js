// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const lvl = s => M.LEVELS[M.cycle(s, 'levels', M.LEVELS.length).k];
const term = s => M.TERMS[M.cycle(s, 'terms', M.TERMS.length).k];
const cav = k => M.CAVITIES.find(c => c.key === k);
const tis = k => M.TISSUES.find(t => t.key === k);
const sys = s => M.SYSTEMS[M.cycle(s, 'systems', M.SYSTEMS.length).k];
const tempU = s => M.U(s, 'negative');

export const PAGES = [
  {
    kicker: "第1章", title: "からだの基本設計", sub: "構造の階層、解剖学の用語、そして恒常性",
    body: `
      <p class="lede">解剖学は体の構造、つまり何がどこにあるかを学ぶ分野です。生理学は体のはたらき、つまり各部分がどう働くかを学ぶ分野です。この2つはセットです。部分のつくりが、そのはたらきを説明してくれるからです。</p>
      <p>体は階層でできていて、各レベルは1つ前のレベルが集まってできています。図では、心臓を例にその階層を上っていきます。</p>
      <ul>
        <li><b>化学レベル</b>：原子と、それがつくる分子（水、タンパク質）。</li>
        <li><b>細胞レベル</b>：生きている最小の単位である細胞。ここでは心筋細胞。</li>
        <li><b>組織レベル</b>：似た細胞が集まり、1つの仕事をいっしょに行うもの：心筋組織。</li>
        <li><b>器官</b>：2種類以上の組織が組み合わさり、1つのはたらきをもつ構造：心臓。</li>
        <li><b>器官系</b>：器官が協力してはたらくまとまり：循環器系は心臓と血管。</li>
        <li><b>個体</b>：一人の人間全体。${M.SYSTEMS.length}の器官系がすべていっしょにはたらく。</li>
      </ul>
      <p>この章は、本全体の土台になります。ものの位置を言い表す解剖学の用語、体を区分する領域と体腔、4種類の組織、そして<b>恒常性</b>（ホメオスタシス）、つまりどの器官系も保とうとしている安定した体内の状態を学びます。</p>`,
    cam: { target: [ST.levels + 1.5, 2.4, 0], az: -6, el: 14, dist: 66 }, lit: 'organ', look: {}, scene: 'levels',
    fig: "構造の階層",
  },
  {
    kicker: '1.1', title: "解剖学的正位と方向を表す用語", sub: "上方、前方、内側、近位、浅層、そしてそれぞれの反対語",
    body: `
      <p class="lede">「上」や「前」は、人が横になったり向きを変えたりすると変わってしまいます。解剖学では、どの体も決まった1つの姿勢で立っているものとして表すことで、これを避けます。</p>
      <p><b>解剖学的正位</b>では、体をまっすぐ立て、正面を向き、足をそろえ、腕を体の横に下ろして手のひらを前に向けます。「右」と「左」は、見ている人からではなく、いつもその人自身の右と左です。図では、その人の右側があなたの左側にあります。</p>
      ${tbl(['term', 'opposite', 'means', 'example'], M.TERMS.map(t => [t.a, t.b, t.say, t.ex]))}
      <p><b>近位</b>と<b>遠位</b>は肢に使います（腎臓の尿細管の各部分のように、管にも使います）。肩は肘より近位にあり、指は手首より遠位にあります。ヒトでは<b>前方</b>は<b>腹側</b>（おなか側）と同じ意味で、<b>後方</b>は<b>背側</b>（背中側）と同じ意味です。</p>
      <p>これらの用語は2つの構造を比べるものなので、文には両方が必要です。「膝は股関節より遠位にある」は完全な文ですが、「膝は遠位にある」は不完全です。</p>`,
    cam: { target: [ST.terms, 5.2, 0], az: -32, el: 8, dist: 30 }, lit: 'pair', look: {}, scene: 'terms',
    fig: "方向を表す用語",
  },
  {
    kicker: '1.2', title: "面と断面", sub: "矢状面、前頭面、水平面",
    body: `
      <p class="lede">体の内部を見るために、解剖学者やスキャナーは、体を平らな面に沿って、実際に、または画像の上で切ります。この平らな面を面といい、面に沿った切り口を断面といいます。</p>
      ${tbl(['plane', "体を区分する"], M.PLANES.map(p => [p.name, p.cuts]))}
      <ul>
        <li><b>矢状面</b>は、前から後ろへ垂直に走る面です。<b>正中矢状面</b>（正中面）は体の真ん中を通ります。それ以外の矢状面は傍矢状面といいます。</li>
        <li><b>前頭面</b>は冠状面ともいい、左右方向に垂直に走る面です。</li>
        <li><b>水平面</b>（横断面）は水平に走る面です。腹部の CT や MRI の「スライス」は、ふつう水平断面です。</li>
      </ul>
      <p>図では、各面が順に体を通りぬけていきます。同じ器官でも断面によって見え方が違うので、放射線科医は画像がどの面かを必ず言います。</p>`,
    cam: { target: [ST.planes, 5.0, 0], az: -38, el: 16, dist: 30 }, lit: 'plane', look: {}, scene: 'planes',
    fig: "3つの断面",
  },
  {
    kicker: '1.3', title: "体腔と体の領域", sub: "背側と腹側の体腔、区と領域",
    body: `
      <p class="lede">器官は、体腔とよばれる閉じた空間に収まっています。体腔は器官を守り、肺や胃のように器官が動いたり大きさを変えたりできるようにします。</p>
      <ul>
        <li><b>背側体腔</b>（青）は後ろ側にあります。頭蓋の内側の<b>頭蓋腔</b>には脳が、背骨の内側の<b>脊柱管</b>には脊髄が入っています。どちらも髄膜で裏打ちされています。</li>
        <li><b>腹側体腔</b>（赤）は前側にあり、ずっと大きな空間です。<b>横隔膜</b>がこれを、上の<b>胸腔</b>と下の<b>腹骨盤腔</b>に分けます。胸腔には、胸膜腔に入った肺と、縦隔とよばれる中央の領域で心膜腔に入った心臓があります。腹骨盤腔は、<b>腹腔</b>（胃、腸、肝臓、脾臓）とその下の<b>骨盤腔</b>（膀胱、直腸、生殖器）からなります。</li>
      </ul>
      <p>薄い二重の層でできた<b>漿膜</b>が、腹側体腔の内側を裏打ちし、器官をおおっています。肺のまわりの胸膜、心臓のまわりの心膜、腹部の腹膜です。層のあいだの液体のおかげで、器官は摩擦なくすべります。</p>
      <p>痛みや器官の位置を言い表すため、臨床では腹部を${M.QUADRANTS.length}つの<b>区</b>（${M.QUADRANTS.join(', ')}）に分けます。もっと細かくするときは、3×3の格子状に${M.REGIONS}の<b>領域</b>に分けます。虫垂炎の痛みは、典型的には右下腹部に落ち着きます。</p>`,
    cam: { target: [ST.cavities, 5.6, 0], az: -62, el: 8, dist: 26 }, lit: 'thoracic', look: {}, scene: 'cavities',
    fig: "背側と腹側の体腔",
  },
  {
    kicker: '1.4', title: "4種類の組織", sub: "上皮組織、結合組織、筋組織、神経組織",
    body: `
      <p class="lede">体のどの器官も、たった4種類の組織が、さまざまな量と配置で組み合わさってできています。</p>
      ${tbl(['tissue', 'does', 'examples'], M.TISSUES.map(t => [t.name, t.does, t.ex]))}
      <ul>
        <li><b>上皮組織</b>は、細胞が端から端まですきまなくシート状に並び、細胞のあいだにほとんど何もないものです。<b>基底膜</b>の上にのっています。自分の血管はもちません。上皮は、層の数（単層：1層、重層：複数の層）と細胞の形（扁平：平たい、立方、円柱：背が高い）で名前がつきます。</li>
        <li><b>結合組織</b>はその反対で、少数の細胞が、大量の<b>細胞外基質</b>の中に散らばっています。細胞外基質は、タンパク質の線維（膠原線維、弾性線維、細網線維）が、無定形の基質の中に埋まったものです。基質が、その組織の性質を決めます。骨では硬く、軟骨ではゴムのようで、血液では液体です。</li>
        <li><b>筋組織</b>は、縮む細胞でできています。骨格筋は意志で骨を動かし、心筋は心臓を拍動させ、平滑筋は管状の器官や血管を締めつけます。</li>
        <li><b>神経組織</b>は、電気信号を運ぶニューロンと、それを支えるグリア細胞でできています。</li>
      </ul>
      <p>胃には4つすべてがあります。内側を裏打ちする上皮、結びつける結合組織、かくはんする平滑筋、そして制御する神経です。</p>`,
    cam: { target: [ST.tissues + 1.5, 1.2, 0], az: -8, el: 24, dist: 58 }, lit: 'epi', look: {}, scene: 'tissues',
    fig: "4種類の組織",
  },
  {
    kicker: '1.5', title: "恒常性と負のフィードバック", sub: "設定値、受容器、統合中枢、効果器",
    body: `
      <p class="lede">外では気温が変わり、食事をとったりとらなかったり、走ったりじっとしていたりします。体の中では、体温、血糖値、血圧、血液の pH は狭い範囲に保たれています。これを保つことが<b>恒常性</b>です。</p>
      <p>そのほとんどは<b>負のフィードバック</b>で行われます。ある変数が変化すると、その変数を逆の向きにもどす反応が起こるしくみです。どのループも同じ部品でできています。</p>
      <ul>
        <li><b>刺激</b>：調節される変数の変化。</li>
        <li>それを検出する<b>受容器</b>（センサー）。</li>
        <li>それを<b>設定値</b>と比べ、反応を決める<b>統合中枢</b>。体温の場合は視床下部で、設定値は ${M.SET} °C 付近です。</li>
        <li>反応を実行する<b>効果器</b>。筋肉や腺です。</li>
      </ul>
      <p>図は、説明用の1時間を動かします。運動すると体が温まり、${M.TEMP.hot.toFixed(1)} °C に近づきます。汗腺が汗を出し、皮膚の血管が拡張して熱を逃がし、体温がもとに戻ります。そのあと、寒さで体温が ${M.TEMP.cold.toFixed(1)} °C に近づくと、骨格筋がふるえ、皮膚の血管が収縮して熱を保ちます。どちらの場合も、反応は変化に<i>逆らいます</i>。</p>
      <p>修正は変化が起きてからはじまるので、調節される変数が設定値にぴったり止まることはありません。設定値のまわりの小さな範囲でゆれ動きます。これが、検査報告に書かれる正常範囲です。</p>`,
    cam: { target: [ST.negative, 4.4, 0], az: -6, el: 8, dist: 52 }, lit: 'loop', look: {}, scene: 'negative',
    fig: "設定値に保たれる体温",
  },
  {
    kicker: '1.5', title: "正のフィードバック", sub: "変化を大きくする反応。ある出来事が終わらせるまで続く",
    body: `
      <p class="lede"><b>正のフィードバック</b>では、反応が変数を同じ向きにさらに押し進めます。続いてしまうと危険なので、体はこれを、すばやく終えなければならない出来事にだけ使います。そしてループの外にある何かがそれを終わらせます。</p>
      <p>出産は代表的な例で、図で動かして見られます。</p>
      <ol>
        <li>赤ちゃんの頭が子宮頸部を押し、引き伸ばす。</li>
        <li>伸展受容器が視床下部に信号を送る。</li>
        <li>下垂体後葉が<b>オキシトシン</b>（青）を血液中に放出する。</li>
        <li>オキシトシンが子宮をより強く収縮させ、頭が子宮頸部をさらに強く押す。</li>
      </ol>
      <p>図の中では、陣痛のたびに、前の陣痛の${M.LABOR.grow}倍の強さになります。ループは出産で終わります。伸展がやみ、信号もやみます。</p>
      <p>血液凝固も別の例です。破れた血管に付着した血小板が、さらに血小板を引き寄せる物質を放出し、血栓が破れ目をふさぐまで続きます。試験では、その反応が変化を小さくするのか（負）、大きくするのか（正）を考えましょう。</p>`,
    cam: { target: [ST.positive, 4.6, 0], az: -6, el: 8, dist: 52 }, lit: 'ploop', look: {}, scene: 'positive',
    fig: "陣痛は自分で自分を強める",
  },
  {
    kicker: '1.6', title: "器官系", sub: "11の器官系、1つの個体",
    body: `
      <p class="lede">この本の残りでは、体を器官系ごとに見ていきます。学びやすいように分けてありますが、単独ではたらく系はありません。</p>
      ${tbl(['system', "おもな器官", "おもなはたらき"], M.SYSTEMS.map(x => [x.name, x.organs, x.does]))}
      <p>1回の呼吸を考えてみましょう。呼吸器系が酸素を取り入れ、循環器系がそれを筋肉へ運び、筋肉はそれを使って骨格系の骨を動かします。その動きを命じたのは神経系で、老廃物は泌尿器系と呼吸器系が片づけます。どの恒常性のしくみも、このように系をまたいではたらきます。</p>
      <p>体の調節を行うのは2つの系です。<b>神経系</b>は電気信号で、すばやく、狙った場所に作用します。<b>内分泌系</b>は血液中のホルモンで、ゆっくりと、広い範囲に作用します。</p>`,
    cam: { target: [ST.systems, 4.6, 0], az: -6, el: 8, dist: 38 }, lit: 'osys', look: {}, scene: 'systems',
    fig: "11の器官系",
  },
];

const level = k => ({ text: `${M.LEVELS.find(l => l.key === k).name}レベル：${M.LEVELS.find(l => l.key === k).ex}。`, facts: s => [["現在点灯中", lvl(s).name]] });
const cavity = k => ({ text: `${cav(k).name.toLowerCase()}は${cav(k).side}腔の一部です。`, facts: () => [['holds', cav(k).holds]] });
const tissue = k => ({ text: `${tis(k).name}組織：${tis(k).does}。`, facts: () => [['examples', tis(k).ex]] });
export const PLATES = {
  chem: level('chem'), cell: level('cell'), tissue: level('tissue'), organ: level('organ'), system: level('system'), organism: level('organism'),
  person: { text: "解剖学的正位の体：まっすぐ立ち、正面を向き、腕を体の横に下ろし、手のひらを前に向けている。右と左は、その人自身の右と左。", facts: () => [["用途", "すべての方向を表す用語"]] },
  pair: { text: "方向を表す用語の組。それぞれが相手の反対の意味。", facts: s => [['red', term(s).a], ['blue', term(s).b], ['example', term(s).ex]] },
  personP: { text: "1つの面ごとに切られた体。", facts: () => [['planes', M.PLANES.length]] },
  plane: { text: "断面の面。", facts: s => { const p = M.PLANES[M.cycle(s, 'planes', 3).k]; return [['plane', p.name], ["に分かれる", p.cuts]]; } },
  shell: { text: "透けて見える体壁。背側の体腔は青、腹側の体腔は赤。", facts: () => [["腹側体腔を分ける", "横隔膜"]] },
  cranial: cavity('cranial'), vertebral: cavity('vertebral'), thoracic: cavity('thoracic'), abdominal: cavity('abdominal'), pelvic: cavity('pelvic'),
  diaphragm: { text: "横隔膜：胸腔と腹骨盤腔のあいだにある骨格筋のドーム。呼吸のおもな筋肉。", facts: () => [['above', "胸腔"], ['below', "腹骨盤腔"]] },
  epi: tissue('epi'), conn: tissue('conn'), mus: tissue('mus'), nerv: tissue('nerv'),
  temp: { text: "1時間の体温（説明用の記録）：運動で上がり、寒さで下がり、そのたびにもとに戻る。", facts: s => [['now', `${M.tempAt(tempU(s)).toFixed(1)} °C`], ['effectors', M.effectorAt(tempU(s))]] },
  setpoint: { text: "視床下部が比べる設定値。", facts: () => [['temperature', `約${M.SET} °C`]] },
  loop: { text: "負のフィードバックのループ：反応が刺激に逆らう。", facts: () => M.LOOP.map((n, i) => [n.toLowerCase(), M.LOOP_SAY[i]]) },
  contraction: { text: "分娩中の陣痛の強さ（説明用）：出産まで、1回ごとに前より強くなる。", facts: s => [['now', M.laborStep(M.U(s, 'positive'))]] },
  ploop: { text: "正のフィードバックのループ：反応が刺激を強める。", facts: () => [["終わるとき", "赤ちゃんが生まれる"]] },
  oxytocin: { text: "オキシトシン：視床下部でつくられ、下垂体後葉から放出される。子宮を収縮させる。", facts: () => [['effect', "より強い陣痛"]] },
  personS: { text: "個体全体：すべての系がいっしょにはたらく。", facts: () => [['systems', M.SYSTEMS.length]] },
  osys: { text: "1つずつの器官系。", facts: s => [['system', sys(s).name], ['organs', sys(s).organs], ['does', sys(s).does]] },
};
