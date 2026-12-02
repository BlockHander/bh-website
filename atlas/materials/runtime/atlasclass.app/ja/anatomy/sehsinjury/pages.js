// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const grade = s => M.GRADES[M.cycle(s, 'soft', 3).k];
const SESSION_TEXT = `${M.SESSION.min} 分のセッションを ${M.SESSION.rpe} と評価すると ${M.SESSION.rpe} × ${M.SESSION.min} = ${M.SESSION_AU} 任意単位（AU）`;
const week = s => M.weekAt(M.U(s, 'acwr'));

export const PAGES = [
  {
    kicker: "第12章", title: "けが", sub: "内的リスク要因と外的リスク要因",
    body: `
      <p class="lede">スポーツ傷害の多くは、運が悪かったからではありません。組織にかかる負荷が耐えられる限度を超えたときに起こり、選手の内側と周囲の多くのものが、このつり合いの両側を変えます。</p>
      <p><b>内的</b>リスク要因は選手自身のもの、<b>外的</b>リスク要因は外からくるものです。図は、それぞれを順に光らせます。</p>
      ${tbl(['factor', 'type', "なぜ大切か"], M.RISKS.map(r => [r.name, r.kind, r.why]))}
      <p>要因は組み合わさります。疲れた選手（内的）が、ぬれたピッチ（外的）で、試合が詰まった週の終わり（外的）にプレーすると、どの要因ひとつから想像するよりずっと危険です。以前のけがは単独で最も強い予測因子で、だから完全なリハビリテーションがとても大切です。</p>
      <p>変えられる要因（体力、技術、負荷、用具、競技面）と、変えられない要因（年齢、性別、以前のけが）があります。予防は前者に力を入れ、後者はスクリーニングして、リスクの高い選手に特別な注意を向けます。</p>`,
    cam: { target: [ST.risk, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'previous', look: {}, scene: 'risk',
    fig: "けがのリスク要因",
  },
  {
    kicker: "B.3.1 · IB SEHS HL", title: "急性損傷と使いすぎによる損傷", sub: "1回の大きな負荷、または多数の小さな負荷",
    body: `
      <p class="lede">どの組織にも許容量があります。壊れる前に耐えられる負荷です。傷害が急性か慢性かは、その許容量がどのように超えられたかで決まります。</p>
      <ul>
        <li><b>急性</b>の傷害は、はっきり特定できる1つの出来事で突然起こります。許容量をはるかに超える1回の負荷（タックル、転倒、タイミングの合わない着地）です。痛みと腫れはすぐに出ます。捻挫、肉離れ、骨折、脱臼、脳しんとうはたいてい急性です。</li>
        <li><b>慢性（使い過ぎ）</b>の傷害は、それぞれ許容量の範囲内にある負荷のくり返しで、少しずつ進みます。セッションの間に組織が十分に修復されないと、許容量がじわじわ下がり、ふつうの負荷でも耐えられなくなります。傷害の瞬間はなく、痛みは運動中や運動後の軽いものから始まり、悪化します。</li>
      </ul>
      <p>例示した右側のパネルでは、毎日のセッションが組織に、元の許容量の ${M.REP.load} の負荷をかけます。1回ごとに許容量が ${M.REP.damage} 減りますが、1日の回復で戻るのは ${M.REP.repair} だけで、1日あたり ${f(M.REP.damage - M.REP.repair, 3)} の純減です。許容量は ${M.CAP0} から ${M.REP.load} へ、(${M.CAP0} − ${M.REP.load}) ÷ ${f(M.REP.damage - M.REP.repair, 3)} = ${M.N_FAIL} セッションで下がります。${M.N_FAIL} 日目に、いつものセッションでけがをします。</p>
      ${tbl(["使いすぎによる損傷", "典型的な例"], M.OVERUSE.map(o => [o.name, o.ex]))}
      <p>使い過ぎ障害のほとんどは、トレーニングの誤りから生じます。多すぎる、急ぎすぎ、頻度が高すぎる、休みが足りません。持久系や反復の多い競技、そして成長中の骨や腱の付着部がもろい若い選手に多く見られます。</p>`,
    cam: { target: [ST.overuse - 0.4, 3.0, 0], az: -6, el: 8, dist: 60 }, lit: 'overuse', look: {}, scene: 'overuse',
    fig: "急性と使いすぎの比較",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "軟部組織の損傷", sub: "捻挫、肉ばなれ、打撲",
    body: `
      <p class="lede">軟部組織（靱帯、筋、腱）は、最もよく傷つく組織です。傷害は、壊れた組織の名前で呼ばれます。</p>
      ${tbl(['injury', 'tissue', 'example'], M.SOFT.map(x => [x.name, x.tissue, x.ex]))}
      <p>捻挫と肉離れは、組織がどれだけ断裂したかで<b>グレード分け</b>されます。図では、グレードが上がるにつれて、靱帯と筋腱複合体のコラーゲン線維が切れていきます。</p>
      ${tbl(['grade', 'damage'], M.GRADES.map(g => [g.g, g.is]))}
      <p><b>打撲</b>は、直接の打撃で筋が骨に押しつぶされ、出血（血腫）が組織に広がるものです。太ももの深い打撲を早すぎる時期にマッサージしたり温めたりすると、筋の中に骨ができること（骨化性筋炎）があり、早い時期にはやさしく処置する理由の1つです。</p>
      <p>肉離れは、2つの関節をまたぐ筋が速く伸張性に収縮したときにいちばん多く起こります。スプリントでのハムストリングス、地面を蹴るときのふくらはぎ（腓腹筋）です。靱帯の捻挫は足首にいちばん多く、足が内側に倒れる（内がえし）ときに起こります。</p>`,
    cam: { target: [ST.soft - 1, 2.0, 0], az: -6, el: 10, dist: 56 }, lit: 'sprain', look: {}, scene: 'soft',
    fig: "捻挫、肉ばなれ、打撲",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "骨の損傷：骨折", sub: "骨はどのように折れるのか、そして折れ方のパターンから力がわかる理由",
    body: `
      <p class="lede">骨折は骨が折れることです。力の向きと種類は、折れ方のパターンに跡を残します。</p>
      ${tbl(['fracture', "見た目と原因"], M.FRACTURES.map(x => [x.name, x.is]))}
      <p>骨折は、<b>閉鎖骨折</b>（単純骨折）、つまり ${M.OPEN_CLOSED.closed} ものと、<b>開放骨折</b>（複雑骨折）、つまり ${M.OPEN_CLOSED.open} ものにも分けられます。</p>
      <p>徴候：骨の1点の痛み、腫れ、変形、機能の喪失、ときにはきしむ感じ（轢音）。X線で確定しますが、疲労骨折は2〜3週間写らないことがあり、MRIや骨シンチグラフィーなら早く見つかります。</p>
      <p><b>疲労骨折</b>は使い過ぎ障害です。くり返しの負荷が、骨がつくり直されるより速く微小な損傷を起こします。走行距離を急に増やしたランナー（脛骨、中足骨）に多く、エネルギー不足があるとさらに起こりやすく、女性選手では月経の乱れ（骨密度の低下）もリスクです。</p>`,
    cam: { target: [ST.bone, 3.6, 0], az: -6, el: 8, dist: 64 }, lit: 'transverse', look: {}, scene: 'bone',
    fig: "骨折の種類",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "関節の損傷", sub: "ACL、半月板、脱臼",
    body: `
      <p class="lede">関節は、靱帯、軟骨、周りの筋で保たれています。関節の傷害は、関わる組織の治りが遅い、あるいは治らないため、シーズンを終わらせることがあります。</p>
      <p><b>前十字靱帯（ACL）。</b>膝の内部で、ACLは大腿骨の後ろ側から脛骨の前側へ走り、脛骨が大腿骨の下で前にずれるのを防ぎます（後十字靱帯は後ろにずれるのを防ぎます）。図では、臨床で行う（ラックマン）テストのように脛骨が前に引き出されています。ACLが無傷なら約 ${M.KNEE.normal} mm 動き、切れると、はるかに大きく動きます（例示の数値）。アースロメーターで左右差が ${M.SIDE_DIFF} mm 以上あれば、断裂が疑われます。</p>
      <p>ACL断裂の多くは<b>非接触</b>で、次のときに起こります。</p>
      <ul>${M.ACL_RISK.map(r => `<li>${r}</li>`).join('')}</ul>
      <p>切れたACLはひとりでには治りません。切り返しの多い競技に戻りたい選手は、たいてい腱の移植で再建し、そのあと9か月以上をリハビリテーションに費やします。膝の負荷を分散する軟骨のクッションである<b>半月板</b>も、ひねりで同時に切れることがよくあります。</p>
      <p><b>脱臼</b>：関節の骨が完全にずれて接触を失うこと（一部だけなら亜脱臼）。最も多いのは肩で、外に回して伸ばした腕をついて転ぶと、上腕骨頭が浅い受け皿から前に押し出されます。靱帯と関節包が伸びたり切れたりするので、くり返すことがあります。</p>`,
    cam: { target: [ST.knee + 0.4, 4.2, 0], az: -10, el: 8, dist: 40 }, lit: 'acl', look: {}, scene: 'knee',
    fig: "膝のACL",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "脳しんとう", sub: "打撃による脳の傷害。段階的な競技復帰",
    body: `
      <p class="lede">脳しんとうは、頭への打撃、または頭を揺さぶる体への打撃で起こる脳の傷害です。ほとんどは意識を失わないため、多くが見逃されます。</p>
      <p>脳は頭蓋骨の中で脳脊髄液に浮かんでいます。頭が打たれたり急に止められたりすると、まず頭蓋骨の速度が変わります。脳は遅れて、衝撃を受けた側の頭蓋骨にぶつかり（<b>衝撃損傷</b>）、反対側にはね返ります（<b>対側損傷</b>）。頭の回転は神経線維にもずれの力を加えます。損傷は脳の細胞のはたらき方にあり、ふつうの画像検査では見えないことがほとんどです。</p>
      <p>徴候と症状は、すぐに出ることも、数時間かけて出ることもあります。</p>
      <ul>${M.SIGNS.map(x => `<li>${x}</li>`).join('')}</ul>
      <p>ルールは<b>「迷ったら、休ませる」</b>です。脳しんとうが疑われる選手はプレーから外れ、その日は戻りません。回復する前に2回目の打撃を受けると、はるかに重大になりえます。復帰は段階的な方法で進め、各段階は少なくとも ${M.STEP_H} 時間とし、症状が戻ったら1段階前に戻ります。</p>
      ${tbl(['step', 'stage', 'activity'], M.RTS.map(r => [r.step, r.name, r.is]))}
      <p>したがって、すべての段階が最初の試みで通っても、競技復帰は早くても段階1を始めてから ${M.MIN_DAYS} 日後です。子どもや青少年は、たいていもっと慎重に扱います。</p>`,
    cam: { target: [ST.concussion + 1.2, 5.6, 0], az: -6, el: 8, dist: 36 }, lit: 'brain', look: {}, scene: 'concussion',
    fig: "直撃損傷と対側損傷",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "けがの予防：ウォームアップなど", sub: "温まった筋が裂けにくい理由",
    body: `
      <p class="lede">予防は、変えられるリスク要因に働きかけます。最もなじみ深いのはウォームアップで、組織そのものを変えることでも効果を発揮します。</p>
      ${tbl(["ウォームアップの部分", "働き"], M.WARMUP.map(w => [w.name, w.is]))}
      <p>温まった筋腱複合体はやわらかく、より長く伸び、壊れる前により多くのエネルギーを吸収します。図は、例示した曲線で、実験室の試験で見られるパターンを示しています。応力–ひずみ曲線の下の面積が破断までに吸収されるエネルギーで、ここでは温まった筋のほうが ${f(100 * M.E_GAIN)}% 多くなっています。温めることは、神経伝導と反応時間も速くします。</p>
      <p>そのほかの予防策：</p>
      <ul>
        <li><b>体系化されたプログラム</b>、たとえば FIFA 11+（ランニング、筋力、プライオメトリクス、バランスの運動）は、定期的に行うとチームスポーツのけがを減らします。</li>
        <li><b>筋力と神経筋のトレーニング</b>：肉離れにはハムストリングスの伸張性運動（ノルディックカール）、ACL損傷には着地と切り返しの技術。</li>
        <li><b>防具</b>：ヘルメット、マウスガード、すね当て、サポーター、テーピングを、正しく合わせて使います。</li>
        <li><b>ルールと審判</b>：危険なタックルの禁止、脳しんとうによる交代。</li>
        <li><b>負荷の管理</b>：次のページ。</li>
      </ul>`,
    cam: { target: [ST.warm - 0.5, 4.0, 0], az: -6, el: 8, dist: 52 }, lit: 'warm', look: {}, scene: 'warm',
    fig: "冷えた筋と温まった筋を破断するまで伸ばす",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "負荷の管理：急性：慢性負荷比", sub: "トレーニング負荷の急な上昇が、どのように傷害のリスクを高めるか",
    body: `
      <p class="lede">しっかり、そして着実にトレーニングする選手は、けがが増えるのではなく減ります。問題は、体が適応できる速さを超えて上がるトレーニング負荷から生じます。</p>
      <p>コーチは内的負荷を<b>セッションRPE</b>で数値にします。選手が感じた運動のきつさの評価（0〜10）に、セッションの分数をかけたものです。${SESSION_TEXT}。</p>
      <p><b>急性：慢性負荷比（ACWR）</b>は、今週の負荷（急性）を、過去4週間の週ごとの平均負荷（慢性、選手が準備できている量）と比べます。</p>
      <div class="eq">${tex(String.raw`\text{ACWR} = \frac{\text{acute load (this week)}}{\text{chronic load (4-week average)}}`)}</div>
      <p>比がおよそ ${M.ZONE.lo}〜${M.ZONE.hi} のとき、リスクが最も低いこと（「スイートスポット」）が示されています。およそ ${M.ZONE.danger} を超えると、リスクは急に高くなります。図の仮の日誌では、${M.SPIKE_WEEK + 1} 週目が ${f(M.WEEKS[M.SPIKE_WEEK])} AU に跳ね上がります。</p>
      <div class="eq">${tex(String.raw`\text{chronic} = \frac{${M.WEEKS.slice(M.SPIKE_WEEK - 3, M.SPIKE_WEEK + 1).join(' + ')}}{4} = ${f(M.SPIKE_CHRONIC)} \qquad \text{ACWR} = \frac{${M.WEEKS[M.SPIKE_WEEK]}}{${f(M.SPIKE_CHRONIC)}} = ${f(M.SPIKE_ACWR, 2)}`)}</div>
      ${tbl(['week', ...M.WEEKS.map((_, i) => i + 1)], [["負荷 (AU)", ...M.WEEKS], ['ACWR', ...M.WEEKS.map((_, i) => f(M.acwrAt(i), 2))]])}
      <p>比が ${f(M.SPIKE_ACWR, 2)} だと、選手は危険域に入ります。対策は、負荷を少しずつ上げること（経験則では、1週間に約 10% 以内がよく言われます）と、慢性負荷を高く保つことで、それが選手を守ります。ACWRは監視のための道具で、正確な予測因子ではありません。どう計算するのが最もよいかは、研究者の間でまだ議論されています。</p>`,
    cam: { target: [ST.acwr, 5.0, 0], az: -6, el: 8, dist: 50 }, lit: 'ratio', look: {}, scene: 'acwr',
    fig: "急性：慢性ワークロード比",
  },
  {
    kicker: "B.3.2 · IB SEHS", title: "応急処置：PRICEからPOLICEへ", sub: "最初の数日と、治癒の段階",
    body: `
      <p class="lede">軟部組織の傷害のあと、最初の数分と数日にすることが、損傷を抑え、修復の土台をつくります。</p>
      <p>従来の手順は<b>PRICE</b>でした：${M.PRICE.map(([k, n]) => `<b>${k}</b>${n.slice(1)}`).join(', ')}。今では大部分が<b>POLICE</b>に置きかわっています：${M.POLICE.map(([k, n]) => `<b>${k}</b> ${n.toLowerCase()}`).join(', ')}。</p>
      <ul>
        <li><b>保護</b>（Protection）：プレーをやめ、最初の1日ほどは患部を守る（松葉づえ、サポーター）。</li>
        <li><b>適切な負荷</b>（Optimal loading）が安静に代わる：早い時期のやさしい、痛みのない動きと負荷が、新しいコラーゲンを導き、こわばりや筋の衰えを防ぎます。完全な安静は治りを遅くします。</li>
        <li><b>冷却</b>（Ice）：布ごしに約 ${M.ICE.every} 時間ごとに ${M.ICE.min[0]}〜${M.ICE.min[1]} 分。痛みをやわらげます。</li>
        <li><b>圧迫</b>（Compression）と<b>挙上</b>（Elevation）は腫れを抑えます。</li>
      </ul>
      <p>軟部組織は、重なり合う3つの段階で治ります。図では対数の時間軸で示しています。</p>
      ${tbl(['phase', 'roughly', "何が起こるか"], M.PHASES.map(p => [p.name, `${p.from || '0'} 日目〜${p.to >= 365 ? "1年以上" : `day ${p.to}`} 日目`, p.is]))}
      <p>治療は段階に沿って進みます。炎症期には守り、修復期には少しずつ負荷をかけ、再構築期には筋力、速さ、競技特有のストレスを加えます。こうして瘢痕が応力の方向にそろいます。</p>`,
    cam: { target: [ST.healing - 1, 4.2, 0], az: -6, el: 8, dist: 56 }, lit: 'inflam', look: {}, scene: 'healing',
    fig: "治癒の段階",
  },
  {
    kicker: "B.3.2 · IB SEHS", title: "リハビリテーションと競技復帰", sub: "段階は、暦ではなく基準で通過する",
    body: `
      <p class="lede">リハビリテーションは、けがをした選手を完全な機能に戻し、同じ傷害が再発する可能性を下げます。段階が順に並んでいて、1つ前が完了したときにだけ次を始めます。</p>
      ${tbl(['stage', 'aim'], M.STAGES.map((s, i) => [`${i + 1}. ${s.name}`, s.is]))}
      <p>現代のリハビリテーションは<b>基準にもとづく</b>ものです。選手は、目標（全可動域、腫れなし、反対側の 10% 以内の筋力、競技特有の練習の完了）を満たして次へ進み、何週間たったかでは進みません。心理的な準備も大切です。再びけがをする恐怖は、パフォーマンスを下げ、リスクを高めます。</p>
      <p>膝の傷害のあと、競技復帰によく使われるテストが、片脚ホップテストでの<b>左右差指数（LSI）</b>です。仮の選手が、けがをした脚で ${M.HOP.injured} m、健康な脚で ${M.HOP.healthy} m ホップしました。</p>
      <div class="eq">${tex(String.raw`\text{LSI} = \frac{\text{injured}}{\text{healthy}} \times 100 = \frac{${M.HOP.injured}}{${M.HOP.healthy}} \times 100 = ${f(M.LSI, 1)}\%`)}</div>
      <p>ふつうの基準値は ${M.LSI_MIN}% 以上なので、この選手はこの基準を通過します。競技復帰の最終的な決定は、医療スタッフ、コーチ、選手が、競技のリスクとシーズンの時期を考え合わせて、分担して行います。</p>`,
    cam: { target: [ST.rehab, 4.6, 0], az: -10, el: 10, dist: 48 }, lit: 'stage0', look: {}, scene: 'rehab',
    fig: "リハビリテーションの段階",
  },
];

const risk = r => ({ text: `${r.name} (${r.kind}): ${r.why}.`, facts: () => [['type', r.kind], ["変えられる", ['previous', 'age'].includes(r.key) ? 'no' : "はい、少なくとも部分的に"]] });
const frac = x => ({ text: `${x.name}骨折：${x.is}。`, facts: () => [['type', x.name.toLowerCase()]] });
const phase = p => ({ text: `${p.name}: ${p.is}.`, facts: s => { const d = M.dayAt(M.U(s, 'healing')); return [['roughly', `${p.from} 日目〜${p.to} 日目`], ["現在の活動", `${Math.round(100 * M.activity(p, d))}%`]]; } });
const stage = (st, i) => ({ text: `段階 ${i + 1}、${st.name.toLowerCase()}：${st.is}。`, facts: () => [["通過した", i === M.STAGES.length - 1 ? `ホップ LSI ≥ ${M.LSI_MIN}%` : "基準を満たしている"]] });
export const PLATES = {
  athlete: { text: "選手：内的要因は選手自身の一部です。", facts: () => [['intrinsic', `${M.RISKS.filter(r => r.kind === 'intrinsic').length} shown`], ['extrinsic', `${M.RISKS.filter(r => r.kind === 'extrinsic').length} shown`]] },
  ...Object.fromEntries(M.RISKS.map(r => [r.key, risk(r)])),
  acute: { text: "急性損傷：1回の負荷が許容量を超える。", facts: () => [['load', `${M.SPIKE} × 許容量`]] },
  overuse: { text: "使い過ぎ：各負荷は許容量より小さいが、十分に回復しないと許容量はすり減ります。", facts: () => [["1日の負荷", `${M.REP.load} × 元の許容量`], ["1日あたりの正味の減少", f(M.REP.damage - M.REP.repair, 3)], ["負傷した日", M.N_FAIL]] },
  sprain: { text: "捻挫：靱帯の線維が伸びる、または切れる。", facts: s => [["現在のグレード", grade(s).g], ['means', grade(s).is]] },
  strain: { text: "肉離れ：筋または腱の線維が伸びる、または切れる。", facts: s => [["現在のグレード", grade(s).g]] },
  contusion: { text: "打撲：打撃で筋がつぶれ、出血が広がる。", facts: () => [["別名", "あざ、「ももかん」"]] },
  ...Object.fromEntries(M.FRACTURES.map(x => [x.key, frac(x)])),
  femur: { text: "大腿骨とその顆。前に膝蓋骨。", facts: () => [['joint', "膝、変形したちょうつがい"]] },
  tibia: { text: "ラックマンテストのように、前に引き出された脛骨。", facts: s => [['forward', `${f(M.transAt(M.U(s, 'knee')).mm, 1)} mm（例示）`]] },
  acl: { text: "ACL：大腿骨の後ろ側から脛骨の前側へ。脛骨が前にずれるのを防ぎます。", facts: s => [['now', M.transAt(M.U(s, 'knee')).torn ? 'torn' : 'intact'], ["断裂が疑われる根拠", `左右差 ≥ ${M.SIDE_DIFF} mm`]] },
  pcl: { text: "後十字靱帯：脛骨が後ろにずれるのを防ぎます。", facts: () => [['crosses', "X字を描くACL"]] },
  pull: { text: "脛骨を前に引く力。", facts: () => [['test', "ラックマンテスト"]] },
  body: { text: "首と肩：体への打撃でも頭が揺さぶられることがあります。", facts: () => [['rule', "迷ったら、休ませる"]] },
  skull: { text: "頭蓋骨が最初に速度を変える。", facts: () => [['inside', "脳脊髄液"]] },
  brain: { text: "脳は遅れて動き、頭蓋骨にぶつかる：衝撃損傷、そして対側損傷。", facts: () => [['return', `${M.RTS.length} 段階の段階的復帰、各 ${M.STEP_H} 時間以上`]] },
  ball: { text: "打撃。", facts: () => [["でありうる", "ボール、肘、地面"]] },
  cold: { text: "冷えた筋腱複合体：かたく、短い伸びで壊れる。", facts: () => [["破綻する荷重", `${f(100 * M.CURVES.cold.fail)}% 伸び`], ["吸収されたエネルギー", `${f(M.E_COLD, 2)} (illustrative)`]] },
  warm: { text: "温まった筋腱複合体：より長く伸び、壊れる前により多くのエネルギーを吸収する。", facts: () => [["破綻する荷重", `${f(100 * M.CURVES.warm.fail)}% 伸び`], ["吸収されたエネルギー", `${f(M.E_WARM, 2)} (illustrative)`]] },
  weekly: { text: "週ごとの負荷：セッションRPE × 分数の合計（仮の日誌）。", facts: s => [['week', week(s) + 1], ['load', `${M.WEEKS[week(s)]} AU`]] },
  chronic: { text: "慢性負荷：4週間の移動平均。", facts: s => [['now', `${f(M.chronicAt(week(s)))} AU`]] },
  zone: { text: "最適域と危険ライン。", facts: () => [["最適域", `${M.ZONE.lo}–${M.ZONE.hi}`], ["これを超えると危険", M.ZONE.danger]] },
  ratio: { text: "急性：慢性ワークロード比。", facts: s => [['week', week(s) + 1], ['ACWR', f(M.acwrAt(week(s)), 2)], ['zone', M.zoneOf(M.acwrAt(week(s)))]] },
  ...Object.fromEntries(M.PHASES.map(p => [p.key, phase(p)])),
  today: { text: "けがからの時間、対数目盛り。", facts: s => [['day', f(M.dayAt(M.U(s, 'healing')), 1)]] },
  police: { text: "POLICE：保護、適切な負荷、冷却、圧迫、挙上。", facts: () => [['replaced', "PRICE（休息が適切な負荷に置き換わった）"]] },
  ...Object.fromEntries(M.STAGES.map((st, i) => [`stage${i}`, stage(st, i)])),
  criteria: { text: "基準：次の段階に必要なことができるようになったら、先へ進みます。", facts: () => [['example', `ホップ LSI ≥ ${M.LSI_MIN}%`]] },
  rehabber: { text: "段階を登っていく選手。", facts: s => [['stage', `${M.stageAt(M.U(s, 'rehab')) + 1} of ${M.STAGES.length}`]] },
};
