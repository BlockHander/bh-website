// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const G = M.GENE, cod = s => M.codons(s).join(' ');
const sp = s => s.match(/.{1,3}/g).join(' ');
const mutRow = m => {
  const wc = M.codons(M.MUT.wt), mc = M.codons(m.seq), j = Math.floor(m.at / 3);
  return `<tr><td>${m.name}</td><td>${wc[j]} → ${mc[j]}</td><td>${m.protein.join('-')}${m.protein.length < M.WT_PROTEIN.length ? ' (stop)' : ''}</td></tr>`;
};
const gelRows = M.LADDER.map(bp => `<td>${M.migrate(bp).toFixed(1)}</td>`).join('');

export const PAGES = [
  {
    kicker: "第6章", title: "遺伝子の発現と調節", sub: "DNAからタンパク質へ",
    body: `
      <p class="lede">遺伝子とは、塩基の配列が RNA、そして多くの場合タンパク質を表す DNA の領域です。発現には2つの段階があります。DNA から RNA への<b>転写</b>と、RNA からタンパク質への<b>翻訳</b>です。</p>
      <p>図は回転する二重らせんの一部です。2本の鎖は中央の塩基対でつながれていて、その塩基の並びが情報です。</p>
      <p>この章ではその情報をたどります。DNA の構造（6.1）と複製（6.2）、遺伝子が RNA（6.3）とタンパク質（6.4）に読み取られるしくみ、細胞がどの遺伝子を読むか決めるしくみ（6.5、6.6）、配列が変わると何が起こるか（6.7）、そして実験室で DNA を切り、増やし、分けるしくみ（6.8）です。</p>`,
    cam: { target: [ST.dna, 0.2, 0], az: 14, el: 10, dist: 32 }, lit: 'pairs', look: {}, scene: 'dna',
    fig: "二重らせん",
  },
  {
    kicker: '6.1', title: "DNAとRNA", sub: "DNAとRNAの構造",
    body: `
      <p class="lede">DNA、そして一部のウイルスでは RNA が、細胞の遺伝情報です。どちらも<b>ヌクレオチド</b>の鎖で、ヌクレオチドは糖、リン酸、窒素を含む塩基からできています。</p>
      <p>糖とリン酸が交互につながって<b>骨格</b>をつくります。各鎖には向きがあり、遊離のリン酸をもつ<b>5′</b>末端と、糖に遊離の –OH をもつ<b>3′</b>末端があります。DNA の2本の鎖は互いに逆向き（<b>逆平行</b>）に走り、ねじれて二重らせんになります。</p>
      <p>塩基は中央で水素結合により対をつくります。<b>A と T</b>（2本の結合）、<b>G と C</b>（3本）です。A と G は環を2つもつ<b>プリン塩基</b>、C、T、U は環を1つもつ<b>ピリミジン塩基</b>です。どの対もプリン1つとピリミジン1つなので、らせんの幅は一定（約 2 nm）で、${M.HELIX.turn} 塩基対ごとに1回転します。</p>
      <p><b>シャルガフの法則。</b>この対合のため、二本鎖 DNA では A = T、G = C になります。試料の A が ${M.CHARGAFF.A}% なら T も ${M.CHARGAFF.T}% で、残りの ${100 - 2 * M.CHARGAFF.A}% は等分されて G が ${M.CHARGAFF.G}%、C が ${M.CHARGAFF.C}% です。</p>
      <table class="data">
        <tr><th></th><th>DNA</th><th>RNA</th></tr>
        <tr><td>糖</td><td>デオキシリボース</td><td>リボース</td></tr>
        <tr><td>塩基</td><td>A、T、G、C</td><td>A、U、G、C</td></tr>
        <tr><td>鎖</td><td>2本、二重らせん</td><td>通常は1本</td></tr>
      </table>
      <p>原核生物は DNA を1本の<b>環状</b>染色体として保持し、真核生物は核内で複数の<b>線状</b>染色体としてヒストンタンパク質に巻きつけて保持します。どちらも<b>プラスミド</b>（染色体の外にある小さな環状の二本鎖 DNA）をもつことがあります。</p>`,
    cam: { target: [ST.dna, -0.4, 0], az: -8, el: 6, dist: 30 }, lit: 'backbone', look: {}, scene: 'dna',
    fig: "DNAと1本のRNA鎖",
  },
  {
    kicker: '6.2', title: "DNAの複製", sub: "複製",
    body: `
      <p class="lede">複製は<b>半保存的</b>です。新しい二重らせんはそれぞれ、古い鎖を1本残し、それを鋳型として塩基対合でつくられた新しい鎖を1本得ます。</p>
      <p><b>複製フォーク</b>では、<b>ヘリカーゼ</b>が親のらせんをほどき、塩基間の水素結合を切ります。フォークの前方では<b>トポイソメラーゼ</b>が、ほどくことで生じるねじれを解消します。</p>
      <p><b>DNA ポリメラーゼ</b>は鎖の 3′ 末端にしかヌクレオチドを付加できないため、新しい鎖は 5′→3′ の向きにしか伸びません。また、何もない所から鎖を始められず、足場となる短い<b>RNA プライマー</b>（青）が必要です。</p>
      <p>2本の鋳型は逆向きに走るので、2本の新しい鎖（赤）は異なる方法でつくられます。</p>
      <table class="data">
        <tr><th></th><th>リーディング鎖</th><th>ラギング鎖</th></tr>
        <tr><td>向き</td><td>フォークに向かう</td><td>フォークから離れる</td></tr>
        <tr><td>合成</td><td>連続的、プライマー1つ</td><td>断片ごと、それぞれにプライマー</td></tr>
      </table>
      <p>ラギング鎖の断片が<b>岡崎フラグメント</b>です。RNA プライマーは DNA に置き換えられ、<b>DNA リガーゼ</b>が断片間の隙間をつないで1本の連続した鎖にします。</p>
      <p>DNA ポリメラーゼは校正もするため、複製の誤りはまれですが、ゼロにはなりません。残った誤りが突然変異です（6.7）。</p>`,
    cam: { target: [ST.fork, 0, 0], az: -4, el: 8, dist: 42 }, lit: 'lagging', look: {}, scene: 'fork',
    fig: "複製フォーク",
  },
  {
    kicker: '6.3', title: "DNAからRNAへ", sub: "転写とRNAのプロセシング",
    body: `
      <p class="lede"><b>転写</b>では、RNA ポリメラーゼが遺伝子の位置で DNA を開き、片方の鎖の RNA コピーをつくります。</p>
      <p>RNA ポリメラーゼは<b>プロモーター</b>に結合し、<b>鋳型鎖</b>を 3′→5′ に読み取って、RNA を 5′→3′ に合成します。対合は A に U、T に A、G に C、C に G です。ターミネーターで停止します。RNA の配列は、もう一方の<b>コード鎖</b>と同じで、T が U になります。</p>
      <table class="data">
        <tr><th>コード鎖 5′→3′</th><td>${sp(G.coding)}</td></tr>
        <tr><th>鋳型鎖 3′→5′</th><td>${sp(G.template)}</td></tr>
        <tr><th>mRNA 5′→3′</th><td>${cod(G.mrna)}</td></tr>
      </table>
      <p>タンパク質の合成には3種類の RNA が関わります。<b>mRNA</b>は遺伝子の情報を運び、<b>tRNA</b>はアミノ酸を運び、<b>rRNA</b>はリボソームの中核をなします。</p>
      <p><b>プロセシング。</b>真核生物では、最初の転写産物である pre-mRNA が核を出る前に修飾されます。<b>5′ キャップ</b>（修飾されたグアニンヌクレオチド）と<b>ポリ A 尾部</b>が付加されて、保護と翻訳の促進がなされ、<b>イントロン</b>がスプライシングで除かれて<b>エキソン</b>がつなげられます。下の pre-mRNA は ${M.PRE_NT} ヌクレオチドで、エキソンの合計は ${M.EXON_NT} です。</p>
      <p><b>選択的スプライシング</b>により、どのエキソンを残すかで、1つの遺伝子から異なる mRNA、つまり異なるタンパク質をつくることができます。</p>`,
    cam: { target: [ST.tx, -0.2, 0], az: -4, el: 6, dist: 38 }, lit: 'transcript', look: {}, scene: 'tx',
    fig: "転写、そしてスプライシング",
  },
  {
    kicker: '6.4', title: "RNAからタンパク質へ", sub: "翻訳",
    body: `      <p class="lede"><b>翻訳</b>では、リボソームが mRNA を3塩基ずつ読み取り、1つの<b>コドン</b>が1つのアミノ酸に対応します。</p>
      <p><b>開始。</b>小サブユニットが mRNA に結合して<b>開始コドン</b> AUG を見つけます。メチオニンを運ぶ最初の tRNA がこれと対合し、大サブユニットが加わります。</p>
      <p><b>伸長。</b>各 tRNA は、1つのコドンと対合する<b>アンチコドン</b>をもち、そのコドンのアミノ酸を運びます。新しい tRNA が A 部位に入り、リボソームは伸びていく鎖をそのアミノ酸と<b>ペプチド結合</b>でつなぎます。リボソームは3′末端の方向へ1コドン分進み、空になった tRNA は E 部位から離れます。</p>
      <p><b>終結。</b><b>終止コドン</b>（UAA、UAG、UGA）には対合する tRNA がなく、放出因子がポリペプチドを解放します。</p>
      <table class="data">
        <tr><th>mRNA</th>${M.codons(G.mrna).map(c => `<td>${c}</td>`).join('')}</tr>
        <tr><th>アミノ酸</th>${M.codons(G.mrna).map(c => `<td>${M.CODE[c]}</td>`).join('')}</tr>
      </table>
      <p>暗号は遺伝暗号表から読み取ります。この暗号はほぼ<b>普遍的</b>で、細菌でも人でも同じコドンが同じアミノ酸を表します。そのため、ヒトの遺伝子を細菌で発現させることができます。また、暗号には重複があり、20種類のアミノ酸に対して61個のコドンがあります。</p>
      <p>原核生物では、mRNA がまだ転写されている間にリボソームが翻訳を始めます。HIV などの<b>レトロウイルス</b>は、まず流れを逆向きにします。逆転写酵素がウイルスの RNA を DNA に写し取り、その DNA が宿主のゲノムに組み込まれます。</p>`,
    cam: { target: [ST.tl, 0.9, 0], az: -6, el: 8, dist: 34 }, lit: 'trna', look: {}, scene: 'tl',
    fig: "mRNA上を進むリボソーム",
  },
  {
    kicker: '6.5', title: "遺伝子のオンとオフの切り替え", sub: "遺伝子発現の調節",
    body: `      <p class="lede">細胞はすべての遺伝子を常に発現しているわけではありません。DNA 上の<b>調節配列</b>に<b>調節タンパク質</b>が結合し、転写を促進したり抑制したりします。</p>
      <p><b><i>lac</i> オペロン</b>は<i>大腸菌</i>の<b>オペロン</b>です。1つのはたらき（ラクトースの利用）にかかわる遺伝子が、1つのプロモーターと1つの<b>オペレーター</b>のもとにあり、1本の mRNA として転写されます。これは<b>誘導性</b>で、通常はオフです。</p>
      <table class="data">
        <tr><th>条件</th><th>リプレッサー</th><th><i>lacZYA</i></th></tr>
        ${M.LAC_CASES.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p><b>リプレッサー</b>は別の遺伝子 <i>lacI</i> でつくられ、オペレーターに結合して RNA ポリメラーゼをさえぎります。ラクトースがあると、そこからできるアロラクトースがリプレッサーに結合して形を変えます。リプレッサーははずれ、遺伝子が転写されます。（グルコースも少ないときに、転写は最も強くなります。）</p>
      <p><b><i>trp</i> オペロン</b>は<b>抑制性</b>で、通常はオンです。そのリプレッサーは不活性な状態でつくられます。トリプトファンが豊富なときはトリプトファンがこれに結合し、リプレッサーがオペレーターに結合して、トリプトファンをつくる遺伝子がオフになります。</p>
      <p><b>エピジェネティックな変化</b>は、配列を変えずに遺伝子を調節します。ヒストンの<b>アセチル化</b>はヒストンに巻かれた DNA をゆるめて転写を可能にし、DNA の<b>メチル化</b>は通常その遺伝子を沈黙させます。これらの目印は元に戻すことができ、細胞分裂のときに引き継がれることもあります。</p>`,
    cam: { target: [ST.lac, 0.8, 0], az: -4, el: 7, dist: 38 }, lit: 'repressor', look: {}, scene: 'lac',
    fig: "ラクトースオペロン",
  },
  {
    kicker: '6.6', title: "1つのゲノム、多様な細胞", sub: "遺伝子発現と細胞の分化",
    body: `      <p class="lede">体のほぼすべての細胞は同じ遺伝子をもっています。細胞が異なるのは、発現する遺伝子が異なるからです。</p>
      <p>真核生物の遺伝子は<b>転写因子</b>によってオンになります。基本転写因子は RNA ポリメラーゼが<b>プロモーター</b>に結合するのを助けます。特異的な<b>活性化因子</b>は<b>エンハンサー</b>に結合します。エンハンサーは数千塩基も離れていることがあり、DNA が曲がって活性化因子がプロモーターの転写装置に触れ、転写が増えます。リプレッサーは結合して転写をさえぎります。</p>
      <p>図では、クロマチンは凝縮して沈黙しています。アセチル基（赤）がヒストンをゆるめ、活性化因子（青）がエンハンサーに結合し、DNA がループをつくって mRNA が合成されます。</p>
      <table class="data">
        <tr><th>細胞</th>${M.TISSUES.genes.map(g => `<th>${g}</th>`).join('')}</tr>
        ${Object.entries(M.TISSUES.cells).map(([c, on]) => `<tr><td>${c}</td>${on.map(x => `<td>${x ? 'on' : '—'}</td>`).join('')}</tr>`).join('')}
      </table>
      <p>細胞の種類ごとに転写因子の組み合わせが異なり、したがってはたらく遺伝子とタンパク質の組み合わせも異なります。同じ調節配列をもつ遺伝子は同じ因子に応答するので、1つのシグナルでひとまとまりのプログラム全体を同時にオンにできます。</p>
      <p>発現は転写のあとにも調節されます。<b>低分子 RNA</b>（マイクロ RNA など）は特定の mRNA と対合し、その翻訳をさえぎったり、分解させたりします。</p>`,
    cam: { target: [ST.spec, 0.8, 0], az: -4, el: 7, dist: 38 }, lit: 'enhancer', look: {}, scene: 'spec',
    fig: "エンハンサーがループしてプロモーターに近づく",
  },
  {
    kicker: '6.7', title: "塩基配列が変わるとき", sub: "突然変異",
    body: `      <p class="lede"><b>突然変異</b>とは、DNA の塩基配列の変化です。遺伝子がつくるタンパク質を変え、その結果、表現型を変えることがあります。</p>
      <p>図では mRNA ${cod(M.MUT.wt)} を変異させます。これは ${M.WT_PROTEIN.join('-')} をコードしています。</p>
      <table class="data">
        <tr><th>変異</th><th>コドン</th><th>タンパク質</th></tr>
        ${M.MUTANTS.map(mutRow).join('')}
      </table>
      <p><b>サイレント</b>置換は、コドンを同じアミノ酸を指す別のコドンに変えます。<b>ミスセンス</b>置換は、アミノ酸を1つ変えます。GAG → GUG（グルタミン酸からバリン）は、ヘモグロビンの鎌状赤血球の変異です。<b>ナンセンス</b>置換は終止コドンをつくり、タンパク質を短く切ってしまいます。1塩基の挿入や欠失は<b>フレームシフト</b>で、それ以降のすべてのコドンが誤った読み枠で読まれます。</p>
      <p>突然変異は、複製や修復の誤り、放射線や化学物質によって生じます。生物が必要とすることとは無関係にランダムに起こり、その影響は環境によって有害にも中立にも有益にもなります。突然変異は遺伝的変異のもとになるものです。</p>
      <p>染色体全体も変化します。減数分裂での<b>不分離</b>は配偶子に染色体を1本多く、または少なくもたせます。21トリソミー（ダウン症候群）がその例です。細菌は横方向にも遺伝子を得ます。<b>形質転換</b>（DNA の取り込み）、<b>形質導入</b>（ウイルスによる運搬）、<b>接合</b>（細胞から細胞へ）、<b>転位</b>（ゲノム内での遺伝子の移動）です。</p>`,
    cam: { target: [ST.mut - 0.5, 0.3, 0], az: -4, el: 6, dist: 34 }, lit: 'mutant', look: {}, scene: 'mut',
    fig: "1つの遺伝子に起きた4種類の突然変異",
  },
  {
    kicker: '6.8', title: "DNAを読み取り、複製する", sub: "バイオテクノロジー",
    body: `      <p class="lede">DNA の性質から、4つの実験手法が生まれました。</p>
      <p><b>ゲル電気泳動</b>は DNA を大きさで分けます。DNA はリン酸のために負に帯電しているので、電場の中では + 極へ向かって進みます。ゲルは長い断片を短い断片より強く引きとめるので、最も短いものが最も遠くまで進みます。大きさがわかっている<b>ラダー</b>を試料のとなりで泳動します。移動距離は大きさの対数に比例して一定に減ります。</p>
      <table class="data">
        <tr><th>大きさ (bp)</th>${M.LADDER.map(b => `<td>${b}</td>`).join('')}</tr>
        <tr><th>距離 (mm)</th>${gelRows}</tr>
      </table>
      <p>ウェルから ${M.UNKNOWN.d} mm にあるバンドは、500 bp と 300 bp のバンドの間にあります。直線から読み取ると約 ${Math.round(M.sizeAt(M.UNKNOWN.d) / 10) * 10} bp です。図では、犯行現場の試料のバンドが容疑者2のバンドと一致しています。</p>
      <p><b>PCR</b>（ポリメラーゼ連鎖反応）は、選んだ DNA の一部を増やします。${M.PCR.steps[0][1]} °C に加熱して鎖を分離し、約 ${M.PCR.steps[1][1]} °C に冷ましてプライマーを標的の両側に結合させ、次に ${M.PCR.steps[2][1]} °C で耐熱性の DNA ポリメラーゼにそれらを伸長させます。1サイクルごとに標的は2倍になり、${M.PCR.cycles} サイクルで1コピーが ${M.copies(M.PCR.cycles)} になり、30サイクルでは約 ${(M.copies(30) / 1e9).toFixed(2)} 十億になります。</p>
      <p><b>細菌の形質転換</b>は、プラスミドに載せた遺伝子を細菌に入れます。多くの場合、抗生物質耐性遺伝子も一緒に入れ、形質転換した細胞だけが抗生物質入りのプレートで増えるようにします。</p>
      <p><b>DNA シーケンシング</b>は塩基の並びを読み取ります。</p>`,
    cam: { target: [ST.bio + 0.6, 0, 0], az: -4, el: 6, dist: 36 }, lit: 'bands', look: {}, scene: 'bio',
    fig: "ゲルとPCRによる倍加",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const deg = c => `${Math.round(M.mod(M.helixTurn(c) * 180 / Math.PI, 360))}°`;
const tlNow = s => { const S = M.tlState(s.c), c = M.codons(G.mrna); return { S, A: S.stage === 'init' ? '—' : c[S.p + 1], chain: G.protein.slice(0, S.chain).join('-') }; };
const lacNow = s => M.lacState(s.c);
const specNow = s => M.specState(s.c);
export const PLATES = {
  backbone: { text: "どちらの骨格も、糖、リン酸、糖、リン酸の順につながっています。リン酸は負の電荷をもちます。一方の鎖は左から右へ 5′→3′ に、もう一方は右から左へ走っています。", facts: s => [['strands', "2、逆平行"], ['turned', deg(s.c)]] },
  pairs: { text: "A は T と2本の水素結合で、G は C と3本の水素結合で対になります。どの対も、プリン塩基（A、G：環が2つ）とピリミジン塩基（T、C：環が1つ）の組み合わせです。", facts: () => [["表示している塩基対", M.HELIX.seq.length], ["1回転あたり", M.HELIX.turn], ["1塩基対あたりの上昇", `${M.HELIX.rise} nm`]] },
  rna: { text: "RNA は通常1本鎖です。デオキシリボースの代わりにリボースを、チミンの代わりにウラシル（U）をもちます。相手の鎖と対合するのではなく、自分自身で折りたたまれます。", facts: () => [['sequence', M.GENE.mrna.slice(0, 14)], ['strands', 1]] },
  parent: { text: "ほどけた2本の古い鎖です。それぞれが鋳型となり、その塩基が、向かい側にどのヌクレオチドが加わるかを決めます。", facts: () => [["表示している鋳型の塩基", 'grey'], ["各新しい二重らせんに残る", "古い鎖1本"]] },
  leading: { text: "複製フォークに向かって、1つのプライマーから連続的につくられる鎖です。その鋳型は、フォークに向かって 3′→5′ に走っています。", facts: () => [['grows', "5′→3′、フォークに向かう方向"], ['primers', '1']] },
  lagging: { text: "フォークから遠ざかる向きに、短い岡崎フラグメントとしてつくられる鎖です。それぞれ別のプライマーから始まり、のちにリガーゼでつながれます。", facts: s => { const k = Math.floor(s.c / M.FORK.T), o = M.okazaki(k, s.c); return [['grows', "5′→3′、フォークから離れる方向"], ["最も新しい断片", `${Math.round(100 * (o.right - o.left) / M.FORK.frag)}% 合成済み`]]; } },
  primer: { text: "DNA ポリメラーゼは新しい鎖を開始できず、伸ばすことしかできません。短い RNA プライマーが、伸ばすための 3′ 末端を与えます。プライマーはのちに DNA に置きかえられます。", facts: () => [["構成", 'RNA'], ["ラギング鎖で", "断片ごとに1つ"]] },
  pol: { text: "DNA ポリメラーゼは新しい鎖の 3′ 末端にヌクレオチドを加え、それぞれを鋳型に合わせ、進みながら校正します。", facts: () => [['direction', "新生鎖 5′→3′"], ['needs', "鋳型とプライマー"]] },
  helicase: { text: "ヘリカーゼは複製フォークで二重らせんをほどき、塩基対の水素結合を切って鎖を分離します。", facts: () => [['breaks', "塩基間の水素結合"]] },
  topo: { text: "ほどくと、フォークの前方で DNA が過剰にねじれます。トポイソメラーゼがこれを切り、ねじれを解き、つなぎ直して、ひずみを解消します。", facts: () => [['acts', "フォークの前方"]] },
  ligase: { text: "プライマーが置きかわったあとも、2つのフラグメントの間の骨格にはすき間が残ります。DNA リガーゼが共有結合でこれをふさぎます。", facts: () => [['joins', "岡崎フラグメント"]] },
  template: { text: "遺伝子の片方の鎖だけが読み取られます。それが 3′→5′ の鋳型鎖です。もう一方のコーディング鎖は、U が T になっている点を除いて RNA と同じ配列です。", facts: () => [["コード鎖 5′→3′", sp(G.coding)], ["鋳型鎖 3′→5′", sp(G.template)]] },
  rnap: { text: "RNA ポリメラーゼはプロモーターに結合し、DNA の泡状の開いた部分をつくって、RNA ヌクレオチドを 5′→3′ に加えます。DNA ポリメラーゼと違い、プライマーは不要です。", facts: s => { const t = M.txState(s.c); return [["合成されたRNA", `${Math.round(t.u * G.mrna.length)} / ${G.mrna.length} nt`]]; } },
  transcript: { text: "RNA は 5′ 末端から伸びます。新しいヌクレオチドは加わる間に鋳型と対合し、そのあと RNA は鋳型からはがれていきます。", facts: s => { const t = M.txState(s.c), k = Math.round(t.u * G.mrna.length); return [["ここまで", G.mrna.slice(0, k) || '—']]; } },
  splice: { text: "真核生物の前駆体 mRNA は核内で加工されます。5′ キャップとポリ A 尾部が付加され、イントロンが切り出されてエキソンがつながれます。", facts: s => [['pre-mRNA', `${M.PRE_NT} nt`], ["残るエキソン", `${M.EXON_NT} nt`], ["除かれるイントロン", `${M.PRE_NT - M.EXON_NT} nt`], ['spliced', `${Math.round(100 * M.spliceU(s.c))}%`]] },
  mrna: { text: "開始コドン AUG から 5′→3′ の向きに、重ならない3塩基のコドンとして読まれるメッセージです。", facts: () => [['codons', cod(G.mrna)], ['protein', G.protein.join('-')]] },
  ribosome: { text: "rRNA とタンパク質からなる2つのサブユニットです。A 部位は入ってくる tRNA を受け取り、P 部位は鎖をもつ tRNA を保持し、E 部位は出口です。", facts: s => { const n = tlNow(s); return [['stage', { init: 'initiation', elong: 'elongation', term: 'termination' }[n.S.stage]], ["A部位のコドン", n.A]]; } },
  trna: { text: "各 tRNA は1つのアミノ酸を運び、そのアミノ酸のコドンに相補的なアンチコドンをもちます。", facts: s => { const n = tlNow(s); return [["A部位のコドン", n.A], ['brings', n.A === '—' ? '—' : M.CODE[n.A] === 'Stop' ? "なし：終結因子（解離因子）が結合する" : M.CODE[n.A]]]; } },
  chain: { text: "ポリペプチドはアミノ末端（N 末端）から伸びる。各アミノ酸は、リボソームでつくられるペプチド結合によって鎖につながる。", facts: s => [["ここまで", tlNow(s).chain]] },
  lacdna: { text: "lac オペロン：プロモーターとオペレーターに続いて lacZ、lacY、lacA があり、すべてまとめて1本の mRNA に転写される。lacI は独自のプロモーターをもち、リプレッサーをつくる。", facts: s => [['transcription', lacNow(s).txOn ? 'on' : 'off']] },
  operator: { text: "プロモーターと遺伝子の間にある短い DNA 配列。リプレッサーが結合していると、RNA ポリメラーゼは通り抜けられない。", facts: s => [['repressor', lacNow(s).off > 0.5 ? 'off' : 'bound']] },
  lacgenes: { text: "lacZ は β-ガラクトシダーゼ（ラクトースをグルコースとガラクトースに分解する）、lacY はパーミアーゼ（ラクトースを取り込む）、lacA はトランスアセチラーゼをコードする。", facts: s => [["転写中", lacNow(s).txOn ? 'yes' : 'no']] },
  repressor: { text: "lacI によって常につくられる。単独ではオペレーターに結合する。アロラクトースが結合すると形が変わり、オペレーターから離れる。", facts: s => { const L = lacNow(s); return [["アロラクトース結合", L.bound ? 'yes' : 'no'], ["オペレーター上", L.off > 0.5 ? 'no' : 'yes']]; } },
  lactose: { text: "ラクトースが入ってくると、その一部がアロラクトースに変換される。アロラクトースは誘導物質で、オペロンをオンにする信号となる。", facts: s => [['lactose', lacNow(s).lact > 0.5 ? 'present' : 'absent']] },
  lacpol: { text: "RNA ポリメラーゼはプロモーターに結合する。オペレーターが空いているときだけ、遺伝子の中へ進める。", facts: s => [['transcribing', lacNow(s).txOn ? 'yes' : 'no']] },
  lacmrna: { text: "1本の mRNA が3つの遺伝子すべてをもつ（ポリシストロニック）ので、それらのタンパク質は同時につくられる。", facts: () => [["そこにある遺伝子", "lacZ、lacY、lacA"]] },
  chromatin: { text: "真核生物では、DNA はヒストンタンパク質に巻きついてヌクレオソームをつくっている。密に詰まったクロマチンには、RNA ポリメラーゼが近づきにくい。", facts: s => [['state', specNow(s).open > 0.5 ? 'loosened' : 'condensed']] },
  acetyl: { text: "ヒストンにアセチル基が付くと、DNA を保持する力が弱まる。クロマチンがゆるみ、遺伝子が転写されうる。これはエピジェネティックな変化で、元に戻すことができ、配列は変わらない。", facts: s => [['acetylated', specNow(s).open > 0.5 ? 'yes' : 'no']] },
  enhancer: { text: "特異的な転写因子であるアクチベーターが、遺伝子から遠いエンハンサーに結合する。DNA がループをつくり、プロモーターにある RNA ポリメラーゼ複合体に接触できるようになる。", facts: s => [["活性化因子結合", specNow(s).loop > 0.5 ? 'yes' : 'no'], ["DNAがループ状になる", `${Math.round(100 * specNow(s).loop)}%`]] },
  specpol: { text: "RNA ポリメラーゼと基本転写因子がプロモーターに集まる。アクチベーターがないと、転写はゆっくりか、ほとんど起こらない。", facts: s => [['transcribing', specNow(s).tx && specNow(s).loop > 0.9 ? 'yes' : 'no']] },
  specmrna: { text: "この遺伝子の mRNA は、アクチベーターをもつ細胞で、しかもクロマチンが開いている間だけつくられる。", facts: s => [["現在合成されている", specNow(s).tx && specNow(s).loop > 0.9 ? 'yes' : 'no']] },
  codons: { text: "正常な mRNA を、AUG からコドンごとに区切ったもの。", facts: () => [['codons', cod(M.MUT.wt)], ['protein', M.WT_PROTEIN.join('-')]] },
  mutant: { text: "塩基が1つ置き換わった、または1つ加わった同じ mRNA。赤い塩基が変異である。", facts: s => { const m = M.mutState(s.c).m; return [['mutation', m.name], ['sequence', cod(m.seq)]]; } },
  protein: { text: "ビーズ1つがアミノ酸1つ。赤いビーズは正常なタンパク質と異なる。", facts: s => { const m = M.mutState(s.c).m; return [['normal', M.WT_PROTEIN.join('-')], ['mutant', m.protein.join('-')]]; } },
  gel: { text: "試料は − 極側のウェルに入れる。電流を流すと、負に帯電した DNA はゲルの網目を通って + 極へ向かって移動する。", facts: s => [['run', `${Math.round(100 * M.gelU(s.c))}%`]] },
  bands: { text: "各バンドは、同じ長さの多数の DNA 断片からなる。短い断片ほど遠くまで動く。", facts: () => M.LANES.slice(1).map(L => [L.name, L.bands.join(', ') + ' bp']) },
  ladder: { text: "長さが既知の断片を同じゲルで泳動し、ほかの断片の大きさを読み取るのに使う。", facts: () => M.LADDER.map(b => [`${b} bp`, `${M.migrate(b).toFixed(1)} mm`]) },
  pcr: { text: "加熱して鎖を分離し、冷やしてプライマーを結合させ、温めてポリメラーゼに伸長させる。1サイクルごとに標的は2倍になる。", facts: s => { const n = Math.min(Math.floor(M.pcrCycle(s.c)), M.PCR.cycles); return [['cycles', n], ['copies', M.copies(n)]]; } },
};
export const PRACTICE = {};   // the paid questions are in problems/genes.mjs
