// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const D = k => M.DIRECT.find(d => d.key === k);

export const PAGES = [
  {
    kicker: "第8章", title: "共役化合物と芳香族化合物", sub: "ベンゼンとその反応",
    body: `
      <p class="lede">p 軌道が鎖に沿って、または環状に並ぶと、その π 電子はすべての軌道に広がります。この広がりを<b>共役</b>といい、エネルギーを下げます。ベンゼンでは、これが最も進んでいます。閉じた環をつくる6つの p 軌道に、6個の π 電子が均等に共有されています。</p>
      <p>図には、ベンゼンの6つの p 軌道と、それがつくる π 雲が描かれています。平らな六角形の上下にある、電子密度の輪です。6本の C–C 結合はどれも長さが同じ 140 pm で、単結合と二重結合の中間です。</p>
      <p>この章では、共役ジエンとディールス・アルダー反応、ベンゼンが並外れて安定な理由、どの環が芳香族かを決める規則、そしてベンゼンの反応のしかたを扱います。ベンゼンは付加ではなく置換によって、環を保ったまま反応します。</p>`,
    cam: { target: [ST.benzene, -0.2, 0], az: 0, el: 6, dist: 22 }, lit: 'pi', look: {}, scene: 'benzene',
    fig: "ベンゼンの π 系",
  },
  {
    kicker: '8.1', title: "共役ジエン", sub: "とディールス・アルダー反応",
    body: `
      <p class="lede">1,3-ブタジエンでは、2つの C=C 結合が1本の単結合で隔てられているので、4つの p 軌道がすべて重なります。このジエンは、孤立した二重結合が2つある場合より安定で、ひとまとまりとして反応します。</p>
      <p><b>HBr の付加</b>ではアリル型カチオンができ、その + は2つの炭素で共有されているので、臭化物イオンはどちらにも結合できます。<b>1,2-付加</b>と<b>1,4-付加</b>です。低温では 1,2 生成物のほうが速くできます（速度論支配）。温度が高いと付加が逆戻りし、より多く置換された C=C をもつ、より安定な 1,4 生成物がたまります（熱力学支配）。</p>
      <p><b>ディールス・アルダー反応</b>は、ジエンとアルケン（<b>ジエノフィル</b>）を1段階でつなぎ、シクロヘキセンをつくります。3本の π 結合が、2本の新しい σ 結合と1本の新しい π 結合になります。</p>
      <ul>
        <li>ジエンは、図のように両端が同じ側にある <b>s-cis</b> でなければなりません。</li>
        <li>電子の乏しいジエノフィル、つまり C=O や C≡N をもつものとの反応が最も速くなります。</li>
        <li>2本の新しい結合は、それぞれの相手の同じ面にできるので、ジエノフィルで cis だった基は、環の中でも cis のままです。</li>
      </ul>`,
    cam: { target: [ST.da, 0.4, 0], az: 0, el: 10, dist: 22 }, lit: 'dienes', look: {}, scene: 'da',
    fig: "ディールス・アルダー反応",
  },
  {
    kicker: '8.2', title: "ベンゼンの安定性", sub: "三重の二重結合以上",
    body: `
      <p class="lede">シクロヘキセンをシクロヘキサンに水素化すると ${M.HH.cyclohexene} kJ/mol を放出します。もしベンゼンが 1,3,5-シクロヘキサトリエン、つまり孤立した C=C が3つだとすれば、その3倍の ${M.expected()} kJ/mol を放出するはずです。</p>
      <p>実際には ${M.HH.benzene} kJ/mol しか放出しません。ベンゼンは、予想より ${M.resonance()} kJ/mol 低いところから出発しています（赤で示した差）。これが<b>共鳴エネルギー</b>、つまり芳香族安定化です。</p>
      <div class="eq">${tex(String.raw`3 \times ${M.HH.cyclohexene} - ${M.HH.benzene} = ${M.resonance()}\ \text{kJ/mol}`)}</div>
      <p>2つのケクレ構造は、2つの分子が行き来しているのではありません。実際のベンゼンは1つの構造で、π 電子は環のまわりに均等に広がっています。</p>
      <p>この安定性は、化学的性質にも表れます。臭素はアルケンにはすぐ付加しますが、触媒がなければベンゼンには何もしません。触媒があっても付加ではなく H の置換が起こります。付加すると芳香環が壊れてしまうからです。</p>`,
    cam: { target: [ST.stab, 0.2, 0], az: 0, el: 6, dist: 42 }, lit: 'gap', look: {}, scene: 'stab',
    fig: "水素化熱",
  },
  {
    kicker: '8.3', title: "芳香族性：ヒュッケル則", sub: "4n + 2 個の π 電子",
    body: `
      <p class="lede">環が<b>芳香族</b>であるのは、環状で、平面で、環のすべての原子に p 軌道があって環全体にわたって共役しており、次の数の電子をもつときです。</p>
      <div class="eq">${tex(String.raw`4n + 2 \ \pi\ \text{electrons}`)}</div>
      <p>ここで整数 <i>n</i> = 0, 1, 2… であり、つまり 2, 6, 10, 14… です。π 電子が 4<i>n</i> 個（4, 8…）の平面の環は<b>反芳香族</b>で、開いた鎖より不安定です。</p>
      <p><b>理由。</b>フロスト円で π エネルギー準位がわかります。環を多角形として、頂点の1つを下にして円の中に描くと、各頂点が準位に対応します。中央の線より下が結合性、上が反結合性です。6員環のベンゼンには、低い準位が1つと、対になった準位が2組あり、6個の電子がちょうどそれを満たします。シクロブタジエンの4個の電子では、2つの非結合性準位に不対電子が2個残ります。</p>
      <p><b>イオンや複素環も同じです。</b>シクロペンタジエニルアニオンは 6個の π 電子をもつ芳香族で、シクロペンタジエンの酸性が並外れて強い（pKa 約 16）のはそのためです。ピリジンでは、N の非共有電子対は環の外を向いていて、数に入れません。ピロールでは、N の非共有電子対が6個の一部になっています。</p>`,
    cam: { target: [ST.huckel, 0.3, 0], az: 0, el: 6, dist: 36 }, lit: 'electrons', look: {}, scene: 'huckel',
    fig: "環とそのフロスト円",
  },
  {
    kicker: '8.4', title: "芳香族求電子置換反応", sub: "付加し、そして H を手放す",
    body: `
      <p class="lede">ベンゼンの π 電子は、強い求電子剤 E<sup>+</sup> を攻撃します。環は一瞬だけ芳香族性を失い、H<sup>+</sup> を失って取り戻します。全体として、E が H に置き換わります。</p>
      <ol>
        <li><b>攻撃</b>（遅い）：π 電子対が E<sup>+</sup> に結合します。その炭素は sp³ になり、+ は残りの5つの炭素に広がります。これが <b>σ 錯体</b>（アレニウムイオン）です。</li>
        <li><b>H<sup>+</sup> の脱離</b>（速い）：塩基が sp³ 炭素から H を取り、芳香環が戻ります。</li>
      </ol>
      <p>求電子剤は、試薬からつくられます。</p>
      <ul>
        <li><b>ニトロ化</b>：HNO<sub>3</sub> + H<sub>2</sub>SO<sub>4</sub> → NO<sub>2</sub><sup>+</sup>。</li>
        <li><b>ハロゲン化</b>：FeBr<sub>3</sub> を用いた Br<sub>2</sub>、または FeCl<sub>3</sub> を用いた Cl<sub>2</sub>。</li>
        <li><b>スルホン化</b>：H<sub>2</sub>SO<sub>4</sub> 中の SO<sub>3</sub>。</li>
        <li><b>フリーデル・クラフツのアルキル化</b>（RCl、AlCl<sub>3</sub>）：カルボカチオンが転位することがあり、生成物はベンゼンより反応しやすいので、さらに反応することがあります。</li>
        <li><b>フリーデル・クラフツのアシル化</b>（RCOCl、AlCl<sub>3</sub>）：アシリウムイオンは転位しません。できたケトンが環を不活性化するので、反応は1回で止まります。</li>
      </ul>`,
    cam: { target: [ST.eas, 0.2, 0], az: 0, el: 6, dist: 22 }, lit: 'sigma', look: {}, scene: 'eas',
    fig: "σ 錯体を経るニトロ化",
  },
  {
    kicker: '8.5', title: "置換基の効果", sub: "速くなるか、遅くなるか、そしてどこへ",
    body: `
      <p class="lede">環にすでについている基は、2つのことを変えます。環の反応の速さと、新しい基が入る位置です。</p>
      <p><b>活性化基、オルト/パラ配向</b>：環に電子を与える基で、非共有電子対によるもの（–OH、–NH<sub>2</sub>、–OR）と、誘起効果によるもの（アルキル基）があります。オルトまたはパラへの攻撃では、σ 錯体の共鳴構造の1つで + がその基のすぐ隣にきて、安定化されます。フェノールのニトロ化：オルト ${D('phenol').o}%、パラ ${D('phenol').p}%。トルエン：o ${D('toluene').o}%、m ${D('toluene').m}%、p ${D('toluene').p}%。</p>
      <p><b>不活性化基、メタ配向</b>：電子を引き出す基（–NO<sub>2</sub>、–CHO、–COR、–CN、–CO<sub>2</sub>H、–SO<sub>3</sub>H）です。オルトまたはパラへの攻撃では、+ がすでに電子の乏しい基の隣にくるので、結果としてメタが勝ちます。ニトロベンゼン：メタ ${D('nitrobenzene').m}%。</p>
      <p><b>ハロゲン</b>は例外です。誘起効果で電子を引くので不活性化しますが、非共有電子対がオルト/パラに向ける働きをします。クロロベンゼン：o ${D('chlorobenzene').o}%、p ${D('chlorobenzene').p}%。</p>
      <p>合成を計画するときは、順序が大切です。m-ブロモニトロベンゼンをつくるには、先にニトロ化し、そのあとで臭素化します。</p>`,
    cam: { target: [ST.direct, 0.2, 0], az: 0, el: 6, dist: 36 }, lit: 'split', look: {}, scene: 'direct',
    fig: "ニトロ化はどこへ進むか",
  },
];

