// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const og = k => M.ORGANS.find(o => o.key === k);
const pt = k => M.PARTS.find(p => p.key === k);
const rs = k => M.RAAS.find(r => r.key === k);
const ogNow = s => M.ORGANS[M.cycle(s, 'organs', M.ORGANS.length).k];
const ptNow = s => M.PARTS[M.cycle(s, 'nephron', M.PARTS.length).k];
const rsNow = s => M.RAAS[M.cycle(s, 'raas', M.RAAS.length).k];

export const PAGES = [
  {
    kicker: "第9章", title: "腎臓と体液のバランス", sub: "ろ過、再吸収、尿、そして血液量と pH を一定に保つホルモン",
    body: `
      <p class="lede">腎臓は血液をきれいにします。1日に約 ${M.FILT_L} L の液体を血液からろ過し、そのほとんどすべてを取りもどし、体にいらないものをふくむ1〜2 L ほどの尿を出します。</p>
      ${tbl(['organ', 'does'], M.ORGANS.map(o => [o.name, o.does]))}
      <p>尿をつくることで、腎臓は老廃物を取り除く以上のことをしています。腎臓には、次の働きがあります。</p>
      <ul>${M.JOBS.map(j => `<li>${j};</li>`).join('')}</ul>
      <p>図では、泌尿器系の各器官が順に光ります。腎臓は、腹部の背中側の高い位置にあり、腹膜の後ろで、下のほうの肋骨に一部守られています。</p>`,
    cam: { target: [ST.organs, 5.6, 0], az: -10, el: 6, dist: 20 }, lit: 'kidneys', look: {}, scene: 'organs',
    fig: "泌尿器系",
  },
  {
    kicker: '9.1', title: "ネフロン", sub: "腎臓の働きの単位",
    body: `
      <p class="lede">それぞれの腎臓には、約百万個の<b>ネフロン</b>（腎単位）があります。ネフロンは、それぞれ少しずつ血液をろ過し、原尿を尿に変えます。</p>
      ${tbl(['part', 'does'], M.PARTS.map(p => [p.name, p.does]))}
      <p>腎臓には、外側の<b>皮質</b>と内側の<b>髄質</b>があります。皮質には糸球体と曲がりくねった尿細管があり、髄質には、ループと集合管が入りこんでいます。多くのネフロンが1本の集合管に合流し、集合管は腎盂に、続いて尿管に注ぎます。</p>
      <p>尿細管のどの部分も、<b>尿細管周囲毛細血管</b>という専用の毛細血管に包まれています。そのため、尿細管が取りもどしたものは、そのまま血液に入ります。図では、原尿が流れるにつれて、各部分が順に光ります。</p>`,
    cam: { target: [ST.nephron - 1, 4.6, 0], az: -6, el: 6, dist: 34 }, lit: 'glom', look: {}, scene: 'nephron',
    fig: "ネフロン1個",
  },
  {
    kicker: '9.2', title: "ろ過", sub: "糸球体と糸球体濾過量",
    body: `
      <p class="lede">尿づくりは、大まかなろ過から始まります。糸球体の血圧が、水と小さな溶質を、毛細血管から押し出して糸球体包に送りこみます。</p>
      ${tbl(["血液中にある", "原尿に入る？"], M.FILTERED)}
      <p>糸球体の圧力が高いのは、血液を運びこむ細動脈（<b>輸入</b>細動脈）が、運び出す細動脈（<b>輸出</b>細動脈）より太いからです。図では、小さな分子が糸球体包に入り、細胞とタンパク質は毛細血管にとどまるようすを示します。尿にタンパク質が出るのは、糸球体が傷ついているしるしです。</p>
      <p><b>糸球体濾過量</b>（GFR）は、両方の腎臓が1分間につくる原尿の量です。男性では約 ${M.GFR.men} mL/min、女性では ${M.GFR.women} です。1日あたりでは次のようになります。</p>
      <p class="eq">${M.GFR.men} mL/min × ${M.MIN_DAY} min/day = ${M.GFR.men * M.MIN_DAY} mL ≈ ${M.FILT_L} L/day</p>
      <p>これは、体全体の血しょうの量の何倍にもなり、それが毎日くり返しろ過されます。GFR の低下は、腎不全の主要な指標です。</p>`,
    cam: { target: [ST.filter - 0.6, 5.4, 0], az: -8, el: 8, dist: 34 }, lit: 'glomF', look: {}, scene: 'filter',
    fig: "ろ過のしくみ",
  },
  {
    kicker: '9.3', title: "再吸収と分泌", sub: "体に必要なものを取りもどす",
    body: `
      <p class="lede">ろ過では、役に立つものと立たないものがいっしょに取り出されます。そのあと尿細管は、体に必要なものを取りもどし（<b>再吸収</b>）、体が捨てたいものをいくつか加えます（<b>分泌</b>）。</p>
      <ul>
        <li>原尿の約 ${M.REABS}% が再吸収されます。そのため、原尿 ${M.FILT_L} L は、1日に約 ${M.URINE[0]}–${M.URINE[1]} L の尿になります。</li>
        <li><b>近位尿細管</b>がその大部分を担います。水と Na⁺ の大部分、グルコースとアミノ酸のほとんどすべてです。多くの場合、Na⁺ といっしょに運ぶ輸送体が使われます。</li>
        <li>輸送体には最大の速さがあります。治療していない糖尿病のように血糖がとても高いと、取りもどせる量より多くがろ過され、グルコースが尿にあふれ出ます。</li>
        <li><b>分泌</b>は、H⁺、K⁺、一部の薬や毒物を、血液から尿細管へ移します。</li>
      </ul>
      <p>図は、水と溶質が尿細管周囲毛細血管にもどるにつれて、各段階で尿細管に残っている原尿の割合を追います（割合は目安です）。</p>`,
    cam: { target: [ST.reabs + 1.4, 4.4, 0], az: -6, el: 6, dist: 40 }, lit: 'reabsorbed', look: {}, scene: 'reabs',
    fig: "取りもどす",
  },
  {
    kicker: '9.4', title: "ADH と濃い尿", sub: "腎臓が水を節約するしくみ",
    body: `
      <p class="lede">水が足りないとき、腎臓は血液よりずっと濃い尿をつくります。水が余っているときは、とても薄い尿をつくります。最終的な調節は集合管で行われます。</p>
      <p>ネフロンのループは、集合管のまわりの髄質を、とても塩辛くします。深いところほど塩辛くなります。集合管から、その塩辛い組織へ水が出ていくかどうかは、<b>抗利尿ホルモン（ADH）</b>で決まります。ADH は視床下部でつくられ、脳下垂体後葉から放出されます。</p>
      <ul>
        <li><b>脱水のとき：</b>血液が濃くなります。視床下部がそれを感知し、ADH を放出します。ADH によって、集合管の細胞は水の通り道である<b>アクアポリン</b>を膜に挿入します。水は浸透によって髄質へ出ていき、血液にもどります。尿は少量で、濃くなります。</li>
        <li><b>水分が十分なとき：</b>ADH は少なく、アクアポリンも少なくなります。水は管の中にとどまります。尿は多量で、薄くなります。</li>
      </ul>
      <p>図では、この2つが交互に起こります。アルコールは ADH の放出を妨げます。そのため、お酒を飲むと尿の量が増え、脱水になることがあります。体は、老廃物を出すために、1日に少なくとも約 500 mL の尿をつくらなければなりません。</p>`,
    cam: { target: [ST.adh, 5.0, 0], az: -6, el: 6, dist: 32 }, lit: 'aquaporins', look: {}, scene: 'adh',
    fig: "水の通り道",
  },
  {
    kicker: '9.5', title: "血圧のホルモン", sub: "レニン、アンジオテンシン、アルドステロン、ANP",
    body: `
      <p class="lede">腎臓は、体がどれだけ塩分と水を保つかを調節することで、数時間から数日にわたって血圧を一定に保ちます。おもな手段は、ホルモンの連鎖、<b>レニン–アンジオテンシン–アルドステロン系</b>です。</p>
      <ol>${M.RAAS.map(r => `<li><b>${r.name}:</b> ${r.say}.</li>`).join('')}</ol>
      <p>図では、このループをたどります。その反対の働きをするのが<b>心房性ナトリウム利尿ペプチド（ANP）</b>です。血液量が多すぎて心房が引き伸ばされると、心房から放出されます。GFR を上げ、アルドステロンと ADH の働きを妨げるので、より多くの Na⁺ と水が尿に出て、血圧が下がります。</p>
      <p>多くの降圧薬は、この連鎖に働きかけます。<b>ACE 阻害薬</b>はアンジオテンシン II がつくられるのを妨げ、<b>利尿薬</b>は腎臓から塩分と水をより多く排出させます。</p>`,
    cam: { target: [ST.raas, 5.6, 0], az: -6, el: 6, dist: 44 }, lit: 'ang2', look: {}, scene: 'raas',
    fig: "RAAS のループ",
  },
  {
    kicker: '9.6', title: "酸塩基平衡", sub: "緩衝系、肺、腎臓",
    body: `
      <p class="lede">代謝はたえず酸をつくりますが、血液の pH は ${M.PH_RANGE[0]} から ${M.PH_RANGE[1]} のあいだに保たれます。3つの防御が、3つの速さで働いて、これを守ります。</p>
      <ol>
        <li><b>緩衝系</b>（数秒）。血液の主役は<b>重炭酸緩衝系</b>です。CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻。重炭酸は、加わった H⁺ を吸収します。血液が塩基性になると、炭酸が H⁺ を返します。</li>
        <li><b>肺</b>（数分）：呼吸が速くなると CO₂ が吐き出され、酸が取り除かれます。呼吸が遅くなると、保たれます。</li>
        <li><b>腎臓</b>（数時間から数日）：H⁺ を尿に分泌し、重炭酸を再吸収してつくります。不揮発性の酸を実際に体から取り除くのは、腎臓だけです。</li>
      </ol>
      <p>正常な pH では、血液は、炭酸に対して重炭酸を約 ${M.RATIO} 倍ふくみます。pH はこの比で決まります（炭酸の pKa は ${M.PKA}）。</p>
      <p class="eq">pH = ${M.PKA} + log(HCO₃⁻ / H₂CO₃) = ${M.PKA} + log ${M.RATIO} ≈ ${M.phOf(M.RATIO).toFixed(2)}</p>
      <p>図では、酸を加えます。すると重炭酸が使われ、比と pH が下がります。そのあと、肺と腎臓が元にもどします。${M.PH_RANGE[0]} より低い状態が<b>アシドーシス</b>、${M.PH_RANGE[1]} より高い状態が<b>アルカローシス</b>です。これに対して、尿の pH は、腎臓が酸や塩基を捨てるので、4.5 から 8.0 まで変わることがあります。</p>`,
    cam: { target: [ST.ph, 4.4, 0], az: -6, el: 6, dist: 34 }, lit: 'bicarb', look: {}, scene: 'ph',
    fig: "20 : 1 の緩衝系",
  },
];

