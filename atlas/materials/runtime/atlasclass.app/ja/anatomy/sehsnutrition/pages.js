// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const mac = k => M.MACROS.find(m => m.key === k);
const share = k => Math.round(100 * M.mealKcal(k) / M.MEAL_KCAL);
const sys = k => M.SYSTEMS.find(x => x.key === k);
const range = a => `${a[0]}–${a[1]}`;

export const PAGES = [
  {
    kicker: "第5章", title: "栄養とエネルギー系", sub: "水、燃料、そして筋がATPをつくるしくみ",
    body: `
      <p class="lede">アスリートは、水と食べ物で動きます。水は運び、冷やし、衝撃をやわらげます。食べ物は燃料を供給し、3つのエネルギー系がそれをATPに変えます。筋が使えるエネルギーは、ATPだけです。</p>
      <p>水は、成人の体重の約 ${100 * M.TBW_FRAC}% を占めます。${M.BM} kg の成人では ${f(M.TBW)} L です。体脂肪の多い人（脂肪組織は水をほとんど含みません）では割合が低く、乳児では高くなります。水は、細胞膜で隔てられた2つの主な区画にあります。</p>
      ${tbl(['compartment', 'volume', 'where'], M.COMPART.slice(0, 3).map(c => [c.name, `${f(c.L, 1)} L`, c.is]))}
      <p><b>細胞内液</b>はカリウムに富み、<b>細胞外液</b>（間質液と血漿）はナトリウムと塩化物に富みます。水は浸透によって、溶けている粒子がより多い側に向かって自由に移動するので、体は<b>電解質</b>を調節することで、水の行き先を制御しています。</p>
      <p>体の中の水は、<b>輸送媒体</b>（血漿がグルコース、酸素、ホルモン、熱を運ぶ）、<b>冷却剤</b>（皮膚で汗が蒸発して熱を奪う）、<b>潤滑剤</b>（関節の滑液）、<b>反応物</b>（加水分解の反応）、そして<b>緩衝材</b>（脳と脊髄のまわり）です。</p>
      <p>この章はまず水（バランス、汗、脱水）、次に食べ物（多量栄養素、微量栄養素、燃料補給）、そして燃料をATPに変えるエネルギー系を順に見ていきます。</p>`,
    cam: { target: [ST.body, 4.6, 0], az: -8, el: 10, dist: 50 }, lit: 'icf', look: {}, scene: 'body',
    fig: "体内の水の場所",
  },
  {
    kicker: "A.2.1 · IB SEHS", title: "水分バランス", sub: "水の摂取と排出がつり合い、のどの渇きと腎臓によってそれが保たれる",
    body: `
      <p class="lede">1日の間に、体は失うのとほぼ同じだけの水を取り入れます。安静時の典型的な成人では、どちらも約 ${M.IN_TOT} mL になります。</p>
      ${tbl(["入る水", 'mL', '%', "出る水", 'mL', '%'], M.OUT.map((o, i) => { const x = M.IN[i]; return [x ? x.name : '', x ? x.mL : '', x ? M.pct(x.mL, M.IN_TOT) : '', o.name, o.mL, M.pct(o.mL, M.OUT_TOT)]; }))}
      <p><b>代謝水</b>は、好気呼吸でつくられます。電子伝達系の末端で酸素が水素を受け取るときです。<b>不感蒸泄</b>は、私たちが気づかないうちに皮膚から蒸発したり、呼気で出ていったりする水です。</p>
      <p><b>腎臓</b>が主な調節役です。血漿が濃くなる（発汗のあとや、水を飲まないとき）と、<b>視床下部</b>の浸透圧受容器がそれを検出します。<b>のどの渇き</b>が引き起こされ、脳下垂体後葉が<b>抗利尿ホルモン（ADH）</b>を放出して、腎臓の集合管がより多くの水を再吸収するようにします。尿は少なく、濃くなります。血液量が減ると、副腎皮質の<b>アルドステロン</b>が腎臓にナトリウムをより多く保たせ、水がそれに続きます。</p>
      <p><b>電解質</b>（ナトリウム、カリウム、塩化物、カルシウム、マグネシウム）は、体液に溶けているイオンです。神経の興奮と筋の収縮のための電荷を運び、水の行き先を決めます。汗はナトリウムと塩化物も運ぶので、大量の発汗では水だけでなく電解質も失われます。</p>
      <p>運動中に最も変わるのは排出の側です。安静時には1日に数百 mL の汗が、1時間に 1 L 以上にもなります。</p>`,
    cam: { target: [ST.balance, 6.2, 0], az: -6, el: 8, dist: 52 }, lit: 'output', look: {}, scene: 'balance',
    fig: "入る水、出る水",
  },
  {
    kicker: "A.2.1 · IB SEHS", title: "発汗量の測定", sub: "体重計から求める発汗速度",
    body: `
      <p class="lede">汗による損失を測る最も簡単な方法は、運動の前後に選手の体重を測ることです。短時間の体重の変化は、ほとんどすべてが水で、水 1 kg は 1 L です。</p>
      <p>仮の走者が、汗をふいて同じ軽装で体重を測り、${M.RUNW.hours} 時間走ります。</p>
      ${tbl(['', ''], [["運動前の体重", `${f(M.RUNW.pre, 1)} kg`], ["運動後の体重", `${f(M.RUNW.post, 1)} kg`], ["ランニング中に飲んだ量", `${M.RUNW.drink} L`], ["排出した尿", `${M.RUNW.urine} L`]])}
      <div class="eq">${tex(String.raw`\text{sweat loss} = \Delta\text{mass} + \text{fluid drunk} - \text{urine} = ${f(M.MASS_LOSS, 1)} + ${M.RUNW.drink} - ${M.RUNW.urine} = ${f(M.SWEAT_L, 2)}\ \text{L}`)}</div>
      <div class="eq">${tex(String.raw`\text{sweat rate} = \frac{${f(M.SWEAT_L, 2)}\ \text{L}}{${M.RUNW.hours}\ \text{h}} = ${f(M.SWEAT_RATE, 1)}\ \text{L/h} \qquad \text{mass lost} = \frac{${f(M.MASS_LOSS, 1)}}{${f(M.RUNW.pre, 1)}} = ${f(M.LOSS_PCT, 1)}\%`)}</div>
      <p>飲んだ量と尿も数えなければなりません。走者は、体重計だけから見えるより多く汗をかきました。体重の ${f(M.LOSS_PCT, 1)}% の減少は、持久力が落ち始めるふつうの水準である ${M.DEHYD_PCT}% をわずかに下回ります。</p>
      <p>汗にはナトリウムも含まれます。典型的な ${M.RUNW.naSweat} mmol/L（人によって数倍の差があります）では、${f(M.SWEAT_L, 2)} L の汗に ${f(M.NA_MMOL)} mmol、つまり約 ${f(M.NA_MG / 1000, 1)} g のナトリウムが含まれます。</p>
      <p>運動後に水分を補給するには、失った体重 1 kg あたり約 ${M.REPLACE[0]}〜${M.REPLACE[1]} L を飲むよう勧められます。飲んでいる間も尿が出続けるので、失った量より多くなります。ここでは ${f(M.REPLACE[0] * M.MASS_LOSS, 1)}〜${f(M.REPLACE[1] * M.MASS_LOSS, 1)} L で、体が水を保つのを助けるために、いくらかのナトリウムもとります。</p>
      <p>発汗量は、0.5 L/h 未満から 2 L/h 超まで幅があり、暑さ、湿度、強度、体の大きさ、暑熱順化によって増えます。だから一般的な規則より、自分自身の測定のほうが役に立ちます。</p>`,
    cam: { target: [ST.sweat, 5.0, 0], az: -10, el: 10, dist: 42 }, lit: 'sweatdrops', look: {}, scene: 'sweat',
    fig: "運動前と運動後に測定",
  },
  {
    kicker: "A.2.1 · IB SEHS", title: "脱水と低ナトリウム血症", sub: "水が少なすぎる場合と、多すぎる場合",
    body: `
      <p class="lede">血漿のナトリウムは、ふつう ${M.NA.lo} から ${M.NA.hi} mmol/L の間にあります。ナトリウムより速く水を失うと血漿は濃くなり、失う量よりずっと多く水を飲むとうすまります。どちらの場合も水が細胞膜を越えて動き、細胞の大きさが変わります。</p>
      <p><b>脱水</b>は、体の水分の不足です。体重の約 ${M.DEHYD_PCT}% を超えて失うと、持久力と集中力が低下します。その影響は次のとおりです。</p>
      <ul>
        <li>血漿量が減るので、<b>1回拍出量が減り</b>、心拍出量を保つために心拍数が上がります（<b>心血管ドリフト</b>）。</li>
        <li>皮膚の血流と発汗が減るので、<b>深部体温がより速く上がり</b>、熱中症の危険が高まります。</li>
        <li>運動がよりきつく感じられ（自覚的運動強度が上がる）、尿は濃い色で少なくなり、のどの渇き、頭痛、めまいが続きます。</li>
      </ul>
      <p>濃くなった血漿は、細胞から水を<i>引き出し</i>ます。図では、${M.NA.dehyd} mmol/L で、細胞は体積の ${Math.round(100 * M.cellVol(M.NA.dehyd))}% に縮みます。</p>
      <p><b>低ナトリウム血症</b>は、血漿のナトリウムが ${M.NA.lo} mmol/L を下回ることです。スポーツでは、長い競技の間に<b>汗で失うより多く飲む</b>ことで起こるのがほとんどで、補給所ごとに飲み、出発時より重くなってゴールする、遅めの走者によく見られます。汗で失われるナトリウムが、それに加わります。うすまった血漿は、水を細胞<i>の中へ</i>入れます。${M.NA.severe} mmol/L では、細胞は ${Math.round(100 * M.cellVol(M.NA.severe))}% にふくらみます。頭蓋骨の中はふくらむ余地がないので、徴候は頭痛、吐き気、混乱、そして重症では発作、昏睡、死です。</p>
      <p>どちらの予防も同じです。自分の発汗量を知り、失った分を補うが超えないように飲み（競技中に体重が増えるのは警告のサインです）、長い競技ではナトリウムをとることです。</p>`,
    cam: { target: [ST.cell, 4.6, 0], az: -6, el: 8, dist: 48 }, lit: 'cell', look: {}, scene: 'cell',
    fig: "濃い血漿とうすい血漿の中の細胞",
  },
  {
    kicker: "A.2.2 · IB SEHS", title: "マクロ栄養素", sub: "炭水化物、脂質、タンパク質と、それぞれのエネルギー",
    body: `
      <p class="lede">多量栄養素はグラム単位で食べるもので、体のすべてのエネルギーを供給します。</p>
      ${tbl(['macronutrient', "1グラムあたりのエネルギー", "貯蔵形態", "おもな用途"], M.MACROS.map(m => [m.name, `${m.kcal} kcal（${m.kJ} kJ）`, m.store, m.use]))}
      <ul>
        <li><b>炭水化物</b>は糖（C、H、O）からできています。単糖類（グルコース、フルクトース、ガラクトース）、二糖類（スクロース、ラクトース、マルトース）、多糖類（植物ではデンプン、動物ではグリコーゲン、そして消化できない食物繊維）があります。</li>
        <li><b>脂質</b>の大部分は中性脂肪（トリグリセリド）で、グリセロールに3つの脂肪酸がついたものです。飽和脂肪酸には C=C 二重結合がなく、不飽和脂肪酸には1つ以上あります。</li>
        <li><b>タンパク質</b>はアミノ酸の鎖です。20種類のうち9種類は必須で、食べ物からとらなければなりません。</li>
      </ul>
      <p>食事のエネルギーは、それぞれのグラム数に、1グラムあたりのエネルギーをかけたものです。炭水化物 ${M.MEAL.carb} g、脂質 ${M.MEAL.fat} g、タンパク質 ${M.MEAL.protein} g の仮のパスタの食事では、</p>
      <div class="eq">${tex(String.raw`E = ${M.MEAL.carb}\times ${mac('carb').kcal} + ${M.MEAL.fat}\times ${mac('fat').kcal} + ${M.MEAL.protein}\times ${mac('protein').kcal} = ${M.mealKcal('carb')} + ${M.mealKcal('fat')} + ${M.mealKcal('protein')} = ${M.MEAL_KCAL}\ \text{kcal}`)}</div>
      <p>これは ${M.MEAL_KCAL} × ${M.KJ_PER_KCAL} ≈ ${f(M.MEAL_KJ)} kJ です。質量では炭水化物が脂質の4倍あるのに、エネルギーの ${share('carb')}% が炭水化物、${share('fat')}% が脂質、${share('protein')}% がタンパク質です。脂質は、1グラムあたり2倍を超えるエネルギーをもつからです。</p>
      <p>水、食物繊維、ビタミン、ミネラルはエネルギーを供給しません。アルコールは1グラムあたり約 7 kcal を供給しますが、栄養素は供給しません。</p>`,
    cam: { target: [ST.macros, 3.4, 0], az: -8, el: 12, dist: 46 }, lit: 'fat', look: {}, scene: 'macros',
    fig: "1回の食事に含まれるエネルギー",
  },
  {
    kicker: "A.2.2 · IB SEHS HL", title: "微量栄養素と腸内細菌叢", sub: "わずかな量で大切なはたらきをするものと、食物繊維を食べる微生物",
    body: `
      <p class="lede">微量栄養素はミリグラムやマイクログラムの単位で必要で、エネルギーを供給しませんが、これがないとエネルギーを放出できません。</p>
      <p><b>ビタミン</b>は有機物です。脂溶性のもの（A、D、E、K）は肝臓や脂肪に蓄えられ、水溶性のもの（Bグループ、C）はあまり蓄えられないので、定期的に必要です。<b>ミネラル</b>は無機の元素で、カルシウム、ナトリウム、カリウム、マグネシウムのような多量ミネラルと、鉄、亜鉛、ヨウ素のような微量元素があります。</p>
      ${tbl(['micronutrient', 'role', "不足すると"], M.MICRO.map(m => [m.name, m.role, m.low]))}
      <p>アスリートが最も不足しやすいのは、鉄（とくに女性の持久系アスリート）、ビタミンD（屋内でのトレーニング、冬）、カルシウム（エネルギー摂取が少なすぎるとき）です。まず多様な食事が基本で、サプリメントは欠乏が診断されたときに意味があります。</p>
      <p><b>腸内細菌叢</b>は、大腸にすむ、何兆もの微生物、おもに細菌の集まりです。私たち自身の酵素では消化できない<b>食物繊維を発酵</b>させ、<b>短鎖脂肪酸</b>（酢酸、プロピオン酸、酪酸）をつくります。酪酸は結腸の内側の細胞の主な燃料です。短鎖脂肪酸は、腸の壁を密なバリアに保つのを助け、免疫や炎症にも影響します。</p>
      <p>多様な食物繊維に富む食事は、より多様な腸内細菌叢を支え、定期的な運動はより大きな多様性と関連があります。非常に長い運動や暑い中での運動は、腸から血液をそらすので、腸の内側がもれやすくなり、持久系競技での胃腸の不調の原因になりえます。アスリートでのプロバイオティクスのサプリメントの証拠は、まだ一定していません。</p>`,
    cam: { target: [ST.gut, 4.0, 0], az: -10, el: 14, dist: 46 }, lit: 'microbes', look: {}, scene: 'gut',
    fig: "食物繊維を食べる微生物",
  },
  {
    kicker: "A.2.2 · IB SEHS", title: "健康とパフォーマンスのための栄養補給", sub: "カーボローディング、タイミング、タンパク質",
    body: `
      <p class="lede">健康のためには、バランスのとれた食事は、エネルギーの大部分を炭水化物（おもに全粒穀物、果物、野菜）からとり、飽和脂肪酸、添加された糖、塩を抑え、食物繊維を十分に含みます。アスリートに必要な食べ物も同じで、量をトレーニングに合わせます。</p>
      ${tbl(["トレーニング負荷", "1日の炭水化物量"], M.CARB_DAY.map(c => [c.load, `${range(c.g)} g/kg`]))}
      <p>グリコーゲンの貯蔵量は少なく、筋に数百グラム、肝臓に約 100 g で、激しい持久運動の約 90 分にしか足りません。<b>カーボローディング</b>は、${M.LOADING.event} 分より長い競技の前にこれを増やします。トレーニングを軽くし、${range(M.LOADING.hours)} 時間にわたって、1日に体重 1 kg あたり ${range(M.LOADING.g)} g の炭水化物を食べます。図は、例示した結果で、筋グリコーゲンが通常の約 ${M.PEAK_X} 倍に増えています。</p>
      <p>${M.ATH} kg の走者では、${M.LOADING.g[0]} g/kg は ${M.ATH} × ${M.LOADING.g[0]} = ${M.LOAD_G} g を1日にとることで、炭水化物だけで ${M.LOAD_G} × 4 = ${M.LOAD_KCAL} kcal になります。グリコーゲン1グラムは約 3 g の水とともに蓄えられるので、カーボローディングをしたアスリートは体重が少し増えます。</p>
      <ul>
        <li><b>前：</b>競技の ${range(M.PRE.h)} 時間前に、${range(M.PRE.g)} g/kg の炭水化物の食事。脂質と食物繊維が少ないと、胃から早く出ていきます。</li>
        <li><b>中：</b>1〜${M.DURING.longH} 時間の競技では、1時間あたり炭水化物 ${range(M.DURING.g)} g。それを超える場合は最大 ${M.DURING.long} g/h で、混合した糖（グルコースとフルクトースは、別の腸のトランスポーターを使う）から。</li>
        <li><b>後：</b>次のセッションが近いときは、最初の ${M.RECOVER.h} 時間、1時間あたり炭水化物 ${M.RECOVER.g[0]}〜${M.RECOVER.g[1]} g/kg。グリコーゲンは運動の直後に最も速く再合成されるからです。</li>
        <li><b>タンパク質：</b>1日に ${M.PROTEIN.day[0]}〜${M.PROTEIN.day[1]} g/kg を分けてとり、トレーニングの直後と数時間ごとに約 ${M.PROTEIN.dose} g/kg（この走者では ${f(M.PROT_DOSE)} g）をとって、筋を修復し、つくります。</li>
      </ul>`,
    cam: { target: [ST.glycogen, 4.2, 0], az: -6, el: 6, dist: 46 }, lit: 'loaded', look: {}, scene: 'glycogen',
    fig: "カーボローディング",
  },
  {
    kicker: "A.2.3 · IB SEHS", title: "ATPとATP–CP系", sub: "エネルギーの通貨と、それを再合成する最も速い方法",
    body: `
      <p class="lede">筋の収縮はすべて、ATPで支払われます。末端のリン酸が切り離されると、エネルギーが放出され、ミオシン頭部がそれを使って動力ストロークを起こします。</p>
      <div class="eq">${tex(String.raw`\text{ATP} + \text{H}_2\text{O} \xrightarrow{\text{ATPase}} \text{ADP} + \text{P}_i + \text{energy}`)}</div>
      <p><b>ATP</b>（アデノシン三リン酸）は、アデニンとリボースに、3つのリン酸の鎖がついたものです。筋がもつATPは、全力運動の約 ${M.ATP_STORE_S} 秒分にすぎないので、使うのと同じ速さでADPからATPを再合成しなければなりません。3つのエネルギー系がそれを担い、速さと続く時間が異なります。</p>
      <p>最も速いのは<b>ATP–CP系</b>（クレアチンリン酸系）です。筋形質に蓄えられた<b>クレアチンリン酸（PCr）</b>が、クレアチンキナーゼの触媒で、リン酸をそのままADPに渡します。</p>
      <div class="eq">${tex(String.raw`\text{PCr} + \text{ADP} \xrightarrow{\text{creatine kinase}} \text{ATP} + \text{Cr}`)}</div>
      <ul>
        <li><b>無酸素</b>で、1段階で済むので、最も高い速度でATPを供給します。</li>
        <li>PCr の貯蔵は少なく、最大努力で約 ${M.PCR_S[0]}〜${M.PCR_S[1]} s 続きます（100 m 走、ジャンプ、投てき）。</li>
        <li>疲労をもたらす副産物を残しません。PCr は回復中に有酸素的に再合成されます。約 ${M.PCR_HALF} s で半分、約 ${M.PCR_FULL} 分でほぼすべてです。</li>
      </ul>
      <p>この回復時間のために、短い休みをはさんでくり返すスプリントは遅くなります。筋の PCr 貯蔵量を増やすクレアチンのサプリメントが、短く高強度の運動のくり返しでいちばん役立つのも、このためです。</p>`,
    cam: { target: [ST.atp + 1, 5.0, 0], az: -6, el: 8, dist: 44 }, lit: 'pcr', look: {}, scene: 'atp',
    fig: "ATPが分解され、再合成される",
  },
  {
    kicker: "A.2.3 · IB SEHS", title: "嫌気的な解糖", sub: "グルコースから乳酸へ、速いが短い",
    body: `
      <p class="lede">2つ目の系は、酸素を必要とせずにグルコースを分解します。速いのですが、グルコース1分子あたりのATPは少なく、副産物がたまります。</p>
      <p><b>解糖</b>は、筋形質で起こる、酵素に制御された10段階の連なりです。燃料は血液中のグルコースか筋に蓄えられたグリコーゲンで、鍵となる調節酵素はホスホフルクトキナーゼ（PFK）です。</p>
      <ol>${M.GLY_STEPS.map(x => `<li>${x.say}.</li>`).join('')}</ol>
      <p>正味の収量は<b>グルコース1分子あたり ${M.GLY.net} ATP</b> です（グリコーゲンから取り出したグルコース単位では ${M.GLY.fromGlycogen}。ATPを使う最初の段階を飛ばすため）。</p>
      <p>酸素の供給とミトコンドリアが解糖の速さに追いつかないとき、ピルビン酸は<b>乳酸</b>に変えられます。これでNAD⁺が再生され、解糖が動き続けられます。この系は、約 10 秒から約 2 分の高強度の運動（400 m 走、100 m 泳）で中心になります。</p>
      <p>限界は酸性です。水素イオンが乳酸とともにたまり、筋のpHを下げて、PFK のような酵素のはたらきを妨げ、収縮を邪魔します。激しい運動での疲労の原因の1つです。乳酸そのものは老廃物ではありません。肝臓に運ばれてグルコースに再合成されたり、心臓や遅筋線維の燃料として使われたりします。</p>`,
    cam: { target: [ST.glyco + 1.5, 4.6, 0], az: -6, el: 8, dist: 48 }, lit: 'lactate', look: {}, scene: 'glyco',
    fig: "グルコースから乳酸へ",
  },
  {
    kicker: "A.2.3 · IB SEHS", title: "有酸素系", sub: "ミトコンドリアでの完全な分解",
    body: `
      <p class="lede">酸素があると、燃料は二酸化炭素と水まで完全に分解され、ずっと多くのATPが放出されますが、速さは遅くなります。</p>
      ${tbl(['stage', 'where', "何が起こるか"], M.AERO_STAGES.map(x => [x.name, x.where, x.does]))}
      <ul>
        <li><b>炭水化物：</b>解糖でできたピルビン酸がミトコンドリアに入ります。グルコース1分子から、合計で約 ${M.AERO.glucose} ATP が得られます。</li>
        <li><b>脂質：</b>中性脂肪の脂肪酸は、β酸化でアセチルCoAに切られます。パルミチン酸1分子（炭素16個）から約 ${M.AERO.palmitate} ATP が得られますが、ATPあたりの酸素はグルコースより多く必要です。そのため、脂質は安静時と楽な運動での主な燃料で、強度が上がると炭水化物が代わります。</li>
        <li><b>タンパク質：</b>ふつうはエネルギーの数パーセントで、非常に長い運動の終わりにグリコーゲンが減ると、より多くなります。</li>
      </ul>
      <p>酸素は、電子伝達系の末端での最終電子受容体で、水ができます。酸素がないと、電子伝達系は止まり、クレブス回路も止まります。</p>
      <p>有酸素系は、まず酸素の供給が増える必要があるので、全速力に達するのが遅く、無酸素系ほど速くATPを供給できません。しかし、その容量は事実上無制限で（燃料がある限り続く）、副産物の二酸化炭素と水は簡単に除かれます。数分以上続く運動のエネルギーと、回復のエネルギーの、ほとんどすべてを供給します。</p>`,
    cam: { target: [ST.aerobic, 4.8, 0], az: -8, el: 12, dist: 50 }, lit: 'atpout', look: {}, scene: 'aerobic',
    fig: "はたらくミトコンドリア",
  },
  {
    kicker: "A.2.3 · IB SEHS", title: "協調してはたらくエネルギー系", sub: "どの系が中心になるかは、強度と時間で決まる",
    body: `
      <p class="lede">3つの系は、いつも同時にはたらいています。運動の強度と長さによって変わるのは、それぞれが供給する割合です。</p>
      ${tbl(['system', 'fuel', "ATP産生速度", "持続時間（全力）", 'by-products', 'example'], M.SYSTEMS.map(x => [x.name, x.fuel, x.rate, x.lasts, x.by, x.ex]))}
      <p>図は、Gastin（2001）がまとめた研究から、長さの異なる全力運動での近似的な割合を示します。${M.GASTIN[0][0]} s のスプリントでも、エネルギーの約 ${M.GASTIN[0][1]}% は有酸素で得られます。両者は約 ${Math.round(M.CROSS)} s で等しくなり、${M.GASTIN[M.GASTIN.length - 1][0]} s では約 ${M.GASTIN[M.GASTIN.length - 1][1]}% が有酸素です。</p>
      <p>測定した点の間の値を読むには、補間します。${M.WORKED_T} s の全力運動なら、${M.GASTIN[4][0]} s（${M.GASTIN[4][1]}%）と ${M.GASTIN[5][0]} s（${M.GASTIN[5][1]}%）の間で、</p>
      <div class="eq">${tex(String.raw`${M.GASTIN[4][1]} + (${M.GASTIN[5][1]} - ${M.GASTIN[4][1]}) \times \frac{${M.WORKED_T} - ${M.GASTIN[4][0]}}{${M.GASTIN[5][0]} - ${M.GASTIN[4][0]}} \approx ${Math.round(M.aerobicPct(M.WORKED_T))}\%\ \text{aerobic}`)}</div>
      <p>したがって、ATP–CP系と無酸素の解糖を合わせて、約 ${100 - Math.round(M.aerobicPct(M.WORKED_T))}% になります。</p>
      <p>断続的なスポーツは、数秒のうちに、これらを混ぜ合わせます。サッカーやバスケットボールでは、スプリントごとにATP–CP系と解糖を使い、楽な時間に有酸素系が PCr を再合成して乳酸を除くので、有酸素的な体力が高いと、選手はスプリントをくり返しやすくなります。</p>`,
    cam: { target: [ST.share, 4.4, 0], az: -6, el: 6, dist: 46 }, lit: 'anaer', look: {}, scene: 'share',
    fig: "有酸素と無酸素の割合",
  },
  {
    kicker: "A.2.3 · IB SEHS HL", title: "乳酸変曲点", sub: "血中乳酸が上がり始める点",
    body: `
      <p class="lede">乳酸は、いつもつくられ、除かれています。強度が低いときは除去が追いついて、血中乳酸は安静時の水準近くにとどまります。ある強度を超えると、生成が除去を上回り、乳酸は急に増えます。</p>
      <p>その強度が<b>乳酸変曲点（LIP）</b>で、乳酸閾値とも呼ばれます。段階的負荷テストで見つけます。段階ごとに速さを上げ、各段階の終わりに血液を1滴採ります。仮の走者では、</p>
      ${tbl(["速度 (km/h)", ...M.STAGES], [["乳酸 (mmol/L)", ...M.LAC.map(l => f(l, 1))]])}
      <p>よく使われる規則の1つは、乳酸がベースラインより ${M.LIP_RISE} mmol/L 以上高くなる最初の段階をLIPとします。ここではベースラインが ${f(M.LAC[0], 1)} mmol/L で、${f(M.LAC[0] + M.LIP_RISE, 1)} 以上になる最初の段階は <b>${M.LIP_V} km/h</b>（${f(M.LAC[M.LIP_I], 1)} mmol/L）です。もう1つの指標、<b>血中乳酸蓄積開始点（OBLA）</b>は、乳酸が一定の ${M.OBLA} mmol/L に達する強度で、この走者では約 ${f(M.OBLA_V, 1)} km/h です。</p>
      <p>上がる理由：強度が高くなると、解糖系の速筋線維がより多く動員され、アドレナリンが解糖を速め、肝臓、心臓、遅筋線維が取り込めるより速く乳酸がつくられるからです。</p>
      <p>トレーニングしていない人では、LIPはVO₂maxの約 50〜60% のことが多く、トレーニングした持久系アスリートでは 70〜80% 以上になることもあります。持久トレーニングは曲線を右にずらし（ミトコンドリアと毛細血管が増え、乳酸の除去が改善する）、乳酸とH⁺がたまる前に、より速いペースを保てるようにします。コーチはLIPを使って、レースペースとトレーニングゾーンを決めます。</p>`,
    cam: { target: [ST.lactate, 4.2, 0], az: -6, el: 6, dist: 46 }, lit: 'lip', look: {}, scene: 'lactate',
    fig: "乳酸の段階的負荷テスト",
  },
  {
    kicker: "A.2.3 · IB SEHS HL", title: "酸素不足とEPOC", sub: "酸素負債と、その返済のしかた",
    body: `
      <p class="lede">運動が始まると、仕事はすぐに、より多くのATPを必要としますが、酸素摂取量がそれに追いつくまでに1〜2分かかります。運動が終わったあとも、摂取量はしばらく安静時を上回ります。どちらの差も、酸素摂取量のグラフに現れます。</p>
      <p>仮の走者が、${M.OX.rest} L/min で安静にし、${M.OX.t0} 分から ${M.OX.t1} 分まで、${M.OX.steady} L/min を必要とするペースで一定に走ります。</p>
      <ul>
        <li><b>酸素不足</b>（青）は、必要な酸素と、開始時に取り込まれた酸素の差で、ここでは約 ${f(M.DEFICIT, 1)} L です。無酸素系（貯蔵されたATP、PCr、解糖）と、ミオグロビンに蓄えられた酸素でまかなわれます。</li>
        <li><b>運動後過剰酸素消費（EPOC）</b>（赤）は、回復中に安静時の水準を超えて取り込まれる酸素で、ここでは示した ${M.OX.end - M.OX.t1} 分間で約 ${f(M.EPOC, 1)} L です。回復にはそれ自体の追加のコストがあるので、EPOCは不足より大きくなります。</li>
      </ul>
      ${tbl(['component', "ここでの酸素", "それが賄うもの"], [["速い（非乳酸性）", `最初の 2〜3 分間で ${f(M.EPOC_FAST, 1)} L`, "ATPとPCrの再合成、ミオグロビンの酸素の再充填"], ["遅い（乳酸性）", `${f(M.EPOC_SLOW, 1)} L、数分から数時間`, "乳酸の変換と除去。体温、心拍数、呼吸の上昇。アドレナリンなどのホルモン。グリコーゲンの再合成"]])}
      <p>運動が激しく長いほど、EPOCは大きく長くなります。トレーニングしたアスリートは、酸素の供給がより速く上がるので、定常状態により早く達し、酸素不足も小さく、回復も速くなります。</p>`,
    cam: { target: [ST.epoc, 4.2, 0], az: -6, el: 6, dist: 46 }, lit: 'epoc', look: {}, scene: 'epoc',
    fig: "酸素不足とEPOC",
  },
];

