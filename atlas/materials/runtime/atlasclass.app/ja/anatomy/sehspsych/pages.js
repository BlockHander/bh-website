// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const f = M.f;
const TS_EX = M.tend(M.NACH, M.PS_EX), DRIVE_P = M.DRIVE_EX.h * M.DRIVE_EX.d;
const lastW = M.CET.weeks;

export const PAGES = [
  {
    kicker: "第14章", title: "スポーツ心理学", sub: "パーソナリティ：特性と状況",
    body: `
      <p class="lede">パーソナリティとは、人をその人らしくし、考え方、感じ方、行動の傾向を形づくる特徴の集まりです。スポーツ心理学者は、それが誰がスポーツをするか、誰が成功するかを予測するかどうかを問います。</p>
      <ul>
        <li><b>特性論</b>は、行動は人の内側にある安定した持続的な特性から生まれると考えます。アイゼンクは2つの次元を示しました。<b>内向–外向</b>と<b>安定–神経症傾向</b>です。その4つの隅は、昔の気質に対応します。</li>
      </ul>
      ${tbl(['type', 'meaning'], M.QUADS.map(q => [q.name, q.is]))}
      <p>特性論は行動をよく予測できません。特性はその人がふだん何をするかを表すもので、ある日に何をするかではないからです。練習では落ち着いている選手が、決勝では攻撃的になることもあります。</p>
      <p><b>相互作用論</b>は両方を組み合わせます。行動は、人と環境の関数で、<b>B = f(P, E)</b> です。図では、青い点が仮のラグビー選手の特性の位置で、赤い点が ${M.SITUATIONS.length} の状況それぞれで生じる行動です。コーチは、パーソナリティ検査だけに頼らず、選手がプレッシャーのもとでどう反応するかを予測するときに、この見方を使います。</p>`,
    cam: { target: [ST.traits + 1, 5.2, 0], az: -6, el: 8, dist: 54 }, lit: 'behavior', look: {}, scene: 'traits',
    fig: "特性と状況",
  },
  {
    kicker: "C.1.1 · IB SEHS HL", title: "パーソナリティを学ぶ", sub: "社会的学習とパーソナリティの変化",
    body: `
      <p class="lede">社会的学習理論（バンデューラ）は、パーソナリティと呼ばれるものの多くを含め、行動は他者を観察し、強化されたものをまねることで学ばれると考えます。</p>
      ${tbl(['process', "何が起こるか"], M.BANDURA.map(b => [b.name, b.is]))}
      <p>図では、青い弧が熟練した手本のショットです。観察者は注意を向け、保持し、再現しようとし、続ける意欲をもちます。試みのたびに前の誤差の ${f(100 * M.MISS_R)}% が残るので、4回目には誤差は最初の ${f(100 * M.miss(3) / M.MISS0)}% になります（例示）。</p>
      <p>手本は、<b>地位が高く</b>（プロ、キャプテン）、観察者に<b>似ていて</b>（年齢、性別、競技）、その行動に対して<b>報われる</b>ときに、最もまねされます。攻撃性、スポーツマンシップ、ショット前のルーティンがチームに広がるのは、こうしてです。</p>
      <p><b>パーソナリティの変化</b>：特性はかなり安定していますが、固定されてはいません。パーソナリティは、成熟、新しい役割や経験（キャプテンになる、けが）、社会的学習によって変わりえます。長期のスポーツ参加は、誠実性や情緒の安定のような特性を育てるかもしれませんが、それらの特性をもつ人がスポーツを選ぶことと区別するのは困難です。</p>`,
    cam: { target: [ST.social - 1.5, 5, 0], az: -6, el: 8, dist: 60 }, lit: 'observer', look: {}, scene: 'social',
    fig: "社会的学習",
  },
  {
    kicker: "C.1.2 · IB SEHS", title: "メンタルタフネス", sub: "4つのC",
    body: `
      <p class="lede">メンタルタフネスは、アスリートがプレッシャーのもとでも好パフォーマンスを続け、挫折を乗り越え、課題に対処できるようにする、態度と価値観の集まりです。広く使われているモデルの1つは、4つの要素、4Cで説明します。</p>
      ${tbl(['component', 'meaning'], M.FOURC.map(c => [c.name, c.is]))}
      <p>図は、プレッシャーが高まるにつれての、2人の仮のアスリートを比べます。どちらも最高の ${f(100 * M.TOUGH.top)}% から始まり、最大のプレッシャーでも、タフなアスリートは ${f(100 * M.toughPerf(M.TOUGH.hi, 1))}%、そうでないアスリートは ${f(100 * M.toughPerf(M.TOUGH.lo, 1))}% に達します（例示）。</p>
      <p>メンタルタフネスは、一部は気質で、一部は育てられるものです。プレッシャーの経験、支えとなる指導、目標設定、イメージ、自己対話といった心理的技能によって育ちます。質問紙で測定され、それは正直な自己報告に頼っています。</p>`,
    cam: { target: [ST.tough, 5, 0], az: -6, el: 8, dist: 54 }, lit: 'toughcurve', look: {}, scene: 'tough',
    fig: "プレッシャー下でのパフォーマンス",
  },
  {
    kicker: "C.1.2 · IB SEHS HL", title: "自己成就予言", sub: "現実になる期待",
    body: `
      <p class="lede">予言の自己成就とは、期待がその期待どおりの結果を引き起こすことです。コーチが選手について抱く信念が、選手への接し方を変え、その接し方が選手を変えます。</p>
      ${tbl(['stage', "何が起こるか"], M.PROPHECY.map(p => [p.name, p.is]))}
      <p>図では、2人の仮のアスリートが同じ得点 ${M.PROPH.start} から始まります。1人は活躍が期待され、ループを1周するごとに ${M.PROPH.up} 点を得ます。もう1人は苦戦が予想され、${M.PROPH.down} 点を失います。${M.PROPH.laps} 周後には、${M.prophHi(M.PROPH.laps)} と ${M.prophLo(M.PROPH.laps)} になり、信念から始まった ${M.prophHi(M.PROPH.laps) - M.prophLo(M.PROPH.laps)} 点の差になります（例示）。</p>
      <p>選手が自分にそうすることもあります。失敗すると思っている選手は、練習が減り、早くあきらめるかもしれません。コーチは、期待を証拠にもとづかせ、すべての選手にフィードバックと努力への称賛を与え、第一印象を見直すことで、悪循環を避けられます。</p>
      <p><b>健康への影響</b>：メンタルタフネスは、ストレスへのよりよい対処、不安や抑うつの低さ、リハビリへのよりよい継続と関連しています。しかし、痛みや苦しみを認めることをためらわせる「タフ」な文化は、選手にけがやメンタルヘルスの問題を隠させることがあります。</p>`,
    cam: { target: [ST.prophecy - 0.5, 5.4, 0], az: -6, el: 8, dist: 58 }, lit: 'loop', look: {}, scene: 'prophecy',
    fig: "自己成就予言",
  },
  {
    kicker: "C.1.2 · IB SEHS HL", title: "帰属理論", sub: "勝敗を説明する",
    body: `
      <p class="lede">帰属とは、人が結果について挙げる理由のことです。ワイナーは、<b>原因の所在</b>（内的か外的か）、<b>安定性</b>（安定か不安定か）、<b>統制可能性</b>で分類しました。</p>
      ${tbl(['cause', 'locus', 'stability', 'control'], M.CAUSES.map(c => [c.name, c.locus, c.stab, c.ctrl]))}
      <p>図は、それぞれの説明を該当するマスに送ります。アスリートは<b>自己奉仕バイアス</b>を示す傾向があります。勝ちは内的な原因（能力、努力）、負けは外的な原因（運、相手）のせいにして、自尊心を守ります。</p>
      <p>帰属は、その後に起こることを左右します。負けを<b>安定した</b>原因のせいにすると、次も同じ結果が予測されます。<b>内的で、安定していて、統制できない</b>原因（「自分は単に十分に上手くない」）のせいにすることをくり返すと、失敗は避けられないという信念、<b>学習性無力感</b>につながることがあります。<b>帰属の再訓練</b>は、失敗を、統制可能で不安定な原因、おもに努力と戦略で説明するよう選手に教え、動機づけを保ちます。</p>`,
    cam: { target: [ST.attrib - 1, 6, 0], az: -6, el: 8, dist: 56 }, lit: 'event', look: {}, scene: 'attrib',
    fig: "ワイナーの帰属",
  },
  {
    kicker: "C.3.1 · IB SEHS", title: "達成動機づけ", sub: "成功に向かうか、失敗を避けるか",
    body: `
      <p class="lede">動機づけとは、努力の方向と強さです。アトキンソンの達成動機づけ理論は、どのアスリートも同時に2つの動機をもつと考えます。<b>成功を求める欲求</b>（NAch、Ms）と<b>失敗を避ける欲求</b>（NAF、Maf）です。</p>
      <p>課題に近づこうとする傾向は、動機、成功の確率 Ps、そして成功の誘因価値 1 − Ps（難しい課題に勝つほうが気分がよい）で決まります。</p>
      <p class="eq">T = (Ms − Maf) × Ps × (1 − Ps)</p>
      <p>計算例：Ms = ${M.NACH.ms}、Maf = ${M.NACH.maf} のアスリートが、Ps = ${M.PS_EX} の課題に向かいます。T = ${f(M.NACH.ms - M.NACH.maf, 1)} × ${M.PS_EX} × ${f(1 - M.PS_EX, 1)} = ${f(TS_EX, 3)} です。Ps = 0.5 では ${f(M.tend(M.NACH, 0.5), 3)} で、このアスリートが感じる最大の値です。</p>
      <ul>
        <li><b>NAchが高い</b>（赤）：挑戦を求め、50:50 に近い課題を好み、失敗しても粘り、リスクをとり、フィードバックを歓迎します。</li>
        <li><b>NAFが高い</b>（青）：T は負になります。50:50 のときに最も消極的で、とても易しい課題（成功が確実）か、ありえないほど難しい課題（失敗しても恥ではない）を選び、すぐにあきらめます。</li>
      </ul>
      <p>コーチは、ほどよく達成できる難しさの課題を設定し、努力に報い、失敗への罰を減らすことで、NAchを高めます。</p>`,
    cam: { target: [ST.achieve - 0.5, 5, 0], az: -6, el: 8, dist: 54 }, lit: 'nach', look: {}, scene: 'achieve',
    fig: "達成動機づけ",
  },
  {
    kicker: "C.3.1 · IB SEHS HL", title: "課題志向と自我志向", sub: "何を成功とみなすか",
    body: `
      <p class="lede">達成目標理論は、成功を判断する仕方がアスリートによって違うと考えます。<b>課題志向</b>のアスリートは、自分自身を基準に判断します。学ぶこと、上達すること、自己ベスト。<b>自我志向</b>のアスリートは、他人を基準に判断します。勝つこと、ライバルを破ること、より有能に見えること。この2つは独立していて、両方が高いアスリートもいます。</p>
      <p>図は、5000 m の仮の走者の、${M.RACES.length} レースのシーズンを示します。タイムは ${M.mmss(M.RACES[0].t)} から ${M.mmss(M.RACES[M.RACES.length - 1].t)} に、${M.GAIN} s 縮まります。しかし、参加者が強くなり、順位は ${M.RACES[0].place} から ${M.RACES[M.RACES.length - 1].place} に下がります。</p>
      <ul>
        <li>課題志向（赤）で読めば、シーズンは着実な成功です。</li>
        <li>自我志向（青）で読めば、失敗に見え、自分の能力が低いと感じていると、不安、挑戦の回避、やめることにつながります。</li>
      </ul>
      <p>課題志向は、粘り、努力、楽しさ、スポーツマンシップと関連があり、高い自我志向は、とくに自信が低いときに、不安や不正の高いリスクと関連があります。課題志向も自我志向も高いのは、トップレベルの選手によく見られるプロフィールです。</p>`,
    cam: { target: [ST.orient - 1, 5.5, 0], az: -6, el: 8, dist: 68 }, lit: 'times', look: {}, scene: 'orient',
    fig: "1シーズン、2通りの読み方",
  },
  {
    kicker: "C.3.2 · IB SEHS", title: "自己決定", sub: "内発的動機づけと外発的動機づけ",
    body: `
      <p class="lede"><b>内発的動機づけ</b>は内側から生じます。活動の楽しさ、興味、挑戦のためにプレーすることです。<b>外発的動機づけ</b>は外から生じます。報酬、トロフィー、称賛、お金、罰を避けること。</p>
      <p>自己決定理論（デシとライアン）は、動機づけを、どれだけ自己決定的かの<b>連続体</b>として扱います。</p>
      ${tbl(['regulation', "選手がプレーする理由…"], M.SDT.map(r => [r.name, r.is]))}
      <p>内発的な端への移行は、3つの<b>基本的心理欲求</b>によります。<b>自律性</b>（選択）、<b>有能感</b>（できると感じる）、<b>関係性</b>（所属）です。図では、3つの欲求がシーズンを通して満たされ、それに伴ってアスリートの動機づけが連続体に沿って動きます。</p>
      <p>より自己決定的な動機づけは、より多くの努力、粘り、楽しさ、ウェルビーイングと、より少ないドロップアウトを予測します。コーチは、選択肢を与え、理由を説明し、有益なフィードバックを与え、チームの絆をつくることで、これを支えます。</p>`,
    cam: { target: [ST.sdt - 0.5, 5.5, 0], az: -6, el: 8, dist: 68 }, lit: 'regmark', look: {}, scene: 'sdt',
    fig: "自己決定の連続体",
  },
  {
    kicker: "C.3.2 · IB SEHS HL", title: "6つのミニ理論", sub: "自己決定理論の構成要素",
    body: `
      <p class="lede">自己決定理論は、6つのミニ理論からできていて、それぞれが動機づけの一部を説明します。</p>
      ${tbl(['mini-theory', 'explains'], M.MINI.map(m => [m.name, m.is]))}
      <p>図は<b>認知的評価理論</b>のはたらきを示します。仮の2つのグループが、興味の得点 ${M.CET.start} から始まります。${M.CET.reward} 週目に、両方が同じ報酬を受け取ります。それが<b>情報的</b>（自分に能力があることを伝える）と感じられたグループでは、興味が ${M.CET.info} に向かって上がり、<b>統制的</b>（「これのためにプレーしている」）と感じられたグループでは、${M.CET.ctrl} に向かって下がります。${lastW} 週目には、${f(M.cet(M.CET.info, lastW))} と ${f(M.cet(M.CET.ctrl, lastW))} になっています（例示）。</p>
      <p>つまり、同じトロフィー、奨学金、称賛でも、与えられ方と受け取られ方によって、内発的動機づけを高めることも低めることもあります。<b>有機的統合理論</b>は、外発的な理由がどのように内在化されるかを説明します。たとえば、親に認められるためにトレーニングしていたジュニアが、自分のために体力をたいせつに思うようになるときです。</p>`,
    cam: { target: [ST.mini - 1, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'info', look: {}, scene: 'mini',
    fig: "認知的評価理論",
  },
  {
    kicker: "C.3.3 · IB SEHS", title: "動機づけの雰囲気", sub: "熟達か、成績か",
    body: `
      <p class="lede">動機づけの雰囲気とは、何が成功とみなされるかについて、コーチ（と親やチームメイト）がつくる空気のことです。</p>
      <ul>
        <li><b>熟達志向</b>（課題関与）の雰囲気は、努力、上達、協力に報います。ミスは学びの一部で、すべての選手に役割があります。</li>
        <li><b>成績志向</b>（自我関与）の雰囲気は、勝つこと、1番になることに報います。ミスは罰せられ、注意は最も能力のある選手に向かい、選手同士が比べられます。</li>
      </ul>
      <p>図では、コーチの雰囲気が2つの間を動き、4つの結果が続きます（100点満点の例示の得点）。</p>
      ${tbl(['outcome', "成績志向の雰囲気", "熟達志向の雰囲気"], M.OUTCOMES.map(o => [o.name, o.lo, o.hi]))}
      <p>熟達志向の雰囲気は、とくに若いアスリートで、より多くの楽しさ、努力、粘りと、より少ない不安とドロップアウトに、一貫して結びついています。これをつくるための枠組みの1つが TARGET で、<b>T</b>asks（課題）、<b>A</b>uthority（権限）、<b>R</b>ecognition（承認）、<b>G</b>rouping（グループ分け）、<b>E</b>valuation（評価）、<b>T</b>ime（時間）をどう組み立てるかです。</p>`,
    cam: { target: [ST.climate - 0.5, 5.5, 0], az: -6, el: 8, dist: 60 }, lit: 'slider', look: {}, scene: 'climate',
    fig: "動機づけの雰囲気",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "覚醒と不安", sub: "認知的不安と身体的不安",
    body: `
      <p class="lede"><b>覚醒</b>は、深い眠りから強い興奮まで、体と心の全般的な活性化です。これは中立的なものです。<b>不安</b>は、高い覚醒に伴う、心配や緊張という否定的な情動の状態です。</p>
      <ul>
        <li><b>特性不安</b>：状況を脅威と見る安定した傾向。<b>状態不安</b>：いまどれだけ不安か。刻々と変わります。</li>
        <li><b>認知的不安</b>：心の部分で、パフォーマンスについての心配や否定的な考え。</li>
        <li><b>身体的不安</b>：体の部分で、知覚される体の反応。心拍数の上昇、そわそわ、手の汗、筋の緊張。</li>
      </ul>
      <p>多次元不安理論は、この2つは別のふるまいをすると考えます。図（例示）は、試合前の1週間を追います。認知的不安は何日も前から高く、ゆっくり上がります。身体的不安は開始の直前まで低いまま、ピークに達し、プレーが始まると下がります。自信は一定に示されています。</p>
      <p>この理論は、パフォーマンスが、認知的不安の上昇とともに着実に下がり、身体的不安とは逆U字になり、自信とともに上がると予測します。不安は、質問紙（自己報告）、生理的指標（心拍数、コルチゾール）、観察で測定されます。</p>`,
    cam: { target: [ST.anxiety - 0.5, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'cog', look: {}, scene: 'anxiety',
    fig: "試合前の1週間",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "動因理論と逆U字仮説", sub: "覚醒とパフォーマンス",
    body: `
      <p class="lede">覚醒とパフォーマンスを結びつける、2つの古い理論があります。</p>
      <p><b>動因理論</b>：パフォーマンス = 習慣 × 動因、<b>P = H × D</b>。覚醒が高まると、<b>優勢反応</b>（最もよく学習された反応）が起こりやすくなります。熟練者ではその反応が正しいので、パフォーマンスは上がり続けます。初心者ではしばしば誤りなので、覚醒は事態を悪くします（左のグラフ、例示）。例：H = ${M.DRIVE_EX.h}、D = ${M.DRIVE_EX.d} なら P = ${f(DRIVE_P, 2)} です。この理論は、非常に高い覚醒で「あがる」熟練者を説明できません。</p>
      <p><b>逆U字仮説</b>：パフォーマンスは、覚醒が中程度の<b>最適</b>な水準まで上がるにつれて向上し、そのあと低下します。最適な水準は、課題と実施者によって決まります（右のグラフ）。</p>
      ${tbl(['task', 'optimum', 'why'], M.TASKS.map(t => [t.name, t.opt < 0.4 ? 'low' : t.opt < 0.6 ? 'moderate' : 'high', t.is]))}
      <p>熟練者や外向的な人は、初心者や内向的な人より高い覚醒に対処できる傾向があります。批判：ピークのあとの低下がなだらかで対称に描かれていること、そして覚醒を1つのものとして扱い、認知的不安と身体的不安の違いを無視していることです。</p>`,
    cam: { target: [ST.arousal - 0.5, 5.2, 0], az: -6, el: 8, dist: 74 }, lit: 'performer', look: {}, scene: 'arousal',
    fig: "動因理論と逆U字仮説",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "カタストロフィー理論", sub: "パフォーマンスが急に崩れるとき",
    body: `
      <p class="lede">カタストロフィー理論（ハーディとフェイジー）は、逆U字に認知的不安を加えます。パフォーマンスは、生理的覚醒<i>と</i>認知的不安の両方で決まります。</p>
      <ul>
        <li><b>認知的不安が低い</b>とき（灰色）、覚醒とパフォーマンスはなだらかな逆U字になります。</li>
        <li><b>認知的不安が高い</b>とき（赤）、覚醒が上がると最初はパフォーマンスが、落ち着いた曲線を超えてまで向上します。しかし、ある点を過ぎると、なだらかな低下ではなく、突然の大きな落ち込み、<b>カタストロフィー</b>が起こります。</li>
      </ul>
      <p>図の実施者を追ってください。上の曲線をのぼり、覚醒 ${M.CAT.peak} で崩れ、下の枝に移ります。覚醒を少し下げても、パフォーマンスは戻りません。覚醒が崩れた点よりずっと下（ここでは ${M.CAT.back}）まで下がってはじめて、実施者は上の曲線に戻れます。この遅れを<b>ヒステリシス</b>と呼びます。</p>
      <p>実用的な教訓：カタストロフィーのとき、アスリートは回復する前に、体をゆるめ（呼吸、筋のリラクセーション）、考え方を組み立て直す（心配を減らす）必要があります。これは、熟練した選手がプレッシャーのもとで突然崩れる「あがり」を説明します。</p>`,
    cam: { target: [ST.catastrophe, 5, 0], az: -6, el: 8, dist: 52 }, lit: 'catperf', look: {}, scene: 'catastrophe',
    fig: "カタストロフィー理論",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "最適機能ゾーン", sub: "個別の最適機能ゾーン（IZOF）",
    body: `
      <p class="lede">ハニンの最適機能の個人別ゾーン（IZOF）モデルは、どのアスリートにも、最もよく力を発揮できる、試合前の不安の自分だけの<b>ゾーン</b>があると考えます。それは1点ではなく帯で、低いところから高いところまで、どこにでもありえます。</p>
      ${tbl(['athlete', "ゾーン（20–80 の尺度）"], M.ATHLETES.map(a => [a.name, `${a.zone[0]}–${a.zone[1]}`]))}
      <p>図では、1つの不安の値が、3人の仮のアスリートの尺度に沿って動き、各点は、そのアスリートのゾーンの内側でだけ赤く光ります。${M.IZ_EX} という値は、${M.ATHLETES.filter(a => M.inZone(a, M.IZ_EX)).map(a => a.name.toLowerCase()).join(', ')}には理想的ですが、${M.ATHLETES[0].name.toLowerCase()}には高すぎ、${M.ATHLETES[2].name.toLowerCase()}には低すぎます。</p>
      <p>逆U字と違い、IZOFは、全員に中程度が最適だとは考えません。コーチは、自己最高のときと最悪のときの前の不安の得点から、各アスリートのゾーンを見つけ、不安をそのゾーンに入るよう上げ下げするのを助けます。のちのバージョンは、不安だけでなく、肯定的・否定的な情動も含めます。</p>`,
    cam: { target: [ST.izof + 0.5, 5, 0], az: -6, el: 8, dist: 58 }, lit: 'reading', look: {}, scene: 'izof',
    fig: "個人ごとのゾーン",
  },
  {
    kicker: "C.4.2 · IB SEHS", title: "コーピング", sub: "問題焦点型と情動焦点型",
    body: `
      <p class="lede">ストレスは、アスリートが、自分にかかる要求が、それに応じる資源を上回ると感じたときに生じます。評価によって決まります。同じ決勝でも、ある選手には脅威で、別の選手には挑戦です。</p>
      <p>図では、要求（${M.DEMANDS.join(', ').toLowerCase()}）がてんびん棒の片側に積み重なって、棒をストレスの側に傾けます。そのあと、資源とコーピング（${M.RESOURCES.join(', ').toLowerCase()}）が棒を水平に戻します。</p>
      <p><b>コーピング</b>は、それらの要求に対処しようとする、意識的な努力です。</p>
      ${tbl(['strategy', 'acts', 'examples'], M.COPE.map(c => [c.name, c.acts, c.ex]))}
      <p>ほとんどのアスリートは、混ぜて使います。コーピングの技能は、身体の技能と同じように、学んで練習できます。たとえば、競技で頼る前に、練習で呼吸のルーティンをくり返しておくことです。</p>`,
    cam: { target: [ST.coping, 5, 0], az: -6, el: 8, dist: 58 }, lit: 'beam', look: {}, scene: 'coping',
    fig: "要求と資源",
  },
  {
    kicker: "C.4.2 · IB SEHS HL", title: "状況に合ったコーピング", sub: "統制できるストレッサーと統制できないストレッサー",
    body: `
      <p class="lede">どんな状況でも最良のコーピング方略というものはありません。その効果は、ストレッサーを変えられるかどうかで決まります。<b>適合の良さ</b>の考え方です。</p>
      <ul>
        <li><b>統制できる</b>ストレッサー（苦手な技能、相手の戦術がわからない）：<b>問題焦点型</b>のコーピングが最もよく効きます。原因に対処すれば、それが取り除かれるからです。</li>
        <li><b>統制できない</b>ストレッサー（天気、審判の判定、すでに起こったけが）：<b>情動焦点型</b>のコーピングが最もよく効きます。原因は変えられませんが、それへの反応は変えられるからです。</li>
      </ul>
      <p>図は、${M.STRESSORS.length} のストレッサーを順に分類します。</p>
      ${tbl(['stressor', 'controllable?', "最も適したもの"], M.STRESSORS.map(z => [z.name, z.ctrl ? 'yes' : 'no', z.ctrl ? 'problem-focused' : 'emotion-focused']))}
      <p>ミスマッチは失敗しやすくなります。審判に判定を変えさせようと言い争うのは、エネルギーの無駄で、いらだちを増します。苦手なサーブについてリラックスするだけでは、サーブは苦手なままです。コーピングの効果は、ストレスを減らすか、パフォーマンスを守るか、長期の健康によいかでも判断されます。回避は短い間は助けになりますが、長い目で見るとしばしば害になります。</p>`,
    cam: { target: [ST.match - 1, 6, 0], az: -6, el: 8, dist: 60 }, lit: 'stressor', look: {}, scene: 'match',
    fig: "コーピングをストレッサーに合わせる",
  },
  {
    kicker: "C.5.1 · IB SEHS", title: "目標設定", sub: "3つのレベルのSMART目標",
    body: `
      <p class="lede">目標設定は、注意を向け、努力を引き出し、粘りを増し、新しい方略を促します。目標が最も役立つのは、<b>SMART</b>のときです：${M.SMART.map(s => s[1].toLowerCase()).join(', ')}。</p>
      ${tbl(['level', "判断の基準", "5000 m走の選手の"], M.LEVELS.map(l => [l.name, l.is, l.ex]))}
      <p>結果の目標は意欲を高めますが、他者に左右されるので、それだけでは不安を高めることがあります。パフォーマンスの目標とプロセスの目標は、アスリート自身が制御でき、競技の間に確認できます。</p>
      <p>計算例：${M.RUN5K.d} m の目標タイム ${M.mmss(M.RUN5K.goal)} は、${M.RUN5K.lap} m の ${M.LAPS} 周で ${M.RUN5K.goal} s なので、プロセス目標は ${M.RUN5K.goal} ÷ ${M.LAPS} = 1周あたり ${f(M.LAP_T, 1)} s、つまり 1 km あたり ${f(M.KM_T)} s（${M.mmss(M.KM_T)}）です。図では、仮の最初の ${M.SPLITS.length} 周のラップのスプリットが、目標ペースの ${f(Math.max(...M.SPLITS.map(t => Math.abs(t - M.LAP_T))), 1)} s 以内にとどまります。</p>
      <p>長期の目標は、短期の目標の階段を通して達成され、目標は、書き出し、共有し、支え、見直したときに最もよく機能します。</p>`,
    cam: { target: [ST.goals - 1.5, 5.5, 0], az: -6, el: 8, dist: 68 }, lit: 'splits', look: {}, scene: 'goals',
    fig: "目標ペース、ラップごと",
  },
  {
    kicker: "C.5.1 · IB SEHS HL", title: "目標設定のパラドックス", sub: "目標が逆効果になるとき、そしてその調整",
    body: `
      <p class="lede">具体的で難しい目標は、たいてい、易しい目標や「ベストを尽くす」より、よいパフォーマンスにつながります。しかし、同じ目標が害にもなりえます。この緊張が、目標設定のパラドックスです。</p>
      <ul>
        <li>易しすぎる目標は、努力をほとんど生みません。</li>
        <li>非現実的になった目標は、コミットメントを下げます。目標が手の届かないものに見えると、努力と自信が下がり、くり返し届かないと、動機づけが損なわれます。</li>
        <li>結果の目標は、不安を高め、注意を技能ではなく結果に絞らせます。まだ学んでいる最中の複雑な課題では、難しいパフォーマンスの目標が、学習を遅らせることさえあります。</li>
      </ul>
      <p>図（例示）は、目標の難しさを変えていきます。コミットメントが高いままの間は、難しさとともにパフォーマンスが上がり、難しさが ${M.GOAL.knee} を超えるとコミットメントが崩れて下がります。</p>
      <p><b>目標の調整</b>は、このパラドックスの多くを解きます。目標を定期的に見直し、病気、けが、プラトーのあとは下げ、急速な進歩のあとは上げ、不安が高いときはプロセス目標に切り替えます。柔軟で、確認された目標は、アスリートを、難しいが現実的なゾーンにとどめます。</p>`,
    cam: { target: [ST.paradox, 5, 0], az: -6, el: 8, dist: 52 }, lit: 'perf', look: {}, scene: 'paradox',
    fig: "目標の難しさとコミットメント",
  },
  {
    kicker: "C.5.2 · IB SEHS HL", title: "イメージ", sub: "PETTLEP、内的と外的",
    body: `
      <p class="lede">イメージとは、すべての感覚を使って、心の中で体験をつくる、または再現することです。見る、聞く、動きを感じる（運動感覚）、においまで含みます。アスリートは、技能を学んで練習し、戦略を立て、競技に備え、覚醒を制御し、自信をつけるために使います。</p>
      <p>これが効くのは、一部は、動きを思い描くと、実際に行うときと同じ脳の領域の多くが活動して、運動プログラムが強まるからで、一部は、自信と不安への影響を通してです。</p>
      <p><b>PETTLEP</b>モデルは、イメージを実際の体験にできるだけ近づけるための、7つの指針を示します。</p>
      ${tbl(['', 'guideline'], M.PETTLEP.map(([n, is]) => [n, is]))}
      <p><b>視点</b>：<b>内的</b>イメージは${M.VIEWS[0].is}、<b>外的</b>イメージは${M.VIEWS[1].is}。図では、視点がアスリートの目から、観客の位置まで動きます。内的はタイミングや運動感覚の手がかりを感じるのに、外的は形や姿勢（体操選手のライン）を確かめるのに向いています。実際の演技が ${M.SHOT.real} s なら、イメージの演技も同じ長さにします（タイミング）。</p>`,
    cam: { target: [ST.imagery - 0.5, 5.5, 0], az: -6, el: 8, dist: 62 }, lit: 'eye', look: {}, scene: 'imagery',
    fig: "イメージ",
  },
];

const fact = (t, ...facts) => ({ text: t, facts: () => facts });
export const PLATES = {
  eysenck: fact("アイゼンクのパーソナリティの2つの次元。", ['across', "内向的から外向的へ"], ['up', "安定から神経症的へ"]),
  trait: fact("特性：選手がふだんいる位置。", ['position', `${M.TRAIT[0]}, ${M.TRAIT[1]}`]),
  behavior: { text: "行動：状況によってずらされた特性、B = f(P, E)。", facts: s => [['situation', M.SITUATIONS[M.cycle(s, 'traits', 3).k].name]] },
  ...Object.fromEntries(M.SITUATIONS.map((st, i) => [`sit${i}`, fact(`${st.name}：選手が出会う1つの環境。`, ['shift', `${st.d[0]}, ${st.d[1]}`])])),
  hoop: fact("輪：シュートの的。", ['aim', "モデルと観察者で同じ"]),
  model: fact("モデルのシュート：まねする行動。", ['model', "熟練していて、地位が高く、似ている"]),
  observer: { text: "観察者の試み。", facts: s => { const k = M.cycle(s, 'social', 4).k; return [['attempt', k + 1], ['error', `最初の ${f(100 * M.miss(k) / M.MISS0)}%`]]; } },
  ...Object.fromEntries(M.BANDURA.map(b => [b.key, fact(`${b.name}: ${b.is}.`, ['process', b.name])])),
  toughcurve: fact("メンタルタフネスの高いアスリート：プレッシャーのもとでもパフォーマンスが保たれる。", ["最大のプレッシャーのとき", `${f(100 * M.toughPerf(M.TOUGH.hi, 1))}%`]),
  lesscurve: fact("あまりタフでないアスリート：パフォーマンスが落ちていく。", ["最大のプレッシャーのとき", `${f(100 * M.toughPerf(M.TOUGH.lo, 1))}%`]),
  ...Object.fromEntries(M.FOURC.map((c, i) => [`c${i}`, fact(`${c.name}: ${c.is}.`, ["のうちの1つ", "4つのC"])])),
  ...Object.fromEntries(M.PROPHECY.map(p => [p.key, fact(`${p.name}: ${p.is}.`, ['stage', p.name])])),
  loop: fact("ループ：1周ごとに期待が強まる。", ["表示したラップ", M.PROPH.laps]),
  scores: fact("同じスタートからの2人の選手。", ['start', M.PROPH.start], ["ループのあと", `${M.prophHi(M.PROPH.laps)} and ${M.prophLo(M.PROPH.laps)}`]),
  ...Object.fromEntries(M.CAUSES.map(c => [c.key, fact(`${c.name}：1つの帰属。`, ['locus', c.locus], ['stability', c.stab], ['control', c.ctrl])])),
  event: { text: "選手による結果の説明。", facts: s => { const e = M.EVENTS[M.cycle(s, 'attrib', M.EVENTS.length).k]; return [['result', e.win ? 'win' : 'loss'], ['cause', M.CAUSES[e.cause].name]]; } },
  nach: fact("高い達成欲求。", ["Ms, Maf", `${M.NACH.ms}, ${M.NACH.maf}`], ["最も強いのは", "Ps = 0.5"]),
  naf: fact("失敗を避ける欲求が高い。", ["Ms, Maf", `${M.NAF.ms}, ${M.NAF.maf}`], ["最も抵抗が少ない", "非常に易しい課題または非常に難しい課題"]),
  times: fact("課題志向：彼女のタイム。", ["向上した量", `${M.GAIN} s`]),
  places: fact("自我志向：彼女の順位。", ["最初のレース", M.RACES[0].place], ["最後のレース", M.RACES[M.RACES.length - 1].place]),
  ...Object.fromEntries(M.SDT.map((r, i) => [`reg${i}`, fact(`${r.name}調整：${r.is}。`, ['type', r.type])])),
  regmark: { text: "連続体上のアスリートの動機づけ。", facts: s => [['now', M.SDT[M.regIdx(M.regAt(M.U(s, 'sdt')))].name]] },
  needs: { text: "3つの基本的欲求。", facts: s => M.NEEDS.map((n, i) => [n.toLowerCase(), `${f(100 * M.needs(M.U(s, 'sdt'))[i])}% 満たされた`]) },
  info: fact("情報として受け取られる報酬。", [`week ${lastW}`, f(M.cet(M.CET.info, lastW))]),
  ctrl: fact("コントロールとして受け取られる報酬。", [`week ${lastW}`, f(M.cet(M.CET.ctrl, lastW))]),
  reward: fact("報酬が導入される。", ['week', M.CET.reward]),
  slider: { text: "コーチがつくる雰囲気。", facts: s => [['mastery', `${f(100 * M.climateAt(M.U(s, 'climate')))}%`]] },
  outcomes: { text: "アスリートが報告すること（例示）。", facts: s => { const m = M.climateAt(M.U(s, 'climate')); return M.OUTCOMES.map(o => [o.name.toLowerCase(), f(M.outcome(o, m))]); } },
  cog: fact("認知的不安：心配。", ['pattern', "何日も先は高く、ゆっくり上がる"]),
  som: fact("身体的不安：体の反応。", ['pattern', "スタート直前にピークとなり、その後下がる"]),
  conf: fact('Self-confidence.', ['here', 'steady']),
  today: { text: "今。", facts: s => [["試合までの日数", f(-M.dayAt(M.U(s, 'anxiety')), 1)]] },
  drive: fact("動因理論：P = H × D。", ['example', `${M.DRIVE_EX.h} × ${M.DRIVE_EX.d} = ${f(DRIVE_P, 2)}`]),
  invu: { text: "示された課題に対する逆U字。", facts: s => { const t = M.TASKS[M.cycle(s, 'arousal', M.TASKS.length).k]; return [['task', t.name], ['optimum', t.is.split(': ')[1]]]; } },
  performer: fact("実施者の覚醒が、上がったり下がったりする。", ['best', "最適なとき"]),
  calm: fact("認知的不安が低い：なだらかな逆U字。", ['peak', "中程度の覚醒"]),
  upper: fact("高い認知的不安。", ["崩れる点", `arousal ${M.CAT.peak}`]),
  fall: fact("カタストロフィーと、そこからの回復。", ["低下する点", M.CAT.peak], ["回復する点", M.CAT.back]),
  catperf: { text: "認知的不安が高いときの実施者。", facts: s => [['arousal', f(M.catPath(M.U(s, 'catastrophe')).a, 2)]] },
  ...Object.fromEntries(M.ATHLETES.map((a, i) => [`ath${i}`, fact(`${a.name}：最適機能のゾーン。`, ['zone', `${a.zone[0]}–${a.zone[1]}`])])),
  reading: { text: "試合前の不安の測定値。", facts: s => [['score', f(M.anxAt(M.U(s, 'izof')))]] },
  pivot: fact("選手の評価。", ["ストレスが生じるのは", "要求が資源を上回るとき"]),
  beam: fact("要求と資源のバランス。", ['coping', "それを均す"]),
  demands: fact("知覚された要求。", ['here', M.DEMANDS.length]),
  resources: fact("知覚された資源とコーピング。", ['here', M.RESOURCES.length]),
  cellcp: fact("統制できるストレッサー、問題焦点型コーピング。", ['fit', 'good']),
  cellce: fact("統制できるストレッサー、情動焦点型コーピング。", ['fit', 'poor']),
  cellup: fact("統制できないストレッサー、問題焦点型コーピング。", ['fit', 'poor']),
  cellue: fact("統制できないストレッサー、情動焦点型コーピング。", ['fit', 'good']),
  stressor: { text: "ストレッサー。", facts: s => { const z = M.STRESSORS[M.cycle(s, 'match', M.STRESSORS.length).k]; return [['stressor', z.name], ['controllable', z.ctrl ? 'yes' : 'no']]; } },
  pace: fact("目標ペース。", ["ラップあたり", `${f(M.LAP_T, 1)} s`], ["1 km あたり", M.mmss(M.KM_T)]),
  splits: fact("彼女のラップのスプリット（仮想）。", ['laps', M.SPLITS.length]),
  ...Object.fromEntries(M.LEVELS.map((l, i) => [`lvl${i}`, fact(`${l.name}: ${l.is}.`, ['example', l.ex])])),
  unreal: fact("非現実的な目標。", ['beyond', `difficulty ${M.GOAL.knee}`]),
  perf: fact("目標の難しさに対するパフォーマンス（例示）。", ["最も効果的なのは", `difficulty ${M.GOAL.knee}`]),
  commit: fact("目標へのコミットメント。", ["その後に低下する", `difficulty ${M.GOAL.knee}`]),
  athlete: fact("フリースローをイメージする選手。", ['routine', `${M.SHOT.real} s`]),
  hoop2: fact("輪。", ['imaged', "本番の会場と同じように"]),
  ball: fact("イメージしたシュート。", ['speed', "実時間"]),
  eye: { text: "イメージの視点。", facts: s => [['now', M.VIEWS[M.U(s, 'imagery') < 0.5 ? 0 : 1].name]] },
  ...Object.fromEntries(M.PETTLEP.map(([n, is], i) => [`pl${i}`, fact(`${n}: ${is}.`, ['letter', n[0]])])),
};