const organ = k => ({ text: `${og(k).name}: ${og(k).does}.`, facts: s => [["現在点灯中", ogNow(s).name]] });
const part = k => ({ text: `${pt(k).name}: ${pt(k).does}.`, facts: s => [["現在点灯中", ptNow(s).name]] });
const step = k => ({ text: `${rs(k).name}: ${rs(k).say}.`, facts: s => [["現在点灯中", rsNow(s).name]] });
export const PLATES = {
  bodyU: { text: "透かして描いた体。", facts: () => [["1日の尿", `約 ${M.URINE[0]}–${M.URINE[1]} L`]] },
  kidneys: organ('kidneys'), ureters: organ('ureters'), bladder: organ('bladder'), urethra: organ('urethra'),
  regions: { text: "腎臓の皮質と髄質。", facts: () => [["1つの腎臓あたりのネフロンの数", "約1百万人"]] },
  glom: part('glom'), capsule: part('capsule'), pct: part('pct'), loop: part('loop'), dct: part('dct'), duct: part('duct'),
  filtrateN: { text: "ネフロンを流れる原尿。", facts: () => [["1日につくられる量", `約 ${M.FILT_L} L`]] },
  capsuleF: { text: "糸球体包。", facts: () => [['GFR', `約 ${M.GFR.men} mL/min（男性）、${M.GFR.women}（女性）`]] },
  glomF: { text: "糸球体：高い圧力のもとにある毛細血管。", facts: () => [["輸入細動脈", "輸出細動脈より太い"]] },
  passes: { text: "ろ過されるものと、残るもの。", facts: () => M.FILTERED },
  tubuleR: { text: "尿細管：原尿が尿になる場所。", facts: () => [['reabsorbed', `約 ${M.REABS}%`]] },
  peritub: { text: "尿細管周囲毛細血管。", facts: () => [['receive', "すべてが再吸収される"]] },
  reabsorbed: { text: "血液にもどる水と溶質。", facts: () => [['glucose', "ほとんどすべてが近位尿細管で"]] },
  volumeR: { text: "尿細管に残っている原尿の割合（目安）。", facts: () => M.SEGS.map(([n, f]) => [n, `${Math.round(f * 100)}%`]) },
  medullaU: { text: "深いほど塩辛くなる髄質。", facts: () => [["塩辛くしているのは", "ネフロンのループ"]] },
  ductA: { text: "集合管。", facts: s => [["現在の ADH", M.adhAt(M.U(s, 'adh')) > 0.5 ? 'high' : 'low']] },
  aquaporins: { text: "ADH のもとで挿入されるアクアポリン。", facts: () => [['let', "水は浸透によって管から出ていく"]] },
  waterA: { text: "管から出ていく水。", facts: () => [["もどる先は", "血液"]] },
  urineA: { text: "集合管から出ていく尿。", facts: s => [['now', M.adhAt(M.U(s, 'adh')) > 0.5 ? "少量で、濃い" : "多量で、薄い"]] },
  lowbp: step('lowbp'), renin: step('renin'), ace: step('ace'), ang2: step('ang2'), aldo: step('aldo'), upbp: step('upbp'),
  raasArrows: { text: "レニン–アンジオテンシン–アルドステロンのループ。", facts: () => [["これと反対に働くのは", "心臓からの ANP"]] },
  bicarb: { text: "重炭酸：緩衝系の塩基。", facts: () => [["正常な比", `${M.RATIO} : 1`]] },
  carbonic: { text: "炭酸：緩衝系の酸。", facts: () => [["原料", "CO₂ と水（炭酸脱水酵素）"]] },
  phScale: { text: "血液の pH。", facts: s => [['now', M.phOf(M.ratioAt(M.U(s, 'ph'))).toFixed(2)], ['normal', `${M.PH_RANGE[0]}–${M.PH_RANGE[1]}`]] },
};