const comp = k => { const c = M.COMPART.find(x => x.key === k); return { text: `${c.name}: ${c.is}.`, facts: () => [['amount', `${f(c.L, 1)} ${k === 'solids' ? 'kg' : 'L'}`], ["体質量に占める割合", `${Math.round(100 * c.L / M.BM)}%`]] }; };
const macro = k => { const m = mac(k); return { text: `${m.name}：${m.use}。${m.store}として蓄えられる。`, facts: () => [['energy', `${m.kcal} kcal/g（${m.kJ} kJ/g）`], ["食事中の量", `${M.MEAL[k]} g → ${M.mealKcal(k)} kcal`]] }; };
export const PLATES = {
  person: { text: `${M.BM} kg の成人：体重の約 ${100 * M.TBW_FRAC}% が水で、飲食で取り入れ、尿、汗、呼気で失われる。`, facts: () => [["体内の水", `${f(M.TBW)} L`]] },
  icf: comp('icf'), isf: comp('isf'), plasma: comp('plasma'), solids: comp('solids'),
  beam: { text: "安静時の1日で、取り入れる水と出ていく水はつり合い、腎臓が尿を調節してそれを保つ。", facts: () => [["各辺", `${M.IN_TOT} mL`]] },
  intake: { text: "入る水：飲み物、食べ物に含まれる水、そして好気呼吸でつくられる代謝水。", facts: () => M.IN.map(x => [x.name, `${x.mL} mL`]) },
  output: { text: "出る水：尿、皮膚と肺からの不感蒸泄、汗、便。運動中は汗が最も増える。", facts: () => M.OUT.map(x => [x.name, `${x.mL} mL`]) },
  scale: { text: "運動の前後に体重を測る：変化はほとんどすべて水で、1 L につき 1 kg。", facts: () => [['before', `${f(M.RUNW.pre, 1)} kg`], ['after', `${f(M.RUNW.post, 1)} kg`]] },
  athlete: { text: `仮の走者、${M.RUNW.hours} 時間の走り。`, facts: () => [["失われた質量", `${f(M.MASS_LOSS, 1)} kg（${f(M.LOSS_PCT, 1)}%）`], ['urine', `${M.RUNW.urine} L`]] },
  sweatdrops: { text: "汗：減った体重に、飲んだ水分を足し、尿を引いたもの。", facts: () => [["発汗による損失", `${f(M.SWEAT_L, 2)} L`], ["発汗速度", `${f(M.SWEAT_RATE, 1)} L/h`], ["失われたナトリウム", `${f(M.NA_MMOL)} mmol`]] },
  bottle: { text: "走っている間に飲んだ分は足し戻さなければならない：汗の一部を補ったからです。", facts: () => [['drunk', `${M.RUNW.drink} L`]] },
  bath: { text: "細胞外液。そのナトリウム濃度が、水が細胞膜をどちらへ越えるかを決める。", facts: s => [["現在の血漿 Na⁺", `${Math.round(M.naAt(M.U(s, 'cell')))} mmol/L`], ['normal', `${M.NA.lo}〜${M.NA.hi} mmol/L`]] },
  cell: { text: "細胞は浸透圧計のようにふるまう：体積は外側の濃度と逆に変化する。実際の変化の4倍で描いてある。", facts: s => [["今の容積", `${Math.round(100 * M.cellVol(M.naAt(M.U(s, 'cell'))))}%`]] },
  sodium: { text: "ナトリウムは細胞の外の主なイオンなので、水が従う濃度を決める。", facts: () => [["脱水（図）", `${M.NA.dehyd} mmol/L`], ["低ナトリウム血症になる値", `${M.NA.lo} mmol/L`]] },
  waterflow: { text: "水は浸透によって濃い側に動く：脱水では細胞の外へ、低ナトリウム血症では細胞の中へ。", facts: s => { const n = M.naAt(M.U(s, 'cell')); return [['now', n > M.NA.normal + 0.5 ? "細胞の外へ" : n < M.NA.normal - 0.5 ? "細胞の中へ" : 'balanced']]; } },
  carb: macro('carb'), fat: macro('fat'), protein: macro('protein'),
  wall: { text: "大腸の内壁。短鎖脂肪酸がその細胞の燃料となり、密なバリアに保つ。", facts: () => [["結腸の細胞のおもな燃料", 'butyrate']] },
  microbes: { text: "腸内細菌叢：何兆もの微生物、おもに細菌で、大部分は結腸にいる。多様で食物繊維に富む食事が多様性を支える。", facts: () => [["それらが生成する", "短鎖脂肪酸、いくつかのビタミン（K、一部のB）"]] },
  fiber: { text: "食物繊維：消化されずに結腸に届く植物の炭水化物で、そこで微生物が発酵させる。", facts: () => [["使われるもの", "全粒穀物、豆、果物、野菜"]] },
  scfa: { text: "短鎖脂肪酸：酢酸、プロピオン酸、酪酸。食物繊維の発酵でつくられる。", facts: () => [['effects', "結腸の細胞の燃料、腸のバリア、免疫"]] },
  window: { text: `カーボローディング：${M.LOADING.event} 分を超える競技の前に、トレーニングを軽くして、1日 ${range(M.LOADING.g)} g/kg を ${range(M.LOADING.hours)} 時間。`, facts: () => [[`${M.ATH} kg のアスリート`, `1日 ${M.LOAD_G} g 以上`]] },
  normal: { text: "ふつうのトレーニング食での筋グリコーゲン。トレーニングの日ごとに少し下がる（例示）。", facts: () => [['level', "通常の 1 倍"]] },
  loaded: { text: "カーボローディングをしたときの筋グリコーゲン（例示）。", facts: s => { const d = M.DAYS * smooth01(M.U(s, 'glycogen')); return [['day', f(d, 1)], ['diet', M.carbAt(d)], ['glycogen', `通常の ${f(M.glyAt(d), 2)} 倍`]]; } },
  atp: { text: "ATP：アデニン、リボース、3つのリン酸。末端のリン酸との結合が切れて、エネルギーが放出される。", facts: () => [["貯蔵ATPが持続する時間", `全力で約 ${M.ATP_STORE_S} s`]] },
  pcr: { text: "クレアチンリン酸は、リン酸を1段階でADPに渡す：ATPを再合成する最も速い方法。", facts: () => [['lasts', `全力で約 ${M.PCR_S[0]}〜${M.PCR_S[1]} s`], ['restored', `${M.PCR_HALF} s で半分、${M.PCR_FULL} 分でほぼすべて`]] },
  energy: { text: "ATPが分解されて放出されるエネルギーが、ミオシンの動力ストローク、カルシウムポンプ、ナトリウム–カリウムポンプを動かす。", facts: s => [['now', M.ATP_STEPS[M.atpStep(M.U(s, 'atp'))].say]] },
  glucose: { text: "解糖：炭素6個のグルコース1分子が、炭素3個のピルビン酸2分子に分かれ、酸素が足りないと、さらに乳酸2分子になる。", facts: s => [['now', M.GLY_STEPS[M.glyStep(M.U(s, 'glyco'))].say]] },
  gatp: { text: `解糖は ${M.GLY.used} ATP を使い、${M.GLY.made} ATP をつくる。`, facts: () => [["グルコース1分子あたりの正味", `${M.GLY.net} ATP`], ["グリコーゲン1単位あたりの正味", `${M.GLY.fromGlycogen} ATP`]] },
  lactate: { text: "乳酸の生成はNAD⁺を再生し、解糖が続けられるようにする。たまったH⁺は筋のpHを下げる。", facts: () => [['dominant', "激しい運動の約 10 秒から 2 分"]] },
  mito: { text: "ミトコンドリア：マトリックスでの連結反応、クレブス回路、β酸化。クリステでの電子伝達系。", facts: () => [['needs', 'oxygen']] },
  fuel: { text: "有酸素系の燃料：解糖でできたピルビン酸と、中性脂肪からの脂肪酸。", facts: () => [["グルコースあたりの ATP", M.AERO.glucose], ["パルミチン酸あたりのATP", `about ${M.AERO.palmitate}`]] },
  oxygen: { text: "酸素が電子伝達系の末端で電子を受け取り、水ができる。二酸化炭素は連結反応とクレブス回路から出る。", facts: () => [['by-products', "CO₂ と水"]] },
  atpout: { text: "有酸素系は、グルコース1分子あたり、解糖だけよりはるかに多くのATPをつくるが、速度は低い。", facts: () => [["グルコースあたり", `${M.AERO.glucose} 対 ${M.GLY.net} ATP`]] },
  aerob: { text: "全力運動のエネルギーに占める有酸素の割合を、運動の長さごとに示す（近似値、Gastin 2001）。", facts: s => { const t = shareT(s); return [['effort', `${Math.round(t)} s`], ['aerobic', `${Math.round(M.aerobicPct(t))}%`]]; } },
  anaer: { text: "無酸素の割合：ATP–CP系と無酸素の解糖を合わせたもの。", facts: s => { const t = shareT(s); return [['effort', `${Math.round(t)} s`], ['anaerobic', `${100 - Math.round(M.aerobicPct(t))}%`]]; } },
  cursor: { text: "スプリントから4分間の運動までを、ドラッグして見る。", facts: () => [["半々になる点", `約 ${Math.round(M.CROSS)} 秒`]] },
  stages: { text: "段階的負荷テストの各段階の終わりの血中乳酸（仮の走者）。", facts: () => M.STAGES.map((v, i) => [`${v} km/h`, `${f(M.LAC[i], 1)} mmol/L`]).slice(0, 9) },
  lip: { text: "乳酸変曲点：血中乳酸が急に上がり始める強度。", facts: () => [['here', `${M.LIP_V} km/h`], ["使用した規則", `ベースラインより ${M.LIP_RISE} mmol/L 高い`]] },
  obla: { text: `血中乳酸蓄積開始点：乳酸が ${M.OBLA} mmol/L に達する強度。`, facts: () => [['here', `約 ${f(M.OBLA_V, 1)} km/h`]] },
  need: { text: "仕事が必要とする酸素：走り始めに段階的に上がり、止まると下がる。", facts: () => [['running', `${M.OX.steady} L/min`], ['rest', `${M.OX.rest} L/min`]] },
  vo2: { text: "酸素摂取量：開始時は遅れて上がり、そのあとゆっくり下がる。", facts: s => { const t = epocT(s); return [['time', `${f(t, 1)} min`], ['uptake', `${f(M.vo2At(t), 2)} L/min`]]; } },
  deficit: { text: "酸素不足：ATP–CP、解糖、ミオグロビンの酸素でまかなわれる。", facts: () => [['size', `${f(M.DEFICIT, 2)} L`]] },
  epoc: { text: "EPOC：回復中に安静時を上回る酸素。最初に速い成分、あとに遅い成分。", facts: () => [["表示した合計", `${f(M.EPOC, 2)} L`], ['fast', `${f(M.EPOC_FAST, 2)} L`], ['slow', `${f(M.EPOC_SLOW, 2)} L`]] },
};
function smooth01(u) { return 0.999 * M.smooth(0.03, 0.85, u); }
function shareT(s) { return 10 + (M.SPAN - 10) * Math.sin(Math.PI * M.U(s, 'share')) ** 2; }
function epocT(s) { return M.OX.end * 0.999 * M.smooth(0.02, 0.86, M.U(s, 'epoc')); }
