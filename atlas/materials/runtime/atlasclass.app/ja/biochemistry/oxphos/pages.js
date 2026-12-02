// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const v3 = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x).toFixed(3);
const CHN = { target: [ST.chain, 0, 0], az: 0, el: 6, dist: 42 };
const L = M.LADDER;

export const PAGES = [
  {
    kicker: "第6章", title: "酸化的リン酸化", sub: "電子は酸素へ、プロトンは膜を越え、ATP が作られる",
    body: `
      <p class="lede">解糖系とクエン酸回路はグルコースを完全に酸化しますが、そこで作られる ATP は4分子だけです。残りのエネルギーのほとんどは、NADH と FADH<sub>2</sub> に載った電子の中にあります。酸化的リン酸化は、その電子を ATP に変えます。</p>
      <p>これは、ミトコンドリア内膜で共役する2つの半分の過程で起こります。<b>呼吸鎖</b>は NADH から O<sub>2</sub> へ電子を渡し、そのエネルギーでマトリックスからプロトンをくみ出します。<b>ATP シンターゼ</b>はプロトンを戻して流し、そのエネルギーで ATP を合成します。</p>
      <p>2つをつなぐのは化学的な中間体ではなく、膜をはさんだプロトンの勾配です。ピーター・ミッチェルは1961年にこの<b>化学浸透</b>説を、激しい反対の中で提唱し、1978年にノーベル賞を受賞しました。</p>
      <p>この章では、電子が酸化還元のはしごを下り、呼吸鎖を通り、勾配に変わり、ATP をつくるタービンを通る流れを追います。そのあとグルコース1分子あたりの ATP を合計し、毒物がどう働くかを見ます。</p>`,
    cam: CHN, lit: 'electrons', look: { block: 0 }, scene: 'chain',
    fig: "呼吸鎖",
  },
  {
    kicker: '6.1', title: "電子は坂を下る", sub: "還元電位と自由エネルギー",
    body: `
      <p class="lede">電子伝達体にはそれぞれ<b>標準還元電位</b> <i>E</i>°′ があり、電子をどれだけ強く保持するかを表します。電子は <i>E</i>°′ が低い運搬体から <i>E</i>°′ が高い運搬体へ自然に流れ、自由エネルギーを放出します。</p>
      <div class="eq">${tex(String.raw`\Delta G'^\circ = -nF\,\Delta E'^\circ`)}</div>
      <p>ここで <i>n</i> は電子の数、<i>F</i> = ${M.F} kJ/(V·mol) はファラデー定数です。</p>
      <table class="data">
        <tr><th>酸化還元対</th><th><i>E</i>°′ (V)</th></tr>
        ${L.map(([cp, e]) => `<tr><td>${cp}</td><td>${v3(e)}</td></tr>`).join('')}
      </table>
      <p><b>計算例。</b>NADH から酸素への2個の電子：Δ<i>E</i>°′ = ${v3(L[3][1])} − (${v3(L[0][1])}) = ${(L[3][1] - L[0][1]).toFixed(3)} V。したがって Δ<i>G</i>′° = −2 × ${M.F} × ${(L[3][1] - L[0][1]).toFixed(3)} = ${f1(M.dGtotal)} kJ/mol で、細胞内で ATP 1分子あたり約 50 kJ/mol とすると、数分子の ATP を作るのに十分な量です。</p>
      <p>呼吸鎖はこのエネルギーを一度にではなく段階的に放出するので、各段階の分を取り込むことができます。</p>`,
    cam: { target: [ST.ladder + 0.4, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'pair', look: { block: 0 }, scene: 'ladder',
    fig: "はしごを下る",
  },
  {
    kicker: '6.2', title: "呼吸鎖", sub: "4つの複合体と2つの可動性運搬体",
    body: `
      <p class="lede">呼吸鎖は内膜にある4つの大きなタンパク質複合体でできており、動く2つの小さな運搬体、つまり膜内のユビキノン（Q）と膜の外側面のシトクロム <i>c</i> でつながっています。</p>
      <table class="data">
        <tr><th>複合体</th><th>はたらき</th><th>電子対 2 e<sup>−</sup> あたりに外へ出る H<sup>+</sup></th></tr>
        <tr><td>I、NADH デヒドロゲナーゼ</td><td>NADH → Q</td><td>${M.COMPLEX[0][1]}</td></tr>
        <tr><td>II、コハク酸デヒドロゲナーゼ</td><td>コハク酸 → Q（FADH<sub>2</sub> を経由）</td><td>${M.COMPLEX[1][1]}</td></tr>
        <tr><td>III、シトクロム <i>bc</i><sub>1</sub></td><td>QH<sub>2</sub> → シトクロム <i>c</i></td><td>${M.COMPLEX[2][1]}</td></tr>
        <tr><td>IV、シトクロムオキシダーゼ</td><td>シトクロム <i>c</i> → O<sub>2</sub></td><td>${M.COMPLEX[3][1]}</td></tr>
      </table>
      <p>NADH からの電子は I、III、IV を通ります：${M.COMPLEX[0][1]} + ${M.COMPLEX[2][1]} + ${M.COMPLEX[3][1]} = <b>${M.H_NADH} H<sup>+</sup></b> がくみ出されます。コハク酸からの電子は、クエン酸回路自身のコハク酸デヒドロゲナーゼである複合体 II から入り、複合体 I を飛ばします：<b>${M.H_SUCC} H<sup>+</sup></b>。これが、FADH<sub>2</sub> が NADH より価値が低い理由です。</p>
      <p>複合体 IV は4個の電子を1分子の O<sub>2</sub> に渡し、2分子の H<sub>2</sub>O をつくります。酸素は最終的な電子受容体です。酸素がなければ鎖全体が止まり、ここでは NADH を再酸化できなくなります。</p>`,
    cam: CHN, lit: 'protons', look: { block: 0 }, scene: 'chain',
    fig: "電子は通り抜け、プロトンは外へ",
  },
  {
    kicker: '6.3', title: "プロトン駆動力", sub: "膜をはさんだ電池",
    body: `
      <p class="lede">マトリックスからプロトンをくみ出すと、2つの勾配が同時にできます。濃度勾配（マトリックスがよりアルカリ性になる）と、電気的な勾配（外側が正になる）です。</p>
      <div class="eq">${tex(String.raw`\Delta G = 2.303\,RT\,\Delta\mathrm{pH} + F\,\Delta\psi`)}</div>
      <p><b>計算例。</b>呼吸中のミトコンドリアでは、ΔpH はおよそ ${M.PMF.dpH}、Δψ はおよそ ${M.PMF.dpsi} V です。37 °C では、化学的な部分は 2.303 × ${M.RT.toFixed(3)} × ${M.PMF.dpH} = ${M.dGchem.toFixed(1)} kJ/mol、電気的な部分は ${M.F} × ${M.PMF.dpsi} = ${M.dGelec.toFixed(1)} kJ/mol になります。くみ出されたプロトン1個は約 <b>${M.dGH.toFixed(0)} kJ/mol</b> を蓄え、そのほとんどは電圧の形です。</p>
      <p>NADH 1分子あたり、${M.H_NADH} 個のプロトンは約 ${M.H_NADH} × ${M.dGH.toFixed(1)} = ${M.captured.toFixed(0)} kJ/mol を蓄えます。これは、電子が放出する ${Math.abs(M.dGtotal).toFixed(0)} のうちの一部です。</p>
      <p>内膜はプロトンをほとんど通さないので、プロトンが ATP シンターゼを通って戻るまで勾配は保たれます。測定される Δψ は約 0.15 から 0.20 V で、厚さわずか約 5 nm の膜をはさむと、1 cm あたり何十万ボルトもの電場に相当します。</p>`,
    cam: { target: [ST.pmf + 0.4, 0.2, 0], az: 0, el: 4, dist: 30 }, lit: 'pmfparts', look: { block: 0 }, scene: 'pmf',
    fig: "膜をはさんだ電荷と pH",
  },
  {
    kicker: '6.4', title: "ATP 合成酵素", sub: "逆向きに動く回転モーター",
    body: `
      <p class="lede">ATP シンターゼはタービンです。膜にある部分 F<sub>o</sub> を通ってマトリックスに戻るプロトンが、c サブユニットのリングと、それにつながるγ軸を回します。軸は ATP がつくられる F<sub>1</sub> の内側で回転します。</p>
      <p><b>結合変化機構</b>（ポール・ボイヤー）。F<sub>1</sub> には3つの触媒性β サブユニットがあります。非対称なγ軸が、各サブユニットをその時点でそれぞれ異なる形にします：</p>
      <ul>
        <li><b>ゆるい</b>（L）：ADP と P<sub>i</sub> を結合する；</li>
        <li><b>きつい</b>（T）：ATP をつくる。部位の内部では、ATP は ADP + P<sub>i</sub> とほぼ平衡にある；</li>
        <li><b>開いた</b>（O）：できあがった ATP を放出する。</li>
      </ul>
      <p>γが 120° 回るたびに、すべての部位が1段階進むので、<b>1回転あたり ${M.SYN.perTurn} ATP</b> です。エネルギーは結合の形成ではなく、きつく結合した ATP を放出するために使われます。1997年に野地らは、蛍光標識したアクチンフィラメントをγに付け、顕微鏡でその回転を観察しました。</p>
      <p><b>ATP あたりのプロトン数。</b>哺乳類の c リングには ${M.SYN.c} 個のサブユニットがあるので、1回転に ${M.SYN.c} 個のプロトンが必要で、${M.SYN.perTurn} ATP が作られます。つまり ATP あたり ${(M.SYN.c / M.SYN.perTurn).toFixed(2)} です。P<sub>i</sub> をマトリックスに運ぶのにもう1個かかるため、約 ${M.hPerATP.toFixed(1)} となり、ふつうは <b>4</b> に丸められます。</p>`,
    cam: { target: [ST.synthase, -0.6, 0], az: 0.35, el: 24, dist: 30 }, lit: 'rotor', look: { block: 0 }, scene: 'synthase',
    fig: "タービンが回る",
  },
  {
    kicker: '6.5', title: "ATP の収支", sub: "グルコース1分子が作る ATP の量",
    body: `
      <p class="lede">ATP あたり約 4 個のプロトンとすると、NADH（${M.H_NADH} 個のプロトン）は ${M.PO.nadh} ATP、FADH<sub>2</sub>（${M.H_SUCC}）は ${M.PO.fadh2} ATP に相当します。これらが <b>P/O 比</b>、つまり酸素に渡る電子1対あたりに作られる ATP です。</p>
      <table class="data">
        <tr><th>由来、グルコース1分子あたり</th><th>ATP</th></tr>
        ${M.TALLY.map(r => `<tr><td>${r[0].replace('FADH₂', 'FADH<sub>2</sub>')}</td><td>${r[1] === r[2] ? r[1] : `${r[1]} or ${r[2]}`}</td></tr>`).join('')}
        <tr><th>合計</th><th>${M.total(1)} または ${M.total(2)}</th></tr>
      </table>
      <p>解糖系でできた NADH は細胞質基質にあり、内膜にはそれを運ぶ輸送体がありません。その電子はシャトルによって入ってきます。<b>リンゴ酸–アスパラギン酸シャトル</b>（肝臓、心臓）は電子をマトリックスの NAD<sup>+</sup> に渡し、1分子あたり ${M.PO.nadh} ATP に相当します。<b>グリセロール 3-リン酸シャトル</b>（骨格筋、脳）は電子を FAD、次に Q に渡し、${M.PO.fadh2} にしかなりません。</p>
      <p>${M.total(1)} のうち、基質レベルのリン酸化によるものは 4 だけです（解糖系で 2、回路で GTP 2）。残りの ${M.total(1) - 4}、ほぼ 90%、は ATP シンターゼが作ります。</p>`,
    cam: { target: [ST.tally, -0.2, 0], az: 0, el: 3, dist: 34 }, lit: 'sources', look: { block: 0 }, scene: 'tally',
    fig: "グルコースあたりの ATP",
  },
  {
    kicker: '6.6', title: "毒物と脱共役剤", sub: "流れをせき止める、またはショートさせる",
    body: `
      <p class="lede">呼吸鎖とシンターゼは共役しているため、どちらかを止めると両方が止まります。共役を断つと、ATP を作らないまま呼吸鎖が回ります。</p>
      <p><b>呼吸鎖の阻害剤</b>は、ある複合体で電子の流れを止めます。上流はすべて還元されたままになり、何もくみ出されず、ATP 合成が止まります：</p>
      <table class="data">
        <tr><th>阻害される部位</th><th>阻害剤</th></tr>
        ${M.COMPLEX.map(([n, , inh]) => `<tr><td>${n}</td><td>${inh}</td></tr>`).join('')}
        <tr><td>ATP シンターゼ（F<sub>o</sub>）</td><td>オリゴマイシン</td></tr>
      </table>
      <p>シアン化物は、本来酸素が結合する複合体 IV のヘム <i>a</i><sub>3</sub> の鉄に結合するため、数分で死に至ります。オリゴマイシンは ATP シンターゼのプロトンチャネルをふさぎます。プロトンの戻り道がなくなると、ポンプが押し返せなくなるまで勾配が高まり、電子の流れも止まります。</p>
      <p><b>脱共役剤</b>は、プロトンを ATP シンターゼを通さずに膜の向こうへ戻します。2,4-ジニトロフェノール（DNP）は膜に溶ける弱酸で、プロトンを運びます。1930年代にはダイエット薬として売られましたが、体を過熱させて死者を出しました。褐色脂肪は同じことをあえて行います：<b>UCP1</b>（サーモゲニン）がプロトンの漏れ道を開き、エネルギーは熱として放出され、新生児や冬眠動物の体を温めます。</p>`,
    cam: CHN, lit: 'poison', look: { block: 1 }, scene: 'chain',
    fig: "シアン化物が呼吸鎖を止める",
  },
];

export const PLATES = {
  rungs: { text: "標準還元電位の順に並べた運搬体。電子は上（E°′ が低い）から下（E°′ が高い）へ落ちる。", facts: () => L.map(([cp, e]) => [cp, `${v3(e)} V`]) },
  pair: { text: "1分子の NADH からの2個の電子が、酸素に向かう途中で段階的に放出される。", facts: () => [["NADH → O₂", `${f1(M.dGtotal)} kJ/mol`]] },
  membrane: { text: "ミトコンドリア内膜。実際のミトコンドリアではクリステに折りたたまれ、プロトンをほとんど通さない。", facts: () => [] },
  complexes: { text: "複合体 I から IV。I、III、IV はプロトンポンプで、II はコハク酸の電子を Q に渡す。", facts: () => M.COMPLEX.map(([n, h]) => [n, `${h} H⁺`]) },
  carriers: { text: "ユビキノンは膜の内部で I と II から III へ電子を運び、シトクロム c は外側の面で III から IV へ運ぶ。", facts: () => [] },
  electrons: { text: "1分子の NADH からの電子対が、運搬体から運搬体へ移っていく。", facts: s => [['stage', ['NADH', "複合体 I", 'Q', "複合体 III", "シトクロム c", "複合体 IV", 'O₂'][Math.min(Math.round(Math.min(M.chainAt(s.c) / 4, 1) * 6), 6)]]] },
  protons: { text: "電子対が通るとき、各複合体がマトリックスから膜間腔へくみ出すプロトン。", facts: () => [["NADH あたり", `${M.H_NADH}`], ["コハク酸あたり", `${M.H_SUCC}`]] },
  poison: { text: "シアン化物が複合体 IV を押さえる。電子はシトクロム c で待機し、どこでもプロトンはくみ出されない。", facts: () => [] },
  gradient: { text: "内側より外側にプロトンが多く、外側が正：どちらもプロトンをマトリックスへ押し戻す。", facts: () => [['ΔpH', `${M.PMF.dpH}`], ["Δψ", `${M.PMF.dpsi} V`]] },
  pmfparts: { text: "プロトン1個を戻すときの自由エネルギーを、濃度の部分と電圧の部分に分けたもの。", facts: () => [["ΔpH の部分", `${M.dGchem.toFixed(1)} kJ/mol`], ["Δψ の部分", `${M.dGelec.toFixed(1)} kJ/mol`], ['total', `${M.dGH.toFixed(1)} kJ/mol`]] },
  synmembrane: { text: "内膜と、そこに埋め込まれたプロトンチャネル Fo。", facts: () => [] },
  rotor: { text: "c リングとγ軸は一緒に回る。γの曲がりが、各βの部位を次の形に押し進める。", facts: () => [["c サブユニット", `${M.SYN.c}`], ["1回転あたりの H⁺", `${M.SYN.c}`]] },
  f1: { text: "F₁ の頭部：α サブユニット3つとβ サブユニット3つ。淡色：開いた形、薄い青：ゆるい形（ADP + Pᵢ を保持）、濃い青：きつい形（ATP を合成）。", facts: () => [["1回転あたりの ATP", `${M.SYN.perTurn}`]] },
  hplus: { text: "プロトンが勾配に沿って戻り、そのたびにリングを c サブユニット1つ分回す。", facts: () => [["ATP あたり", `about ${M.hPerATP.toFixed(1)}`]] },
  atp: { text: "開いた部位から放出された ATP。", facts: () => [] },
  sources: { text: "グルコース1分子から得られるすべての ATP を由来別に示す（リンゴ酸–アスパラギン酸シャトルの場合）。", facts: () => [['total', `${M.total(1)}（グリセロール 3-リン酸シャトルでは ${M.total(2)}）`]] },
};