export const PLATES = {
  ring: { text: "ベンゼン：6つの sp² 炭素が、それぞれ H を1つもち、平らな六角形をなす。", facts: () => [['C–C', "6本とも 140 pm"], ["π 電子", '6']] },
  porb: { text: "6つの p 軌道。炭素1つにつき1つで、すべて平行。", facts: () => [] },
  pi: { text: "π 雲：6個の電子が、面の上下に密度の輪をつくる。", facts: () => [] },
  dienes: { text: "1,3-ブタジエン（両端は赤）とエチレン（青）が閉環してシクロヘキセンになる。", facts: s => [['now', M.DA.states[Math.round(M.daAt(M.tOf(s, 'da')).u)]], ["新しい σ 結合", '2']] },
  heats: { text: "それぞれに H₂ が付加してシクロヘキサンになるときに放出される熱と、孤立した3つの C=C が与える熱。", facts: () => M.STAB.map(b => [b.name, `${b.dH} kJ/mol`]) },
  benzenebar: { text: `ベンゼンの水素化熱：${M.HH.benzene} kJ/mol。`, facts: () => [['expected', `${M.expected()} kJ/mol`]] },
  gap: { text: "予想された熱と測定された熱の差：ベンゼンの芳香族安定化。", facts: () => [["共鳴エネルギー", `${M.resonance()} kJ/mol`]] },
  m0: { text: "シクロヘキセン：C=C が1つ。", facts: () => [['ΔH', `${M.HH.cyclohexene} kJ/mol`]] },
  m1: { text: "1,3-シクロヘキサジエン：共役した C=C が2つ。", facts: () => [['ΔH', `${M.HH.diene} kJ/mol`]] },
  m3: { text: "ベンゼン。", facts: () => [['ΔH', `${M.HH.benzene} kJ/mol`]] },
  hring: { text: "ベンゼン：6つの p 軌道、6個の π 電子。芳香族。", facts: () => [["4n + 2", "n = 1"]] },
  cyclobutadiene: { text: "シクロブタジエン：4個の π 電子。反芳香族で、不安定すぎて単離できない。", facts: () => [["π 電子", '4']] },
  cp: { text: "シクロペンタジエニルアニオン：5つの p 軌道、6個の π 電子。芳香族。", facts: () => [["π 電子", '6']] },
  pyridine: { text: "ピリジン：ベンゼンの CH の1つを N に置き換えたもの。非共有電子対は環の面内にあり、π 系の外にある。", facts: () => [["π 電子", '6']] },
  pyrrole: { text: "ピロール：N の非共有電子対が、6個の π 電子の一部になっている。", facts: () => [["π 電子", '6']] },
  frost: { text: "フロスト円：環を、頂点を下にして円の中に描く。各頂点が π エネルギー準位。", facts: () => [] },
  electrons: { text: "それらの準位にある π 電子。準位ごとに2個、低いほうから。", facts: s => { const r = M.RINGS[M.hkAt(M.tOf(s, 'huckel')).i]; return [['ring', r.name], ["π 電子", `${r.pi}`], ['verdict', M.huckel(r.pi)]]; } },
  arene: { text: "ベンゼンとニトロニウムイオン（N は赤）。脱離する H は青。", facts: s => [['now', M.EAS.states[Math.round(M.easAt(M.tOf(s, 'eas')).u)]]] },
  sigma: { text: "σ 錯体：+ は5つの炭素（赤）に広がり、残りの1つは sp³ で、H と NO₂ の両方をもつ。", facts: () => [['aromatic', "いいえ、一時的に"], ['step', 'slow']] },
  ...Object.fromEntries(M.DIRECT.map(d => [d.key === 'nitrobenzene' ? 'nitro' : d.key, { text: `${d.name[0].toUpperCase() + d.name.slice(1)}：${d.kind}。NO₂ が主に入る環の炭素を赤で示す。`, facts: () => [['ortho', `${d.o}%`], ['meta', `${d.m}%`], ['para', `${d.p}%`]] }])),
  split: { text: "各ニトロ化生成物の割合。OpenStax の表 16.1 による。", facts: s => { const d = M.DIRECT[M.drAt(M.tOf(s, 'direct')).i]; return [['compound', d.name], ["o / m / p", `${d.o} / ${d.m} / ${d.p}`]]; } },
};
