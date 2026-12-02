// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(n - 1)} × 10<sup>${e}</sup>`; };
const pct = x => `${Math.round(x * 100)}%`;
const CG = M.chargaff(30);

export const PAGES = [
  {
    kicker: "第3章", title: "DNAとその複製", sub: "二重らせんをコピーする",
    body: `
      <p class="lede">遺伝子はDNAの一部分であり、DNAは4種類の塩基の並び順に情報をもつ。その構造を見れば、情報がどのようにコピーされるかが一目でわかる。</p>
      <p>この章では、まず遺伝子がDNAでできていることを示した実験、次に二重らせん、そのコピーのしかたを示した実験、複製フォークで働く装置、作業の規模、そして染色体の末端という特別な問題を順に見ていく。</p>`,
    cam: { target: [ST.helix, 0, 0], az: -14, el: 10, dist: 22 }, lit: 'pairs', look: {}, scene: 'helix',
    fig: "二重らせん",
  },
  {
    kicker: '3.1', title: "遺伝物質", sub: "タンパク質か、DNAか",
    body: `
      <p class="lede">染色体はDNAとタンパク質でできている。1940年代に入っても、多くの生物学者はタンパク質に賭けていた：二十種類のアミノ酸は、4種類の塩基よりも豊かな文字セットに見えたからだ。</p>
      <table class="data">
        <tr><th>年</th><th>人物</th><th>発見</th></tr>
        ${M.HISTORY.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}
      </table>
      <p><b>グリフィス</b>はマウスに肺炎球菌を注射した。生きたS型（病原性）菌はマウスを殺したが、生きたR型（非病原性）菌や熱で殺したS型菌は殺さなかった。ところが熱で殺したS型菌を生きたR型菌と混ぜるとマウスは死に、死んだマウスから生きたS型菌が現れた。死んだ細胞の何かがR型菌を、遺伝的に<b>形質転換</b>したのだ。</p>
      <p><b>エイブリー、マクラウド、マッカーティ</b>は形質転換物質を精製し、分子の種類を1つずつ壊していった。タンパク質やRNAを壊す酵素では活性が残り、DNA分解酵素では失われた。</p>
      <p><b>ハーシーとチェイス</b>は、図にあるように、T2ファージを2通りに標識した。<sup>35</sup>S で育てたファージはタンパク質が標識される（DNAには硫黄がない）。<sup>32</sup>P で育てたファージはDNAが標識される（ほとんどのタンパク質にはリンがない）。ファージを細菌に感染させたあと、ミキサー（ブレンダー）で外殻をはがした。<sup>35</sup>S の大部分は空の外殻とともに液中に残り、<sup>32</sup>P は細胞の中に入って、新しいファージができた。細胞に入って新しいファージをつくらせるのはDNAである。</p>`,
    cam: { target: [ST.phage, -0.2, 0], az: 0, el: 3, dist: 22 }, lit: 'phageDNA', look: {}, scene: 'phage',
    fig: "DNAは中に入り、外殻は外に残る",
  },
  {
    kicker: '3.2', title: "二重らせん", sub: "ワトソン、クリック、フランクリン、ウィルキンス",
    body: `
      <p class="lede">1953年、ジェームズ・ワトソンとフランシス・クリックが、ロザリンド・フランクリンとモーリス・ウィルキンスのX線写真、およびエルヴィン・シャルガフの塩基の定量結果をもとに、この構造を提案した。</p>
      <p>それぞれの鎖はヌクレオチドの連なりで、デオキシリボースという糖、リン酸、4種類の塩基のいずれか1つからなる。塩基は、プリン塩基のアデニン（A）とグアニン（G）、ピリミジン塩基のチミン（T）とシトシン（C）である。ホスホジエステル結合が、ある糖の3′炭素と次の糖の5′炭素をつなぐので、鎖には5′から3′への方向がある。</p>
      <p>2本の鎖は<b>逆平行</b>に互いに巻きつき、塩基は内側にある。AはTと水素結合2本で、GはCと水素結合3本で対をつくる。プリン塩基は必ずピリミジン塩基と向かい合うので、らせんの太さは一定で ${M.HELIX.diameter} nm になる。B型DNAは1回転あたり約 ${M.HELIX.turn} 塩基対で、塩基対の間隔は ${M.HELIX.rise} nm、1回転は ${f(M.PITCH)} nm である。</p>
      <p>この対合が<b>シャルガフの法則</b>を説明する：二本鎖DNAでは A = T、G = C である。ゲノムの ${CG.A}% が A なら、T は ${CG.T}%、G は ${CG.G}%、C は ${CG.C}% になる。（一本鎖のウイルスはこれに従わなくてよい。）</p>
      <p>図の鎖 5′-${M.HELIX.seq}-3′ は ${pct(M.gc(M.HELIX.seq))} が G + C で、相手の鎖と水素結合 ${M.hbonds(M.HELIX.seq)} 本で結ばれている。G + C が多いほど水素結合が増え、鎖を引き離すのに必要な温度も高くなる。</p>
      <p>ヒトの細胞には、ゲノム1組あたり ${sci(M.HUMAN_BP)} 塩基対があり、1塩基対あたり ${M.HELIX.rise} nm とすると、長さはおよそ ${f(M.HUMAN_M, 1)} m になる。ゲノムを2組もつので約 2 m にもなり、それが幅数マイクロメートルの核に収められている。</p>
      <p>ワトソンとクリックは、有名な控えめな一文で論文を結んだ：この対合は「遺伝物質のコピーの仕組みの可能性を、ただちに示唆する」。</p>`,
    cam: { target: [ST.helix, 0, 0], az: 0, el: 4, dist: 20 }, lit: 'backbone', look: {}, scene: 'helix',
    fig: "逆平行の鎖と対になる塩基",
  },
  {
    kicker: '3.3', title: "半保存的複製", sub: "メセルソンとスタール、1958年",
    body: `
      <p class="lede">それぞれの鎖が鋳型になるなら、できた二重らせんは、古い鎖を1本残し、新しい鎖を1本得ているはずだ。マシュー・メセルソンとフランクリン・スタールは、窒素の同位体を使ってこれを確かめた。</p>
      <p>彼らは<i>大腸菌</i>を <sup>15</sup>N で何世代も育てて、DNAをすべて重くし、次に <sup>14</sup>N に移して、世代ごとに試料をとった。塩化セシウムの密度勾配中で遠心すると、DNAは自分の密度と同じ位置に集まる：重いDNAは ${M.MS.rho.heavy} g/cm³、軽いDNAは ${M.MS.rho.light} の位置である。</p>
      <table class="data">
        <tr><th>世代</th><th>重い</th><th>中間</th><th>軽い</th></tr>
        ${[0, 1, 2, 3, 4].map(n => { const s = M.semi(n); return `<tr><td>${n}</td><td>${pct(s.heavy)}</td><td>${pct(s.hybrid)}</td><td>${pct(s.light)}</td></tr>`; }).join('')}
      </table>
      <p>1世代後には、中間の ${M.MS.rho.hybrid} の位置にバンドが1本だけ現れた：どの分子も、半分が古く半分が新しい。2世代後には、半分が中間、半分が軽いものになった。<i>n</i> ≥ 1 世代後の中間型の割合は 2/2<sup><i>n</i></sup> である。もとの2本の鎖は失われず、互いに再び対をつくることもないからだ。</p>
      <p>ほかの仮説は成り立たない。<b>保存的</b>複製（古い二重らせんがそのまま残る）なら、1世代後に重いバンドと軽いバンドができ、中間はない。<b>分散的</b>複製（各鎖に古い部分と新しい部分が混ざる）なら、どの世代でもバンドは1本で、世代ごとに軽い側へ移るが、2本に分かれることはない。2世代目の結果が、これを否定する。</p>`,
    cam: { target: [ST.ms, 0, 0], az: 0, el: 3, dist: 21 }, lit: 'bands', look: {}, scene: 'ms',
    fig: "重い、中間、軽い",
  },
  {
    kicker: '3.4', title: "複製フォーク", sub: "先導鎖とラギング鎖",
    body: `
      <p class="lede">DNAポリメラーゼはヌクレオチドを3′末端にしか付けられないので、新しい鎖は5′ → 3′ の向きに伸びる。また、何もないところから鎖を始めることもできない。フォークの2本の鎖が2通りの方法でつくられるのは、この2つの規則のためである。</p>
      <p><b>ヘリカーゼ</b>が親のらせんをほどき、一本鎖DNA結合タンパク質が鎖を離したままに保つ。フォークの前方では<b>トポイソメラーゼ</b>がDNAを切って再びつなぎ、ねじれを解消する。</p>
      <p><b>プライマーゼ</b>が短いRNAの<b>プライマー</b>を合成して、ポリメラーゼに3′末端を与える。すると<b>先導鎖</b>は、1つのプライマーから、フォークに向かって連続的に伸びる。</p>
      <p>もう一方の鋳型は逆向きに走っている。その新しい鎖、つまり<b>ラギング鎖</b>は断片としてつくられ、断片はそれぞれフォーク近くの新しいプライマーから始まって、フォークから離れる向きに伸びる。これが<b>岡崎フラグメント</b>で、長さは細菌で ${M.OKAZAKI.bacteria[0]}～${big(M.OKAZAKI.bacteria[1])} ヌクレオチド、真核生物で ${M.OKAZAKI.eukaryotes[0]}～${M.OKAZAKI.eukaryotes[1]} ヌクレオチドである。</p>
      <p><i>大腸菌</i>では、DNAポリメラーゼIIIが両方の鎖をつくり、DNAポリメラーゼIが各RNAプライマーをDNAに置き換え、<b>DNAリガーゼ</b>が断片どうしの切れ目をふさぐ。</p>
      <table class="data">
        <tr><th>酵素</th><th>はたらき</th></tr>
        <tr><td>ヘリカーゼ</td><td>鎖を分離する</td></tr>
        <tr><td>トポイソメラーゼ</td><td>フォークの前方の巻きすぎを解消する</td></tr>
        <tr><td>プライマーゼ</td><td>RNAプライマーをつくる</td></tr>
        <tr><td>DNAポリメラーゼIII</td><td>プライマーを 5′ → 3′ の向きに伸ばし、校正する</td></tr>
        <tr><td>DNAポリメラーゼI</td><td>プライマーを取り除き、隙間をDNAで埋める</td></tr>
        <tr><td>DNAリガーゼ</td><td>岡崎フラグメントをつなぐ</td></tr>
      </table>`,
    cam: { target: [ST.fork, -1.4, 0], az: 0, el: 3, dist: 29 }, lit: 'lagging', look: {}, scene: 'fork',
    fig: "連続的な鎖と、断片の鎖",
  },
  {
    kicker: '3.5', title: "複製起点と速さ", sub: "起点が1つの場合と、数万の場合",
    body: `
      <p class="lede">複製は<b>複製起点</b>から始まり、そこから両方向に進むので、起点1つにつきフォークが2つできる。</p>
      <p><i>大腸菌</i>の染色体は ${big(M.ECOLI.bp)} 塩基対の環状で、起点は1つ、<i>oriC</i> だけである。2つのフォークはそれぞれ毎秒約 ${big(M.ECOLI.fork)} ヌクレオチドの速さで進み、起点の反対側で出会う：</p>
      <div class="eq">${tex(String.raw`t = \frac{${(M.ECOLI.bp / 1e6).toFixed(2)} \times 10^{6}}{2 \times ${M.ECOLI.fork}\ \text{s}^{-1}} \approx ${Math.round(M.ECOLI_S / 60)}\ \text{min}`)}</div>
      <p>ところが栄養豊富な培地では、<i>大腸菌</i>は約20分ごとに分裂する。前の複製が終わる前に <i>oriC</i> で次の複製を始めることで、それを可能にしている。</p>
      <p>ヒトの二倍体細胞には約 ${sci(M.HUMAN.bp)} 塩基対があり、フォークは遅く、速くても毎秒約 ${M.HUMAN.fork} ヌクレオチドである。起点が1つだけだとすると、コピーには次の時間がかかる</p>
      <div class="eq">${tex(String.raw`\frac{${(M.HUMAN.bp / 1e9).toFixed(1)} \times 10^{9}}{2 \times ${M.HUMAN.fork}\ \text{s}^{-1}} = ${(M.HUMAN_ONE / 1e7).toFixed(1)} \times 10^{7}\ \text{s}`)}</div>
      <p>つまり約 ${f(M.HUMAN_ONE / 3.156e7, 1)} 年である。</p>
      <p>S期は約8時間である。すべての起点が同時に働いたとしても、${big(Math.ceil(M.HUMAN_MIN_ORIGINS / 50) * 50)} を超える起点が必要になる。ヒトの細胞には数万の起点がある。図のように、複製バブルは広がって合流する。</p>`,
    cam: { target: [ST.ori, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'linear', look: {}, scene: 'ori',
    fig: "起点が1つの環と、起点が多数ある線",
  },
  {
    kicker: '3.6', title: "テロメア", sub: "末端複製問題",
    body: `
      <p class="lede">線状染色体のいちばん端では、ラギング鎖の最後のプライマーの先にはDNAがないので、そのプライマーを置き換えることができない。複製のたびに、新しい鎖は鋳型より少しずつ短くなる。</p>
      <p>染色体の末端は<b>テロメア</b>でおおわれている。テロメアは短い繰り返し配列が数千回続いたもので、ヒトでは 5′-${M.TELO.repeat}-3′、長さは約 ${M.TELO.kb[0]}～${M.TELO.kb[1]} kb で、末端は3′突出になっている。テロメアは緩衝材の役目をする：遺伝子の代わりにテロメアが短くなり、そこに結合したタンパク質が、末端を切れた染色体と取り違えられないようにしている。</p>
      <p>1984年にエリザベス・ブラックバーンとキャロル・グライダーが発見した<b>テロメラーゼ</b>が、テロメアを元に戻す。これは逆転写酵素で、自前のRNA鋳型（ヒトでは 3′-${M.TELO.template}-5′）をもつ。鋳型を3′突出と対合させ、3′末端に繰り返し配列を1つ加え、ずれて、また繰り返す。そのあとはプライマーゼとポリメラーゼが、もう一方の鎖を埋めることができる。</p>
      <p>生殖細胞と幹細胞はテロメラーゼを働かせ続けるが、ほとんどの体細胞は働かせず、分裂のたびにテロメアが短くなる。培養したヒトの細胞は、約 ${M.TELO.hayflick[0]}～${M.TELO.hayflick[1]} 回分裂すると分裂をやめる（ヘイフリック限界）。がんの約85～90%はテロメラーゼを再びオンにしており、これは腫瘍がこの限界から逃れる方法の1つである。</p>`,
    cam: { target: [ST.telo, 0.3, 0], az: 0, el: 3, dist: 22 }, lit: 'telomerase', look: {}, scene: 'telo',
    fig: "テロメラーゼは TTAGGG を付け加える",
  },
];

export const PLATES = {
  backbone: { text: "二本の糖-リン酸骨格は逆向きに走る：一方は左から右へ 5′→3′、もう一方は 3′→5′。", facts: () => [["1回転あたりの塩基対", `${M.HELIX.turn}`], ['rise', `1塩基対あたり ${M.HELIX.rise} nm`], ['diameter', `${M.HELIX.diameter} nm`]] },
  pairs: { text: "塩基対：A（赤）とT（青）、G（黒）とC（灰）。プリン塩基は必ずピリミジン塩基と向かい合う。", facts: () => [["G + C", pct(M.gc(M.HELIX.seq))], ["水素結合", `${M.hbonds(M.HELIX.seq)}`], ["A–T、G–C", "結合2本と3本"]] },
  bacterium: { text: "ファージT2に攻撃される大腸菌の細胞。", facts: () => [["感染後に内側にあるもの", '³²P'], ["ブレンダー後に外側にあるもの", "³⁵S の大部分"]] },
  coat: { text: "ファージのタンパク質の外殻。一方の実験では ³⁵S で標識された。注入のあと外に残り、ブレンダーではがれ落ちる。", facts: () => [["標識：", "³⁵S（メチオニン、システインの硫黄）"]] },
  phageDNA: { text: "ファージのDNA。もう一方の実験では ³²P で標識された。細胞に入り、新しいファージをつくらせる。", facts: () => [["標識：", "³²P（リン酸骨格）"]] },
  tube: { text: "塩化セシウムの遠心管。強く遠心すると密度勾配ができ、DNAは自分の密度と同じ位置に集まる。", facts: () => Object.entries(M.MS.rho).map(([k, v]) => [k, `${v} g/cm³`]) },
  bands: { text: "DNAのバンドと、それぞれが含む二重らせん：¹⁵N の鎖は青、¹⁴N の鎖は赤。バンドの太さがDNAの割合を表す。", facts: s => { const n = M.genAt(s.c), r = M.semi(n); return [['generation', `${n}`], ['heavy', pct(r.heavy)], ['hybrid', pct(r.hybrid)], ['light', pct(r.light)]]; } },
  templates: { text: "フォークでほどかれた2本の親鎖。それぞれがコピーされる。3′末端と5′末端は逆向きにある。", facts: () => [["新しい鎖が伸びる", "5′ → 3′ の向きだけ"]] },
  leading: { text: "先導鎖。1つのプライマーから、フォークに向かって連続的につくられる。", facts: s => [['made', `${Math.round(100 * (M.leadTip(M.phase(s.c, M.FORK.run)) - M.FORK.left) / (M.FORK.knee - 0.2 - M.FORK.left))}%`]] },
  lagging: { text: "ラギング鎖。フォークから離れる向きに岡崎フラグメントとしてつくられ、各フラグメントは自分のプライマーから始まり、あとでリガーゼがつなぐ。", facts: () => [['bacteria', `${M.OKAZAKI.bacteria.join('–')} nt`], ['eukaryotes', `${M.OKAZAKI.eukaryotes.join('–')} nt`]] },
  primers: { text: "RNAプライマー（青）。プライマーゼがつくる数ヌクレオチドのRNA。あとでDNAポリメラーゼIがDNAに置き換える。", facts: () => [["分泌する器官：", 'primase'], ["除去するもの：", "DNAポリメラーゼI"]] },
  enzymes: { text: "ヘリカーゼ（フォークにある環）、トポイソメラーゼ（その前方）、リガーゼ（断片をふさぐ濃い点）。", facts: () => [['helicase', 'unwinds'], ['topoisomerase', "ねじれを解消する"], ['ligase', "切れ目をふさぐ"]] },
  circle: { text: "細菌の染色体：環が1つ、複製起点が1つ。2つのフォークが環に沿って進み、終結部で出会う。", facts: () => [["大腸菌", `${big(M.ECOLI.bp)} bp`], ['time', `≈ ${Math.round(M.ECOLI_S / 60)} 分`]] },
  linear: { text: "真核生物の染色体の一部。4つの複製起点が別々の時刻に働き、複製バブルが広がって合流する。", facts: () => [["起点が1つの場合、ヒト", `≈ ${f(M.HUMAN_ONE / 3.156e7, 1)} 年`], ["必要な複製起点の数", `> ${big(Math.ceil(M.HUMAN_MIN_ORIGINS / 50) * 50)}`]] },
  chromEnd: { text: "染色体の末端：3′末端の鎖が突き出ており、もう一方は最後のプライマーが除かれると完成できない。", facts: () => [["ヒトの繰り返し配列", `5′-${M.TELO.repeat}-3′`], ['length', `${M.TELO.kb.join('–')} kb`]] },
  telomerase: { text: "テロメラーゼ：タンパク質（逆転写酵素）とRNA。RNAは3′突出と対合し、新しい繰り返し配列の鋳型になる。", facts: () => [["RNA鋳型", `3′-${M.TELO.template}-5′`]] },
  newRepeats: { text: "テロメラーゼが付け加えた繰り返し配列。1ヌクレオチドずつ、TTAGGG がくり返される。", facts: s => [["追加された繰り返し", `${Math.floor(M.teloAdded(M.phase(s.c, M.TELO.run)))}`]] },
};
