// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const kv = p => Math.round(M.karvonen(p));
const zt = s => M.ZRUN * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'zones'));
const pw = s => M.WEEKS * 0.999 * M.U(s, 'period');
const comp = k => M.COMPONENTS.find(c => c.key === k);

export const PAGES = [
  {
    kicker: "第6章", title: "トレーニング", sub: "体力の構成要素と、トレーニングがそれをどう高めるか",
    body: `
      <p class="lede">体力は1つのものではありません。マラソン選手も、体操選手も、ゴールキーパーも、みな体力がありますが、その中身が違います。トレーニングは、その競技とその人にとって、どの構成要素が重要かを挙げることから始まります。</p>
      ${tbl(['component', "それは何か", "よく使われるテスト"], M.COMPONENTS.map(c => [`${c.name}${c.kind === 'skill' ? ' (skill)' : ''}`, c.is, c.test]))}
      <p><b>健康関連</b>の要素（最初の5つ、図では青）は、体のはたらきのよさと病気のリスクに影響します。<b>技能関連</b>の要素（「技能」と記されたもの）は、競技での動きのうまさに影響します。神経系により大きく左右され、一部は遺伝します。</p>
      <p><b>体力プロフィール</b>は、選手を各要素で採点するものです。それを競技の要求と比べると、何を鍛えるべきかがわかります。図は仮のサッカーのミッドフィールダーで、試合で 10 km 以上走るために、全身持久力が高く（${comp('cardio').score}/10）、柔軟性は低くなっています（${comp('flex').score}/10）。</p>
      <p>次のページでは、トレーニングをどう計画するかを扱います。効果を生む<b>原則</b>、<b>FITT</b>の変数、<b>方法</b>、そしてシーズンの<b>期分け</b>です。</p>`,
    cam: { target: [ST.components, 4.2, 0], az: -8, el: 12, dist: 58 }, lit: 'cardio', look: {}, scene: 'components',
    fig: "体力プロフィール",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "トレーニングの原則", sub: "過負荷、漸進性、特異性、回復、多様性、可逆性",
    body: `
      <p class="lede">体は、かけられた要求に適応します。かけられた要求にだけ、そして回復する時間があるときにだけです。</p>
      ${tbl(['principle', 'meaning'], M.PRINCIPLES.map(p => [p.name, p.is]))}
      <p>図は例示した反応を示します。各セッション（青）はすぐに<b>疲労</b>を起こすので、パフォーマンスが下がります。<b>回復</b>の間に、体は修復し、つくりすぎます。パフォーマンスは、出発点より高く戻ります（<b>超回復</b>）。次のセッションは、少しきつくなり（<b>漸進的過負荷</b>）、その高い水準の上に乗って、体力はセッションごとに上がっていきます。</p>
      <ul>
        <li>過負荷が少なすぎると、適応する対象がありません。多すぎたり、回復が少なすぎたりすると、疲労が積み重なります。オーバートレーニングへの道です。</li>
        <li><b>特異性</b>：短距離走者のセッションはATP–CP系と速筋線維を鍛え、長距離走者のセッションは有酸素系を鍛えます。水泳選手のVO₂maxは、泳いで測定したときに最も向上します。</li>
        <li><b>可逆性</b>：${M.STOP} 日目にトレーニングをやめると、得られたものは薄れます。有酸素の適応は数週間で失われ、筋力はよりゆっくり薄れます。</li>
        <li><b>多様性</b>は、トレーニングをおもしろく保ち、ストレスを組織に分散して、使い過ぎ障害を減らします。</li>
      </ul>`,
    cam: { target: [ST.overload, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'perf', look: {}, scene: 'overload',
    fig: "過負荷、回復、可逆性",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "FITT", sub: "頻度、強度、時間、種類",
    body: `
      <p class="lede">過負荷は、4つの変数を通してかけられ、FITTと覚えます。</p>
      <ul>
        <li><b>頻度</b>（Frequency）：どれくらいの頻度で、週のセッション数。</li>
        <li><b>強度</b>（Intensity）：どれくらい激しく、最大心拍数または心拍予備能の %、1RMの %、速さ、または自覚的運動強度で。</li>
        <li><b>時間</b>（Time）：各セッションの長さ（または総量）。</li>
        <li><b>種類</b>（Type）：どんな活動か。特異性を考えて選びます。</li>
      </ul>
      <p>図は、仮の初心者の計画と、同じ人の8週間後の計画を示します。</p>
      ${tbl(['', M.PLAN_A.name, M.PLAN_B.name], [['frequency', `週 ${M.sessions(M.PLAN_A)}`, `週 ${M.sessions(M.PLAN_B)}`], ['intensity', `最大心拍数の ${M.PLAN_A.hr[0]}〜${M.PLAN_A.hr[1]}%`, `最大心拍数の ${M.PLAN_B.hr[0]}〜${M.PLAN_B.hr[1]}%`], ['time', `${M.PLAN_A.min} min`, `${M.PLAN_B.min} min`], ['type', M.PLAN_A.type, M.PLAN_B.type], ["週あたりの時間（分）", M.weekMin(M.PLAN_A), M.weekMin(M.PLAN_B)]])}
      <p>4つの変数はすべて上がりましたが、少しずつでした。週あたりの量は、8週間で ${M.weekMin(M.PLAN_A)} 分から ${M.weekMin(M.PLAN_B)} 分に増えました。一度に1つの変数を上げ、週ごとの増加を控えめに保つことで、回復する時間を残したまま過負荷をかけられます。</p>
      <p>セッションは週の中にも分散させ、きつい日のあとに楽な日が来るようにします。</p>`,
    cam: { target: [ST.fitt, 3.6, 0], az: -10, el: 14, dist: 52 }, lit: 'plan', look: {}, scene: 'fitt',
    fig: "漸進的に進める週間計画",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "心拍数ゾーン", sub: "カルボーネン法で強度を決める",
    body: `
      <p class="lede">心拍数は酸素摂取量に合わせて上がるので、有酸素運動の強度を決めて監視するのに便利です。</p>
      <p>最大心拍数は、ふつう 220 − 年齢 で推定されます（個人差でこれと 10 bpm 以上ずれることがあります）。<b>カルボーネン法</b>は安静時心拍数も使い、安静時と最大の間の幅である<b>心拍予備能</b>（HRR）で計算します。</p>
      <div class="eq">${tex(String.raw`\text{target HR} = \text{HR}_\text{rest} + p \times (\text{HR}_\text{max} - \text{HR}_\text{rest})`)}</div>
      <p>安静時心拍数が ${M.HR_REST} bpm の仮の ${M.AGE} 歳が、HRR の ${100 * M.TARGET[0]}〜${100 * M.TARGET[1]}% でトレーニングするとき、</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{HR}_\text{max} &= 220 - ${M.AGE} = ${M.HR_MAX}\ \text{bpm} \qquad \text{HRR} = ${M.HR_MAX} - ${M.HR_REST} = ${M.HRR}\ \text{bpm}\\ ${100 * M.TARGET[0]}\% &: ${M.HR_REST} + ${M.TARGET[0]} \times ${M.HRR} = ${f(M.karvonen(M.TARGET[0]), 1)} \approx ${kv(M.TARGET[0])}\ \text{bpm}\\ ${100 * M.TARGET[1]}\% &: ${M.HR_REST} + ${M.TARGET[1]} \times ${M.HRR} = ${f(M.karvonen(M.TARGET[1]), 1)} \approx ${kv(M.TARGET[1])}\ \text{bpm}\end{aligned}`)}</div>
      <p>より単純な<b>最大心拍数の %</b> 法で同じ割合を使うと ${Math.round(M.pctMax(M.TARGET[0]))}〜${Math.round(M.pctMax(M.TARGET[1]))} bpm になります。安静時心拍数を無視するので、低くなります。安静時心拍数が低い、より体力のある人は、カルボーネン法では別のゾーンになり、それが利点です。</p>
      ${tbl(["ゾーン（% HRR）", "ここでの bpm", "トレーニング効果"], M.ZONES.map(z => [`${100 * z.p[0]}–${100 * z.p[1]}%`, `${kv(z.p[0])}–${kv(z.p[1])}`, z.name]))}
      <p>この5ゾーンの区分は、よく使われる慣例の1つで、コーチはゾーンをいくつかの方法で名づけます。心拍数は、暑さ、脱水、カフェイン、ストレス、一部の薬の影響を受けるので、自覚的運動強度（RPE）と照らして確かめることがよくあります。</p>`,
    cam: { target: [ST.zones, 3.6, 0], az: -6, el: 6, dist: 50 }, lit: 'target', look: {}, scene: 'zones',
    fig: "心拍数ゾーン",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "トレーニングの方法：持続的、インターバル、ファルトレク", sub: "セッションの中で強度をどう配置するか",
    body: `
      <p class="lede">同じ総量の運動でも、さまざまな並べ方ができ、その並べ方によって何が向上するかが決まります。</p>
      ${tbl(['method', "それは何か"], M.METHODS.map(m => [m.name, m.is]))}
      <ul>
        <li><b>持続的</b>トレーニング（一定の 30 分のランニング、長い自転車）は、おもに有酸素系と筋持久力を高めます。単純で初心者に向きますが、単調になりやすく、止まっては動く競技に特異的ではありません。</li>
        <li><b>インターバル</b>トレーニングは、運動と計画された休みをくり返します。休みで回復できるので、続けて保てるより長い合計時間を高強度で過ごせます。運動：休みの比と各回の長さが、狙うエネルギー系を決めます。ATP–CP系には、短い最大努力と長い休み（約 1:5 以上）。無酸素の解糖には、30 s〜2 分の運動と約 1:2 の休み。有酸素系には、より長い運動と短い休み（1:1 以下）です。</li>
        <li><b>ファルトレク</b>（スウェーデン語で「スピード遊び」）は、変化のある地形で、ペースを自由に混ぜます。有酸素系と無酸素系を同時に鍛え、球技の選手に向きますが、強度の制御と記録が難しくなります。</li>
      </ul>
      <p>図では、青い点が、それぞれの方法で ${M.MRUN} 分のセッションを走り、光っているものが上で説明されます。</p>`,
    cam: { target: [ST.methods, 4.2, 0], az: -6, el: 6, dist: 42 }, lit: 'interval', look: {}, scene: 'methods',
    fig: "セッションを組み立てる3つの方法",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "サーキット、レジスタンス、プライオメトリクストレーニング", sub: "ステーション、セットとレップ、伸張–短縮サイクル",
    body: `
      <p class="lede">方法によっては、時間に対する強度ではなく、運動の組み立て方で定義されます。</p>
      <p><b>サーキットトレーニング</b>は、それぞれ別の運動をする一連のステーションを、ほとんど休まずに次々と行うものです。図の仮のサーキットは、${M.STATIONS.length} のステーションで、${M.WORK_S} s 運動し、${M.REST_S} s で次へ移り、${M.LAPS} 周くり返します。${M.STATIONS.length} × ${M.LAPS} × (${M.WORK_S} + ${M.REST_S}) s = ${M.CIRCUIT_MIN} 分です。体の部位を交互にすると、1つの筋群が回復する間に別の筋群が働けます。筋持久力と有酸素の体力を高め、集団に向きます。</p>
      <p><b>レジスタンストレーニング</b>は、重り、バンド、自分の体重を使います。負荷は<b>1回最大挙上重量（1RM）</b>の割合で決め、目標によって回数と休みが決まります。</p>
      ${tbl(['goal', 'reps', 'load', 'sets', 'rest'], M.RESIST.map(r => [r.goal, r.reps, r.load, r.sets, r.rest]))}
      <p>スクワットの1RMが ${M.ONE_RM} kg の仮の人が、${M.LOAD_PCT}% で筋力トレーニングをする場合、${M.ONE_RM} × ${M.LOAD_PCT / 100} = ${M.LOAD_KG} kg を使います。</p>
      <p><b>プライオメトリクストレーニング</b>（バウンディング、ホッピング、デプスジャンプ）は、<b>伸張–短縮サイクル</b>を使います。負荷のもとで筋がすばやく引き伸ばされ（伸張性局面）、すぐに短縮する（短縮性）と、腱に蓄えられた弾性エネルギーと伸張反射のおかげで、より強く収縮します。接地時間を短く保つことがポイントです。跳躍やスプリントのパワーを高めますが、衝撃が大きいので、筋力の土台と慎重な段階づけが必要です。</p>`,
    cam: { target: [ST.circuit, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'athlete', look: {}, scene: 'circuit',
    fig: "サーキット",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "ピリオダイゼーション", sub: "マクロサイクル、メゾサイクル、ミクロサイクル",
    body: `
      <p class="lede">アスリートは、1年中ハードにトレーニングして、すべてのレースでピークになることはできません。<b>期分け</b>は、トレーニングの1年を、それぞれに目的のある局面に分け、大事なときに体力がピークになるようにします。</p>
      <ul>
        <li><b>マクロサイクル</b>は計画全体で、多くはシーズンまたは1年です（オリンピックのサイクルでは4年）。</li>
        <li><b>メゾサイクル</b>は、有酸素の基盤やスピードなど、1つの焦点をもつ数週間のまとまりです。</li>
        <li><b>ミクロサイクル</b>は、ふつう1週間のセッションです。</li>
      </ul>
      ${tbl(['phase', "週数（図）", 'aim'], M.PHASES.map(p => [p.name, `${p.from}–${p.to}`, p.does]))}
      <p>図は、例示した古典的なパターンを示します。<b>量</b>（青）は初めに多く、下がります。<b>強度</b>（赤）は初めに低く、上がります。主要な大会（${M.PEAK_WEEK} 週目）の前に、アスリートは<b>テーパリング</b>を行います。強度は保ったまま、量を1〜3週間で大きく減らし、疲労が抜けて、トレーニングの成果が現れるようにします。</p>
      <p>長いシーズンのチームスポーツでは、1度だけピークにすることはできません。より短いサイクルを計画し、競技期を通して維持のトレーニングをします。期分けには回復の週も組み込まれ、オーバートレーニングを防ぎます。</p>`,
    cam: { target: [ST.period, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'intensity', look: {}, scene: 'period',
    fig: "ピリオダイゼーションしたシーズン",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "ウォームアップとクールダウン", sub: "セッションへの準備と、そこからの回復",
    body: `
      <p class="lede">セッションは、これからの運動に向けて、体を少しずつ上げることから始まり、少しずつ下げることで終わります。</p>
      <p><b>ウォームアップ</b>は、ふつう、脈拍を上げるもの（楽なジョギング）から、可動性と動的ストレッチを経て、強度を上げながらの競技特有のドリルへと進みます。その効果：</p>
      <ul>
        <li>筋温の上昇：酵素のはたらきと神経伝導が速くなり、筋と腱がしなやかになり、ヘモグロビンが酸素を放出しやすくなります。</li>
        <li>心拍数と、はたらく筋への血流の上昇：有酸素系がすでに動いていて、酸素不足が小さくなります。</li>
        <li>技能の予行と、心理的な準備（覚醒、集中）。</li>
      </ul>
      <p>ウォームアップは、ほとんどの研究でパフォーマンスを高めます。けがを防ぐという証拠は中程度で、体系化されたプログラム（チームスポーツでの神経筋ウォームアップなど）で最も強くなります。爆発的な種目の直前に長く保つ静的ストレッチは、パワーをわずかに下げることがあるので、ふつうは動的ストレッチが好まれます。</p>
      <p><b>クールダウン</b>（楽な運動のあとストレッチ）は、心拍数を少しずつ下げ、筋ポンプが血液を心臓に戻し続けるようにして、脚に血液がたまることやめまいを防ぎます。積極的回復は、安静よりも速く血中乳酸を除きます。遅発性筋肉痛を防ぐことは示されていません。</p>`,
    cam: { target: [ST.warm, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'wu', look: {}, scene: 'warm',
    fig: "最初から最後までのセッション",
  },
  {
    kicker: "A.3.2 · IB SEHS", title: "活動的に過ごす：どのくらい", sub: "WHOのガイドライン",
    body: `
      <p class="lede">身体活動とは、学校へ歩くことから試合まで、エネルギーを使うあらゆる動きのことです。世界保健機関（2020）は、成人に次のことを勧めています。</p>
      <ul>
        <li>1週間に、中強度の有酸素運動を <b>${M.WHO.adults.moderate[0]}〜${M.WHO.adults.moderate[1]} 分</b>、または高強度の運動を <b>${M.WHO.adults.vigorous[0]}〜${M.WHO.adults.vigorous[1]} 分</b>、またはその組み合わせ。</li>
        <li>筋を強める運動を、週に少なくとも <b>${M.WHO.adults.strength} 日</b>。</li>
        <li>座っている時間を減らす：どんな活動も、しないよりよく、増やすほどさらに効果があります。</li>
      </ul>
      <p>子どもと青少年（5〜17歳）では、中強度から高強度の活動を1日平均 <b>${M.WHO.youth.daily} 分</b>、高強度の活動と筋・骨を強める活動を週に少なくとも ${M.WHO.youth.vigorousDays} 日です。</p>
      <p>図は、仮の1週間を合計します。早歩きまたは自転車を、${M.ACTIVE.filter(m => m).length} 日、${M.ACTIVE.find(m => m)} 分で ${M.ACTIVE_TOT} 分となり、成人の範囲の下限です。高強度の活動の1分は、中強度のおよそ2分として数えるので、高強度の ${M.WHO.adults.vigorous[0]} 分でも同じ役割を果たします。</p>
      <p><b>中強度</b>の活動は、呼吸と心拍数をはっきり高めます（話せるが歌えない。安静時のエネルギー使用の約 3〜6 倍）。<b>高強度</b>の活動は、文で話すのが難しくなります（安静時の約 6 倍以上）。</p>
      <p>世界のほとんどの青少年と成人の4分の1以上は、このガイドラインを満たしておらず、身体不活動が公衆衛生上の大きな問題とされるのは、そのためです。</p>`,
    cam: { target: [ST.benefits, 3.6, 0], az: -6, el: 8, dist: 44 }, lit: 'total', look: {}, scene: 'benefits',
    fig: "ガイドラインに向けた1週間",
  },
  {
    kicker: "A.3.2 · IB SEHS", title: "活動的に過ごすことの効果", sub: "心血管、代謝、メンタルヘルス",
    body: `
      <p class="lede">定期的な活動は、体のほぼすべての系を変え、主な慢性疾患のリスクを下げます。</p>
      <p><b>心血管。</b>持久トレーニングは、左心室を大きくし、血液量を増やすので、1回の拍動でより多くの血液が送り出されます。安静時に体が必要とする心拍出量はほぼ同じなので、心臓の拍動は少なくなります（<b>安静時徐脈</b>）。仮の値で、</p>
      <div class="eq">${tex(String.raw`Q = \text{HR} \times \text{SV}: \quad ${M.HEARTS[0].hr} \times ${M.HEARTS[0].sv}\ \text{mL} = ${f(M.Q(M.HEARTS[0]), 2)}\ \text{L/min} \qquad ${M.HEARTS[1].hr} \times ${M.HEARTS[1].sv}\ \text{mL} = ${f(M.Q(M.HEARTS[1]), 2)}\ \text{L/min}`)}</div>
      <p>活動は、安静時血圧も下げ、HDLコレステロールを増やし、血管壁のはたらきを改善して、冠動脈疾患と脳卒中のリスクを下げます。</p>
      <p><b>代謝。</b>はたらく筋はグルコースを取り込み、トレーニングはインスリン感受性を高めて、2型糖尿病のリスクを下げます。活動は、体脂肪の管理（エネルギー収支）を助け、骨を強くして骨粗しょう症のリスクを下げ、一部のがん（大腸、乳房）のリスクも下げます。</p>
      <p><b>メンタル。</b>定期的な活動は、抑うつと不安の症状を減らし、気分、睡眠、自尊心を改善し、高齢になっても認知機能を支えます。チームスポーツは、人との交流を加えます。</p>
      <p>これらの効果は、用量反応のパターンに従います。最も大きな向上は、まったく活動しない状態から、少し活動する状態になるときに得られます。</p>`,
    cam: { target: [ST.heart, 3.4, 0], az: -6, el: 8, dist: 48 }, lit: 'trained', look: {}, scene: 'heart',
    fig: "より少なく、より大きな拍動",
  },
  {
    kicker: "A.3.2 · IB SEHS HL", title: "特定の集団への運動の処方", sub: "子ども、高齢者、慢性疾患のある人",
    body: `
      <p class="lede">運動の処方は、FITTを1人の人に当てはめたものです。原則は同じで、出発点、リスク、目標が異なります。</p>
      ${tbl(['group', 'emphasis'], M.GROUPS.map(g => [g.name, g.rx]))}
      <ul>
        <li><b>スクリーニング</b>が最初です。PAR-Q+ のような質問紙で、始める前に医師の助言が必要な人を見つけます。</li>
        <li><b>子どもと青少年</b>：遊びと多様なスポーツ。レジスタンストレーニングは、よい指導と技術があれば安全です。大人より体温調節が苦手なので、暑いときは休みと水分が必要です。</li>
        <li><b>高齢者</b>：筋（サルコペニア）と骨の減少を遅らせ、転倒を防ぐための筋力とバランスの運動。荷重のかかる活動。長めのウォームアップ。</li>
        <li><b>妊娠</b>：合併症のない女性には、中強度の活動を週に少なくとも ${M.WHO.adults.moderate[0]} 分が勧められます。妊娠後期は、接触のあるスポーツと、長く仰向けに寝ることを避けます。</li>
        <li><b>慢性疾患</b>（2型糖尿病、高血圧、心臓病、肥満）：低い強度から始めてゆっくり進めます。糖尿病では、セッションの前後に血糖を確認します。高血圧では、持ち上げるときに息を止めるのを避けます。</li>
      </ul>
      <p>心拍数があてにならないとき（β遮断薬、妊娠、高齢）は、強度を<b>ボルグのRPEスケール</b>（${M.BORG[0]}〜${M.BORG[1]}）または<b>会話テスト</b>で決めます。処方は見直され、その人が適応するにつれて進められます。</p>`,
    cam: { target: [ST.groups, 4.4, 0], az: -8, el: 8, dist: 54 }, lit: 'older', look: {}, scene: 'groups',
    fig: "3つの運動処方",
  },
];

const cp = k => { const c = comp(k); return { text: `${c.name}（${c.kind}関連）：${c.is}。`, facts: () => [['test', c.test], ["プロフィールの得点", `${c.score}/10 (hypothetical)`]] }; };
const meth = k => { const m = M.METHODS.find(x => x.key === k); return { text: `${m.name}トレーニング：${m.is}。`, facts: s => { const t = M.MRUN * M.frac(M.clk(s, 'methods') / M.RUN.methods); return [['minute', f(t, 1)], ['intensity', `最大の ${Math.round(m.f(t))}%`]]; } }; };
const phase = k => { const p = M.SESSION.find(x => x.key === k); return { text: `${p.name}：セッションの ${p.from}〜${p.to} 分（例示）。`, facts: () => [["終了時の心拍数", `${Math.round(M.sessHr(p.to - 0.01))} bpm`]] }; };
const heart = k => { const h = M.HEARTS.find(x => x.key === k); return { text: `安静時の${h.name}の心臓（仮の値）。`, facts: () => [["心拍数", `${h.hr} bpm`], ["一回拍出量", `${h.sv} mL`], ["心拍出量", `${f(M.Q(h), 2)} L/min`]] }; };
const grp = k => { const g = M.GROUPS.find(x => x.key === k); return { text: `${g.name}: ${g.rx}.`, facts: () => [['first', "スクリーニング（PAR-Q+）"]] }; };
export const PLATES = {
  ...Object.fromEntries(M.COMPONENTS.map(c => [c.key, cp(c.key)])),
  sessions: { text: "トレーニングのセッション。毎回、前より少しきつい：漸進的過負荷。", facts: () => [['sessions', `${M.SESSIONS.length}、2日おき`], ["最後の負荷", `最初の ${f(M.SESSIONS[M.SESSIONS.length - 1].w, 2)} 倍`]] },
  baseline: { text: "トレーニング開始前のパフォーマンス。", facts: () => [['level', '1.00']] },
  perf: { text: "パフォーマンス：得た体力から疲労を引いたもの（例示のモデル）。各セッションのあとに下がり、超回復する。", facts: s => { const t = M.DAYS * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'overload')); return [['day', f(t, 1)], ['performance', f(M.perfAt(t), 2)]]; } },
  week: { text: "1つのミクロサイクル：1週間のセッション。", facts: () => [['days', '7']] },
  plan: { text: "セッション。高さが時間を表す。強度が最大心拍数の 70〜80% に上がると赤くなる。", facts: () => [['before', `${M.sessions(M.PLAN_A)} × ${M.PLAN_A.min} 分`], ['after', `${M.sessions(M.PLAN_B)} × ${M.PLAN_B.min} 分`]] },
  zonesband: { text: "5つのゾーン。それぞれ心拍予備能の 10% の幅。", facts: () => [['HRmax', `${M.HR_MAX} bpm`], ['HRR', `${M.HRR} bpm`]] },
  target: { text: `目標ゾーン。心拍予備能の ${100 * M.TARGET[0]}〜${100 * M.TARGET[1]}%。`, facts: () => [['lower', `${kv(M.TARGET[0])} bpm`], ['upper', `${kv(M.TARGET[1])} bpm`]] },
  hr: { text: "一定のランニング中の心拍数（例示）：最初の数分で上がり、そのあとゾーン内にとどまる。", facts: s => [['minute', f(zt(s), 1)], ["心拍数", `${Math.round(M.hrAt(zt(s)))} bpm`]] },
  continuous: meth('continuous'), interval: meth('interval'), fartlek: meth('fartlek'),
  floor: { text: "ステーションのサーキット。それぞれ別の運動で、体の部位を交互にする。", facts: () => [["合計時間", `${M.CIRCUIT_MIN} min`]] },
  ...Object.fromEntries(M.STATIONS.map((n, i) => [`st${i}`, { text: `ステーション ${i + 1}：${n.toLowerCase()}。`, facts: () => [['work', `${M.WORK_S} s`], ['then', `次へ移るのに ${M.REST_S} s`]] }])),
  athlete: { text: "アスリートは各ステーションで運動し、すぐに次へ移る。", facts: s => [["現在のステーション", M.STATIONS[M.cycle(s, 'circuit', M.STATIONS.length).k]]] },
  phases: { text: "1つのマクロサイクルの局面（例示のシーズン）。", facts: s => [['week', `${Math.floor(pw(s)) + 1}`], ['phase', M.phaseAt(pw(s)).name]] },
  volume: { text: "量：トレーニングがどれだけあるか。準備期に多く、テーパリングで減らす。", facts: s => [['now', f(M.volAt(pw(s)), 2)]] },
  intensity: { text: "強度：どれだけきついか。競技期に向けて上がる。", facts: s => [['now', f(M.intAt(pw(s)), 2)]] },
  thisweek: { text: "1週間：ミクロサイクル。", facts: s => [['week', `${Math.floor(pw(s)) + 1}`], ['aim', M.phaseAt(pw(s)).does]] },
  wu: phase('wu'), main: phase('main'), cd: phase('cd'),
  sesshr: { text: "セッション中の心拍数（例示）。", facts: () => [['peak', `${Math.round(Math.max(...Array.from({ length: 600 }, (_, i) => M.sessHr(i / 10))))} bpm`]] },
  daily: { text: "毎日の中強度の活動の分数（仮の例）。", facts: () => M.WEEK.map((d, i) => [`day ${i + 1}`, `${M.ACTIVE[i]} min`]) },
  total: { text: "その週の累計。", facts: () => [['week', `${M.ACTIVE_TOT} min`]] },
  guide: { text: `WHO（2020）：成人は、週に中強度なら ${M.WHO.adults.moderate[0]}〜${M.WHO.adults.moderate[1]} 分、高強度なら ${M.WHO.adults.vigorous[0]}〜${M.WHO.adults.vigorous[1]} 分の活動。`, facts: () => [['plus', `筋力トレーニングを週に ${M.WHO.adults.strength} 日以上`]] },
  untrained: heart('untrained'), trained: heart('trained'),
  youth: grp('youth'), older: grp('older'), chronic: grp('chronic'),
};
