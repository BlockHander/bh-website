// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const plan = k => M.RS_PLANS.find(p => p.key === k);
const trace = (s, key, a, b) => a + (b - a) * 0.999 * M.smooth(0.03, 0.86, M.U(s, key));

export const PAGES = [
  {
    kicker: "第7章 · IB SEHS HL", title: "疲労と回復", sub: "筋が疲れる理由と、回復するしくみ",
    body: `
      <p class="lede"><b>疲労</b>とは、力やパワーを出す能力が下がることで、運動によって起こり、休息によって元に戻ります。その原因は、運動が何であったかによります。スプリントが筋を疲れさせるしかたは、マラソンとは違います。</p>
      <p>反復スプリントのテストが、それを示します。仮想の選手が、${M.SPR.work} 秒のスプリントを ${M.SPR.n} 回行い、その間に ${M.SPR.rest} 秒の休息をとって、毎回の最大パワーが測られます。</p>
      ${tbl(['sprint', ...M.POWER.map((_, i) => i + 1)], [["ピークパワー (W)", ...M.POWER]])}
      <p><b>疲労指数</b>は、パワーがどれだけ下がったかをまとめます。</p>
      <div class="eq">${tex(String.raw`\text{fatigue index} = \frac{\text{highest} - \text{lowest}}{\text{highest}} \times 100 = \frac{${M.P_PEAK} - ${M.P_LOW}}{${M.P_PEAK}} \times 100 = ${f(M.FI, 1)}\%`)}</div>
      <p>パワーは、最初の数回のスプリントで最も速く下がります。クレアチンリン酸の貯蔵が、${M.SPR.rest} 秒の休息で再合成されるより速く減るからです。そのあと、有酸素系がより多くのエネルギーを供給するにつれて、下がり方は落ち着きます。PCr の回復が速い、より鍛えられた選手は、疲労指数が低いです。</p>
      <p>この章では、疲労が<b>どこで</b>起こるか（中枢か末梢か）を分け、次に<b>何が</b>原因か（PCr とグリコーゲンの枯渇、H⁺、脱水と暑さ）、そして体がどう<b>回復する</b>か、回復が足りないと何が起こるか（オーバートレーニング）を扱います。</p>`,
    cam: { target: [ST.sprints, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'power', look: {}, scene: 'sprints',
    fig: "くり返しのスプリント",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "中枢性疲労と末梢性疲労", sub: "神経系の中か、筋そのものの中か",
    body: `
      <p class="lede">力を出すには、脳からクロスブリッジまで、途切れのない連鎖が必要です。疲労は、その連鎖のどこでも起こりえます。</p>
      ${tbl(['link', 'type', 'role'], M.CHAIN.map(c => [c.name, c.side, c.is]))}
      <p><b>中枢性疲労</b>は、神経系が筋に送る駆動が下がることです。動員される運動単位が減り、発火が減ります。筋は、直接刺激されれば、もっと強く収縮できます。原因には次のものがあります。</p>
      <ul>${M.CENTRAL.map(x => `<li>${x}</li>`).join('')}</ul>
      <p>それは防御的です。筋や体温が危険な状態に達する前に、脳が駆動を下げます。疲労が本当の消耗の前に感じられ、意欲、音楽、観客がパフォーマンスを変えうるのは、そのためです。</p>
      <p><b>末梢性疲労</b>は、神経筋接合部、またはその先の、筋線維そのものの中で起こります。原因には次のものがあります。</p>
      <ul>${M.PERIPHERAL.map(x => `<li>${x}</li>`).join('')}</ul>
      <p>図では、活動電位（青）が駆動を連鎖に沿って運び、光るリンクが、中枢の部位と末梢の部位の間で切り替わります。実際の運動のほとんどでは、両方が関わります。</p>`,
    cam: { target: [ST.chain, 4.6, 0], az: -8, el: 8, dist: 56 }, lit: 'fiber', look: {}, scene: 'chain',
    fig: "脳から筋へ",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "ホスホクレアチンの枯渇", sub: "短時間の最大努力による疲労",
    body: `
      <p class="lede">数秒の全力の運動では、ATP は主にクレアチンリン酸（PCr）から再合成されます。その貯蔵は小さく、減るにつれてパワーが下がります。</p>
      <p>例示の図では、${M.PCR.sprint} 秒のスプリントで、安静時の PCr のおよそ ${f(M.pcrEnd)}% が残ります。回復は有酸素的です。ミトコンドリアが、酸化的リン酸化でつくられる ATP を使って PCr を再合成するので、酸素と時間が必要になります。半減期がおよそ ${M.PCR.half} 秒のとき、使われた PCr のうち戻る割合は</p>
      <div class="eq">${tex(String.raw`\text{restored} = 100\% \times \left(1 - 0.5^{\,t/${M.PCR.half}\,\text{s}}\right)`)}</div>
      ${tbl(['rest', ...M.REST_TIMES.map(r => `${r} s`)], [["回復した割合 (%)", ...M.REST_TIMES.map(r => f(M.restored(r), 1))]])}
      <p>だから、スプリントのトレーニングでは、質を求めるときには休息の間隔を長く（2–3 分以上）とり、疲労への耐性を鍛えるときには短くとります。PCr が使われると遊離する無機リン酸（Pi）もたまり、クロスブリッジの力を直接下げるので、疲労に加わります。</p>
      <p>有酸素系を鍛えると、PCr の回復が速くなり、選手がスプリントを繰り返すのに役立ちます。クレアチンのサプリメントは、PCr の貯蔵を増やし、高強度の運動の繰り返しに役立ちます。</p>`,
    cam: { target: [ST.pcr, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'pcrline', look: {}, scene: 'pcr',
    fig: "使われ、再合成されるPCr",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "グリコーゲンの枯渇", sub: "長い持久系競技の疲労",
    body: `
      <p class="lede">約 90 分を超えて、よいペースで続く運動では、限界はしばしば燃料です。筋と肝臓のグリコーゲンが少なくなります。</p>
      <ul>
        <li><b>筋グリコーゲン</b>が減ると、筋線維は解糖を十分な速さで進められなくなり、脂肪の酸化も ATP を同じ速さでは供給できません。ペースを落とさなければなりません。マラソンでは「壁にぶつかる」と言います。</li>
        <li><b>肝グリコーゲン</b>が減ると、血糖が下がります（低血糖）。脳はグルコースに頼っているので、これが<b>中枢性</b>疲労を引き起こします。めまい、集中力の低下、駆動の喪失です。</li>
      </ul>
      <p>例示の図では、水だけを飲む自転車選手は、約 ${Math.round(M.wallAt(M.GLY.without))} 分後に、筋グリコーゲンが「壁」の水準まで減ります。1 時間あたり ${M.CARB_H} g の炭水化物をとれば、血糖が保たれ、筋グリコーゲンの一部が温存されるので、約 ${Math.round(M.wallAt(M.GLY.with))} 分まで遅れます。</p>
      <p>グリコーゲンの枯渇は、筋線維の種類にもよります。中程度のペースでは、遅筋線維が最初に空になります。終盤のスパートは、グリコーゲンがまだ残る速筋線維を動員するが、それもやがて尽きます。</p>
      <p>予防は、燃料補給の戦略に従います。有酸素系を鍛える（同じペースでより多くの脂肪を使う）、長い競技の前に炭水化物をたくわえる、前と最中に炭水化物をとる、ペースを一定にします。</p>`,
    cam: { target: [ST.glycogen, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'without', look: {}, scene: 'glycogen',
    fig: "長時間のライドにおけるグリコーゲン",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "H⁺ とアシドーシス", sub: "約 1 分続く激しい運動の疲労",
    body: `
      <p class="lede">無酸素の解糖が速く進むと、水素イオンが、緩衝されたり取り除かれたりするより速く、筋にたまり、pH が下がります。</p>
      <p>pH は対数の尺度で、[H⁺] = 10<sup>−pH</sup> mol/L です。仮想の図では、筋の pH が ${f(M.PH.rest, 1)} から ${f(M.PH.end, 1)} へ下がります。</p>
      <div class="eq">${tex(String.raw`\frac{[\text{H}^+]_{${f(M.PH.end, 1)}}}{[\text{H}^+]_{${f(M.PH.rest, 1)}}} = 10^{\,${f(M.PH.rest, 1)} - ${f(M.PH.end, 1)}} = 10^{${f(M.PH.rest - M.PH.end, 1)}} \approx ${f(M.H_RATIO, 1)}`)}</div>
      <p>「わずか」${f(M.PH.rest - M.PH.end, 1)} の低下で、水素イオンは ${f(M.H_RATIO, 1)} 倍になります（${Math.round(M.hplus(M.PH.rest))} から ${Math.round(M.hplus(M.PH.end))} nmol/L）。</p>
      <p>アシドーシスが疲労に関わると考えられているしくみは次のとおり。</p>
      <ul>
        <li><b>ホスホフルクトキナーゼ（PFK）</b>を阻害し、解糖を遅くします。</li>
        <li><b>カルシウム</b>の放出と、カルシウムのトロポニンへの結合を妨げ、クロスブリッジの形成を減らします。</li>
        <li>痛みの受容器を刺激し、努力の感覚を増します（中枢への効果）。</li>
      </ul>
      <p>乳酸そのものは、もはや原因とは見られていません。それは燃料であり、このような運動の疲労は、H⁺ と無機リン酸がともに引き起こします。血液中の重炭酸塩は H⁺ を緩衝します（重炭酸ナトリウムのサプリメントは 1–7 分の競技で役立つことがある）。トレーニングは、筋の緩衝能力と、H⁺ と乳酸を取り除く能力を高めます。</p>`,
    cam: { target: [ST.acid, 4.0, 0], az: -10, el: 10, dist: 48 }, lit: 'hions', look: {}, scene: 'acid',
    fig: "酸性になっていく筋線維",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "脱水と高体温", sub: "暑さの中での運動による疲労",
    body: `
      <p class="lede">運動する筋は、エネルギーの大部分を熱として放出します。暑くて湿度が高い条件では、その熱を失うことが限界になり、脱水がそれを悪化させます。</p>
      <ul>
        <li><b>血液の取り合い：</b> 血液は、筋にも、熱を逃がす皮膚にも必要です。発汗で血漿量が減ると、1 回拍出量が減り、心拍数が上がります（心血管ドリフト）。どちらにも回せる血液が減ります。</li>
        <li><b>冷却の低下：</b> 脱水した選手は、汗の量が減り、皮膚に送る血液も減るので、深部体温が速く上がります。</li>
        <li><b>防御的なブレーキ：</b> 深部と脳の温度が約 ${M.HEAT.critical} °C に近づくと、脳は筋への駆動を下げます。熱中症を防ぐ<b>中枢性</b>疲労です。</li>
      </ul>
      <p>例示の図では、汗を補うように飲むランナーは、1 時間後に ${f(M.HEAT.fluids, 1)} °C 付近で落ち着き、水分をとらない同じランナーは、約 ${Math.round(M.critAt)} 分後に ${M.HEAT.critical} °C を超えて上がります。</p>
      <p>グリコーゲンも、暑さの中では速く使われます。予防は、暑熱順化（暑さの中で 10–14 日トレーニングすると、血漿量と発汗量が増え、同じペースでの深部体温が下がる）、運動の前と最中の水分補給、プレクーリング（アイススラリー、冷却ベスト）、ペースと時間帯の調整です。</p>`,
    cam: { target: [ST.heat, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'dry', look: {}, scene: 'heat',
    fig: "暑さの中での深部体温",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "回復：EPOC", sub: "運動後の余分な酸素が何のためにあるか",
    body: `
      <p class="lede">運動のあと、酸素摂取量は、数分から数時間、安静時より高いままです。この運動後の過剰酸素消費量（EPOC）は、体を元に戻すための費用を払います。</p>
      ${tbl(['component', 'when', "何を回復させるか"], M.EPOC_PHASES.map(p => [p.name, p.when, p.does]))}
      <p>仮想の図では、摂取量が ${f(M.vo2At(0), 1)} L/分から ${M.EP.rest} L/分へ戻っていきます。示された ${M.EP.span} 分のあいだに、速い成分はおよそ ${f(M.EP_FAST, 1)} L の酸素を使い、遅い成分はおよそ ${f(M.EP_SLOW, 1)} L を使います。遅い成分は、1 分あたりでは小さいが、はるかに長く続きます。</p>
      <ul>
        <li><b>速い成分</b>は、2–3 分でほぼ終わります。数分の休息で、PCr がほぼ元に戻る理由です。</li>
        <li><b>遅い成分</b>は、乳酸の除去（大部分は燃料として酸化され、一部は肝臓でグルコースにつくり直される）、まだ強く働いている心臓と呼吸筋の余分な仕事、上がった体温、アドレナリンなどのホルモンの影響をまかないます。長い、あるいは非常に強い運動のあとは、何時間も続くことがあります。</li>
      </ul>
      <p>体を安静に戻すのを速めるものはすべて、積極的なクールダウンから、暑さの中での冷却まで、遅い成分を短くします。</p>`,
    cam: { target: [ST.epoc, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'fast', look: {}, scene: 'epoc',
    fig: "速いEPOCと遅いEPOC",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "グリコーゲンの再合成", sub: "燃料の補給には 1 日かかり、タイミングが重要",
    body: `
      <p class="lede">消耗する持久運動のあと、グリコーゲンの再合成は、PCr よりずっと長くかかります。十分な炭水化物があれば約 1 日、なければもっとかかります。</p>
      ${tbl(["運動後", "速度（例示）", "満タンに戻る"], M.RS_PLANS.map(p => [p.name, `${p.rate} mmol/kg/h${p.delay ? `、${p.delay} 時間後にはより低い速度で` : ''}`, M.rsHours(p) > M.RS.span ? `${M.RS.span} 時間以上` : `約 ${Math.round(M.rsHours(p))} 時間`]))}
      <p>例示の速度、1 時間に ${plan('early').rate} mmol/kg で、${M.RS.from} から ${M.RS.full} mmol/kg まで戻すには、</p>
      <div class="eq">${tex(String.raw`\frac{${M.RS.full} - ${M.RS.from}\ \text{mmol/kg}}{${plan('early').rate}\ \text{mmol/kg/h}} = ${f((M.RS.full - M.RS.from) / plan('early').rate)}\ \text{h}`)}</div>
      <ul>
        <li><b>タイミング：</b> 運動の直後の数時間が最も速いです。筋がインスリンに敏感で、グリコーゲン合成酵素が最も活発だからです。次の練習が 1 日以内にあるときは、炭水化物（最初の ${M.RECOVER.h} 時間、1 時間あたり ${f(M.RECOVER.g[0], 1)}–${f(M.RECOVER.g[1], 1)} g/kg）をすぐにとることが、最も重要になります。</li>
        <li><b>量：</b> 炭水化物の少ない食事では、2 日後でも貯蔵が足りません。</li>
        <li>回復のための軽食にたんぱく質を足すと、筋の修復に役立ち、炭水化物の摂取が少ないときには、グリコーゲンの合成にも役立つことがあります。</li>
      </ul>
      <p>だから、1 日二回トレーニングする選手や、大会に出る選手は、すぐに補給します。競技の間が数日あるなら、タイミングよりも 1 日の炭水化物の総量が重要になります。</p>`,
    cam: { target: [ST.resynth, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'early', look: {}, scene: 'resynth',
    fig: "グリコーゲンを補充する",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "積極的回復と受動的回復、睡眠", sub: "軽く動き続け、そのあと十分に眠る",
    body: `
      <p class="lede">激しい運動のあとの数時間をどう過ごすかで、回復の速さが変わります。</p>
      <p><b>能動的回復</b>（軽いジョギング、水泳、低い強度の自転車）は、筋への血流を保ちます。働いている筋線維、心臓、肝臓が乳酸をとりこんで使うので、じっと休む場合（<b>受動的回復</b>）より、血中乳酸が速く下がります。例示の図では、${M.LR.start} mmol/L から始めると：</p>
      ${tbl(['', `${M.LR.at} 分後`], [["積極的回復", `${f(M.lacAt(M.LR.at, M.LR.tauActive), 1)} mmol/L`], ["受動的回復", `${f(M.lacAt(M.LR.at, M.LR.tauPassive), 1)} mmol/L`]])}
      <p>能動的回復は、同じ日の予選、ラウンド、試合の間に最も役立ちます。スプリントの間の PCr の再合成には、受動的な休息が今も必要で、余分な運動はそれを遅らせます。</p>
      <p><b>睡眠</b>は、最も重要な回復の手段です。成長ホルモンは、おもに深い睡眠で分泌され、組織の修復を支えます。睡眠は、神経系と免疫の機能を回復させます。成人は 1 晩に約 ${M.SLEEP.adult[0]}–${M.SLEEP.adult[1]} 時間、青年は ${M.SLEEP.teen[0]}–${M.SLEEP.teen[1]} 時間が必要です。睡眠が少なすぎると、反応時間、持久力、気分、判断力が悪くなり、けがや病気の増加と結びつきます。昼寝、一定の就寝時刻、夕方以降の画面とカフェインを控えることが役立ちます。</p>
      <p>栄養と水分の再補給（前のページ）が、回復の全体像を完成させます。</p>`,
    cam: { target: [ST.lactate, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'active', look: {}, scene: 'lactate',
    fig: "積極的回復と受動的回復の比較",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "冷水浴とそのほかの方法", sub: "証拠が示すものと示さないもの",
    body: `
      <p class="lede">試合後にアイスバスがよく使われます。その根拠は確かにあるが限られており、目的によって変わります。</p>
      <p>よくある方法は、腰または胸まで ${M.CWI.range[0]}–${M.CWI.range[1]} °C の水に ${M.CWI.dur[0]}–${M.CWI.dur[1]} 分浸かるものです（図では ${M.CWI.temp} °C で ${M.CWI.min} 分）。提案されている仕組みは次のとおりです。冷却によって組織の温度が下がり、神経伝導が遅くなります（痛みが減る）。脚の血管が収縮し、腫れが抑えられる可能性があります。水圧が脚の体液を心臓のほうへ押し戻します。</p>
      <ul>
        <li><b>研究が示す傾向：</b>冷水浸漬は、翌日から翌々日にかけての筋肉痛や主観的な疲労感を減らすことがあり、試合が立て続けにある場合にはパフォーマンスの助けになる可能性があります。</li>
        <li><b>明確には示されていないこと：</b>筋機能の実際の回復速度に対する大きな、または一貫した効果。研究の多くは規模が小さく、選手は自分が浸かったかどうかを知っているため、プラセボ効果を排除しにくいです。</li>
        <li><b>考えられる代償：</b>レジスタンストレーニングの直後に冷水浸漬を定期的に行うと、筋の大きさと筋力の長期的な向上が小さくなることが分かっています。おそらく、適応を促す炎症やシグナル伝達を弱めるためでしょう。</li>
      </ul>
      <p>したがって、適応が目的のトレーニング期よりも、大会や過密日程に向いています。<b>コンプレッションウェア</b>や<b>マッサージ</b>は、筋肉痛と主観的な回復感にわずかな効果を示します。これらのどれも、睡眠、食事、計画的な休養の代わりにはなりません。</p>`,
    cam: { target: [ST.cold, 4.4, 0], az: -14, el: 14, dist: 40 }, lit: 'water', look: {}, scene: 'cold',
    fig: "アイスバス",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "オーバートレーニング", sub: "回復が追いつかないとき",
    body: `
      <p class="lede">きついトレーニングは、短期的な疲労を起こすためのものです。負荷が回復する能力を超え続けると、問題が始まります。</p>
      ${tbl(['state', "パフォーマンスが回復するまで"], M.OVER.map(o => [o.name, o.back]))}
      <ul>
        <li><b>機能的オーバーリーチング</b>は、計画的な短い期間の過負荷です。パフォーマンスはいったん落ち、数日間軽めのトレーニングをすると超回復します。よいピリオダイゼーションの一部です。</li>
        <li><b>非機能的オーバーリーチング</b>はもっと長く続きます。回復に数週間から数か月かかり、最後に得られるものはありません。</li>
        <li><b>オーバートレーニング症候群</b>は、休んでもパフォーマンスが長期的に低下する状態で、数か月以上続きます。</li>
      </ul>
      <p>兆候には、トレーニングしてもパフォーマンスが落ちること、疲労が続くことや脚の重さ、気分の乱れ（いらだち、意欲の低下、抑うつ）、睡眠不良、頻繁な感染症、食欲と体重の減少、安静時心拍数や心拍変動の変化があります。これを確定できる単一の検査はなく、ほかの原因（病気、低いエネルギー利用可能性、貧血）を除外しなければなりません。</p>
      <p>予防は、回復週を入れてトレーニングをピリオダイズし、負荷を徐々に上げ、十分に食べ、十分に眠り、そして<b>モニタリング</b>することです。モニタリングの対象は、トレーニング負荷と RPE、気分の質問票、睡眠、安静時心拍数です。治療は休養で、ときに数か月に及ぶため、予防がとても重要になります。</p>`,
    cam: { target: [ST.over, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'ots', look: {}, scene: 'over',
    fig: "きつい練習ブロックの3つの結果",
  },
];

const link = k => { const c = M.CHAIN.find(x => x.key === k); return { text: `${c.name} (${c.side}): ${c.is}.`, facts: () => [["ここでの疲労は", c.side]] }; };
const rs = k => { const p = plan(k); return { text: `${p.name}（例示）。`, facts: s => { const t = trace(s, 'resynth', 0, M.RS.span); return [['hours', f(t, 1)], ['glycogen', `${Math.round(M.rsAt(p, t))} mmol/kg`]]; } }; };
const ov = k => { const o = M.OVER.find(x => x.key === k); return { text: `${o.name}：${o.back}でパフォーマンスが回復（例示）。`, facts: () => [['lowest', `${f(Math.min(...Array.from({ length: 121 }, (_, i) => o.f(i / 10))), 2)} × 開始時`]] }; };
export const PLATES = {
  power: { text: "各スプリントのピークパワー（仮想データ）。", facts: () => [['highest', `${M.P_PEAK} W`], ['lowest', `${M.P_LOW} W`]] },
  index: { text: "疲労指数：パワーが最高値に対して何 % 低下したか。", facts: () => [["疲労指数", `${f(M.FI, 1)}%`]] },
  brain: link('brain'), cord: link('cord'), neuron: link('neuron'), nmj: link('nmj'), fiber: link('fiber'),
  signals: { text: "指令を運ぶ活動電位。中枢性疲労では頻度が下がります。", facts: () => [["中枢性の原因", M.CENTRAL.length], ["末梢性の原因", M.PERIPHERAL.length]] },
  sprint: { text: `${M.PCR.sprint} 秒間の全力スプリント。`, facts: () => [["残りのPCr", `${f(M.pcrEnd)}%`]] },
  pcrline: { text: "筋のホスホクレアチン：スプリントで消費され、回復中に有酸素的に再合成されます（例示）。", facts: s => { const t = trace(s, 'pcr', 0, M.PCR.span); return [['time', `${Math.round(t)} s`], ['PCr', `${f(M.pcrAt(t))}%`]]; } },
  resttimes: { text: "各休息の後に、消費された PCr のどれだけが戻ったか。", facts: () => M.REST_TIMES.map(r => [`${r} s`, `${f(M.restored(r), 1)}%`]) },
  without: { text: "水だけで走った自転車運動中の筋グリコーゲン（例示）。", facts: () => [["壁にぶつかるのは次の後", `約 ${Math.round(M.wallAt(M.GLY.without))} 分`]] },
  with: { text: `炭水化物を 1 時間あたり ${M.CARB_H} g とった場合の筋グリコーゲン（例示）。`, facts: () => [["壁にぶつかるのは次の後", `約 ${Math.round(M.wallAt(M.GLY.with))} 分`]] },
  wall: { text: "ペースを落とさなければならない水準。", facts: () => [['level', `${M.GLY.wall} mmol/kg`]] },
  cell: { text: "筋線維の筋形質。解糖が行われる場所です。", facts: () => [['buffers', "タンパク質、リン酸、重炭酸（血液中）"]] },
  hions: { text: "水素イオン：濃度に比例して描いてあります。", facts: s => { const ph = M.phAt(M.U(s, 'acid')); return [['pH', f(ph, 2)], ['[H⁺]', `${Math.round(M.hplus(ph))} nmol/L`]]; } },
  gauge: { text: "筋の pH：対数目盛なので、わずかな低下が H⁺ の大きな増加を表します。", facts: () => [['rest', f(M.PH.rest, 1)], ["きつい1分間の終わり", f(M.PH.end, 1)], ["H⁺ の比", `${f(M.H_RATIO, 1)}×`]] },
  dry: { text: "水分を補給しない場合の深部体温（例示）", facts: () => [["60分後", `${f(M.coreAt(60, M.HEAT.dry), 1)} °C`], [`${M.HEAT.critical} °C を超える時点`, `約 ${Math.round(M.critAt)} 分`]] },
  fluids: { text: "汗で失った分を補う場合の深部体温（例示）。", facts: () => [["60分後", `${f(M.coreAt(60, M.HEAT.fluids), 1)} °C`]] },
  critical: { text: "この深部体温の付近で、脳は筋への指令を弱めます。", facts: () => [['about', `${M.HEAT.critical} °C`]] },
  fast: { text: `${M.EPOC_PHASES[0].name}: ${M.EPOC_PHASES[0].does}.`, facts: () => [["酸素（図）", `${f(M.EP_FAST, 2)} L`], ['lasts', M.EPOC_PHASES[0].when]] },
  slow: { text: `${M.EPOC_PHASES[1].name}: ${M.EPOC_PHASES[1].does}.`, facts: () => [["酸素（図）", `${f(M.EP_SLOW, 2)} L`], ['lasts', M.EPOC_PHASES[1].when]] },
  recvo2: { text: "回復中の酸素摂取量（仮想データ）。", facts: () => [["運動の終わりに", `${f(M.vo2At(0), 1)} L/min`], ['resting', `${M.EP.rest} L/min`]] },
  early: rs('early'), late: rs('late'), low: rs('low'),
  full: { text: "満タンの筋グリコーゲン貯蔵（例示）。", facts: () => [['level', `${M.RS.full} mmol/kg`]] },
  active: { text: "積極的回復：血中乳酸がより速く下がります（例示）。", facts: () => [[`${M.LR.at} 分後`, `${f(M.lacAt(M.LR.at, M.LR.tauActive), 1)} mmol/L`]] },
  passive: { text: "受動的回復：じっと休みます（例示）。", facts: () => [[`${M.LR.at} 分後`, `${f(M.lacAt(M.LR.at, M.LR.tauPassive), 1)} mmol/L`]] },
  mark20: { text: `回復開始から ${M.LR.at} 分。`, facts: () => [['difference', `${f(M.lacAt(M.LR.at, M.LR.tauPassive) - M.lacAt(M.LR.at, M.LR.tauActive), 1)} mmol/L`]] },
  tub: { text: "アイスバス。", facts: () => [['water', `${M.CWI.range[0]}–${M.CWI.range[1]} °C`], ['time', `${M.CWI.dur[0]}–${M.CWI.dur[1]} 分`]] },
  water: { text: "冷水：1～2 日は筋肉痛を和らげることがあるが、筋力トレーニング後に定期的に使うと向上を鈍らせるおそれがあります。", facts: () => [['here', `${M.CWI.temp} °C`]] },
  athlete: { text: "腰まで浸かる。", facts: () => [['time', `${M.CWI.min} min`]] },
  ripples: { text: "水面のさざ波。", facts: () => [['moves', "選手が落ち着くにつれて"]] },
  thermo: { text: "水の温度。", facts: () => [['reading', `${M.CWI.temp} °C`]] },
  for: ov('for'), nfor: ov('nfor'), ots: ov('ots'),
};
