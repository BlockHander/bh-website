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
    kicker: "第 5 章", title: "营养与能量系统", sub: "水、燃料，以及肌肉如何制造 ATP",
    body: `
      <p class="lede">运动员靠水和食物运转。水负责运输、降温和缓冲；食物提供燃料，由三个能量系统转化为 ATP，这是肌肉唯一能利用的能量。</p>
      <p>水约占成年人体重的 ${100 * M.TBW_FRAC}%：${M.BM} kg 的成年人体内有 ${f(M.TBW)} L。体脂（脂肪组织）较多的人，这个比例较低，因为脂肪组织含水很少；婴儿则较高。水分布在两个主要隔室，由细胞膜隔开：</p>
      ${tbl(['compartment', 'volume', 'where'], M.COMPART.slice(0, 3).map(c => [c.name, `${f(c.L, 1)} L`, c.is]))}
      <p><b>细胞内液</b>富含钾；<b>细胞外液</b>（组织液和血浆）富含钠和氯。水通过渗透在两者之间自由移动，流向溶解的粒子较多的一侧，所以身体通过控制<b>电解质</b>来控制水的去向。</p>
      <p>体内的水是<b>运输介质</b>（血浆运输葡萄糖、氧气、激素和热量）、<b>冷却剂</b>（汗液从皮肤蒸发带走热量）、<b>润滑剂</b>（关节中的滑液）、<b>反应物</b>（水解反应）和<b>缓冲垫</b>（围绕在大脑和脊髓周围）。</p>
      <p>本章先讲水（平衡、出汗、脱水），再讲食物（宏量营养素、微量营养素、补给），然后讲把燃料转化为 ATP 的能量系统。</p>`,
    cam: { target: [ST.body, 4.6, 0], az: -8, el: 10, dist: 50 }, lit: 'icf', look: {}, scene: 'body',
    fig: "身体里的水在哪里",
  },
  {
    kicker: "A.2.1 · IB SEHS", title: "水平衡", sub: "摄入的水等于排出的水，靠口渴和肾脏来维持",
    body: `
      <p class="lede">一天之内，身体摄入的水与流失的水大致相当。静息时，对一般成年人来说，双方都约为 ${M.IN_TOT} mL。</p>
      ${tbl(["水的摄入", 'mL', '%', "水的排出", 'mL', '%'], M.OUT.map((o, i) => { const x = M.IN[i]; return [x ? x.name : '', x ? x.mL : '', x ? M.pct(x.mL, M.IN_TOT) : '', o.name, o.mL, M.pct(o.mL, M.OUT_TOT)]; }))}
      <p><b>代谢水</b>由有氧呼吸产生，即氧在电子传递链的末端接受氢。<b>不显性失水</b>是我们没有察觉的、从皮肤蒸发和随呼吸排出的水分。</p>
      <p><b>肾脏</b>是主要的调节者。血浆变浓时（出汗之后，或没有喝水），<b>下丘脑</b>中的渗透压感受器会察觉。它们触发<b>口渴</b>，垂体后叶释放<b>抗利尿激素（ADH）</b>，使肾的集合管重吸收更多的水：尿量减少，浓度升高。血容量下降时，肾上腺皮质分泌的<b>醛固酮</b>使肾脏留住更多的钠，水也随之留下。</p>
      <p><b>电解质</b>（钠、钾、氯、钙、镁）是溶解在体液中的离子。它们携带着神经冲动和肌肉收缩所需的电荷，并决定水的去向。汗液会带走钠和氯，所以大量出汗时，丢失的不仅是水，还有电解质。</p>
      <p>运动时，变化最大的是排出一侧：汗液静息时每天只有几百 mL，可以达到每小时超过一升。</p>`,
    cam: { target: [ST.balance, 6.2, 0], az: -6, el: 8, dist: 52 }, lit: 'output', look: {}, scene: 'balance',
    fig: "水的摄入与排出",
  },
  {
    kicker: "A.2.1 · IB SEHS", title: "测量汗液流失", sub: "用浴室体重秤得出出汗率",
    body: `
      <p class="lede">测量出汗量最简单的办法，是在运动前后给运动员称体重。短时间内体重的变化几乎都是水，而 1 kg 水就是 1 L。</p>
      <p>一位假设的跑步者，擦干身体，穿着同样轻便的衣服称重，跑了 ${M.RUNW.hours} h：</p>
      ${tbl(['', ''], [["之前的体重", `${f(M.RUNW.pre, 1)} kg`], ["之后的体重", `${f(M.RUNW.post, 1)} kg`], ["跑步期间喝的水", `${M.RUNW.drink} L`], ["排出的尿液", `${M.RUNW.urine} L`]])}
      <div class="eq">${tex(String.raw`\text{sweat loss} = \Delta\text{mass} + \text{fluid drunk} - \text{urine} = ${f(M.MASS_LOSS, 1)} + ${M.RUNW.drink} - ${M.RUNW.urine} = ${f(M.SWEAT_L, 2)}\ \text{L}`)}</div>
      <div class="eq">${tex(String.raw`\text{sweat rate} = \frac{${f(M.SWEAT_L, 2)}\ \text{L}}{${M.RUNW.hours}\ \text{h}} = ${f(M.SWEAT_RATE, 1)}\ \text{L/h} \qquad \text{mass lost} = \frac{${f(M.MASS_LOSS, 1)}}{${f(M.RUNW.pre, 1)}} = ${f(M.LOSS_PCT, 1)}\%`)}</div>
      <p>饮水量和尿量都必须计算在内：跑步者出的汗比单看体重秤显示的更多。体重损失 ${f(M.LOSS_PCT, 1)}%，略低于耐力表现通常开始下降的 ${M.DEHYD_PCT}%。</p>
      <p>汗液还会带走钠。按常见的 ${M.RUNW.naSweat} mmol/L（不同人之间可相差好几倍）计算，${f(M.SWEAT_L, 2)} L 汗液含 ${f(M.NA_MMOL)} mmol，约合 ${f(M.NA_MG / 1000, 1)} g 钠。</p>
      <p>运动后补水，建议运动员每丢失 1 kg 就喝约 ${M.REPLACE[0]}–${M.REPLACE[1]} L，要比丢失的多，因为喝水时尿液还在不断排出：这里是 ${f(M.REPLACE[0] * M.MASS_LOSS, 1)}–${f(M.REPLACE[1] * M.MASS_LOSS, 1)} L，并配合一些钠，帮助身体留住水分。</p>
      <p>出汗率从不到 0.5 L/h 到超过 2 L/h 不等，随炎热、湿度、强度、体型和热适应程度而升高，所以个人的实测比一般的规则更可靠。</p>`,
    cam: { target: [ST.sweat, 5.0, 0], az: -10, el: 10, dist: 42 }, lit: 'sweatdrops', look: {}, scene: 'sweat',
    fig: "运动前后称重",
  },
  {
    kicker: "A.2.1 · IB SEHS", title: "脱水与低钠血症", sub: "水太少，也可能水太多",
    body: `
      <p class="lede">血浆钠通常在 ${M.NA.lo} 到 ${M.NA.hi} mmol/L 之间。水分丢失得比钠快，血浆就会浓缩；喝的水远多于丢失的水，血浆就会被稀释。无论哪种情况，水都会穿过细胞膜，细胞的大小也随之改变。</p>
      <p><b>脱水</b>是体内水分的不足。体重损失超过约 ${M.DEHYD_PCT}%，就会损害耐力表现和注意力。它的影响：</p>
      <ul>
        <li>血浆量下降，所以<b>每搏输出量下降</b>，心率上升以维持心输出量（<b>心血管漂移</b>）；</li>
        <li>皮肤血流量和出汗减少，所以<b>核心体温上升</b>得更快，中暑的风险增大；</li>
        <li>运动感觉更费力（主观用力程度评分更高）；尿液颜色深而量少；随之出现口渴、头痛和头晕。</li>
      </ul>
      <p>浓缩的血浆把水从细胞<i>里</i>吸出来：图中，在 ${M.NA.dehyd} mmol/L 时，细胞皱缩到原来体积的 ${Math.round(100 * M.cellVol(M.NA.dehyd))}%。</p>
      <p><b>低钠血症</b>是血浆钠低于 ${M.NA.lo} mmol/L。在运动中，它多半来自长时间比赛中<b>喝得比出汗多</b>，常见于每个补给站都喝水、到终点时比出发时更重的较慢跑者；汗液中丢失的钠也是原因之一。被稀释的血浆使水进入细胞<i>里</i>：在 ${M.NA.severe} mmol/L 时，细胞膨胀到 ${Math.round(100 * M.cellVol(M.NA.severe))}%。颅骨内没有膨胀的空间，所以症状是头痛、恶心、意识模糊，严重时出现惊厥、昏迷甚至死亡。</p>
      <p>防范这两种情况的方法是一样的：了解自己的出汗率，饮水以补充丢失为限，不要超过（比赛中体重增加是一个警告信号），并在长时间比赛中补充钠。</p>`,
    cam: { target: [ST.cell, 4.6, 0], az: -6, el: 8, dist: 48 }, lit: 'cell', look: {}, scene: 'cell',
    fig: "血浆浓缩和稀释时的细胞",
  },
  {
    kicker: "A.2.2 · IB SEHS", title: "宏量营养素", sub: "碳水化合物、脂肪和蛋白质，以及各自含有的能量",
    body: `
      <p class="lede">宏量营养素以克为单位摄入，它们提供了身体的全部能量。</p>
      ${tbl(['macronutrient', "每克的能量", "储存形式", "主要用途"], M.MACROS.map(m => [m.name, `${m.kcal} kcal（${m.kJ} kJ）`, m.store, m.use]))}
      <ul>
        <li><b>碳水化合物</b>由糖构成（C、H 和 O）：单糖（葡萄糖、果糖、半乳糖）、双糖（蔗糖、乳糖、麦芽糖）和多糖（植物中的淀粉、动物中的糖原，以及我们无法消化的膳食纤维）。</li>
        <li><b>脂肪</b>主要是甘油三酯：甘油连着三个脂肪酸。饱和脂肪酸没有 C=C 双键；不饱和脂肪酸有一个或多个。</li>
        <li><b>蛋白质</b>是氨基酸链；在 20 种氨基酸中，有 9 种是必需的，也就是说必须从食物中获得。</li>
      </ul>
      <p>一餐的能量就是每种营养素的克数乘以每克的能量。一份假设的意大利面餐，含 ${M.MEAL.carb} g 碳水化合物、${M.MEAL.fat} g 脂肪和 ${M.MEAL.protein} g 蛋白质：</p>
      <div class="eq">${tex(String.raw`E = ${M.MEAL.carb}\times ${mac('carb').kcal} + ${M.MEAL.fat}\times ${mac('fat').kcal} + ${M.MEAL.protein}\times ${mac('protein').kcal} = ${M.mealKcal('carb')} + ${M.mealKcal('fat')} + ${M.mealKcal('protein')} = ${M.MEAL_KCAL}\ \text{kcal}`)}</div>
      <p>这就是 ${M.MEAL_KCAL} × ${M.KJ_PER_KCAL} ≈ ${f(M.MEAL_KJ)} kJ。碳水化合物提供 ${share('carb')}% 的能量，脂肪 ${share('fat')}%，蛋白质 ${share('protein')}%，尽管按质量算，碳水化合物是脂肪的四倍：每克脂肪含有的能量是它的两倍多。</p>
      <p>水、膳食纤维、维生素和矿物质不提供能量。酒精每克约提供 7 kcal，但没有营养素。</p>`,
    cam: { target: [ST.macros, 3.4, 0], az: -8, el: 12, dist: 46 }, lit: 'fat', look: {}, scene: 'macros',
    fig: "一顿饭中的能量",
  },
  {
    kicker: "A.2.2 · IB SEHS HL", title: "微量营养素与肠道微生物组", sub: "虽少但重要的物质，以及以膳食纤维为食的微生物",
    body: `
      <p class="lede">微量营养素的需要量以毫克或微克计，不提供能量，但没有它们，能量就无法释放。</p>
      <p><b>维生素</b>是有机物。脂溶性维生素（A、D、E、K）储存在肝脏和脂肪中；水溶性维生素（B 族和 C）储存得不多，所以需要经常补充。<b>矿物质</b>是无机元素：有钙、钠、钾、镁等常量元素，以及铁、锌、碘等微量元素。</p>
      ${tbl(['micronutrient', 'role', "如果缺乏"], M.MICRO.map(m => [m.name, m.role, m.low]))}
      <p>运动员最常缺乏的是铁（尤其是女性耐力运动员）、维生素 D（室内训练、冬季）和钙（能量摄入太低时）。首先要靠多样化的饮食；确诊缺乏后，补充剂才有意义。</p>
      <p><b>肠道微生物组</b>是生活在大肠里的数万亿微生物组成的群落，大多数是细菌。它们<b>发酵膳食纤维</b>，即我们自己的酶无法消化的纤维，生成<b>短链脂肪酸</b>（乙酸、丙酸和丁酸）。丁酸是结肠内壁细胞的主要燃料；短链脂肪酸有助于使肠壁保持严密的屏障，并影响免疫和炎症。</p>
      <p>富含多种膳食纤维的饮食支持更多样化的微生物组，而规律运动与更高的多样性相关。时间很长或很热的运动会把血液从肠道调走，可能使肠黏膜更容易渗漏，并在耐力项目中引起胃部不适。益生菌补充剂对运动员的效果，证据仍然不一致。</p>`,
    cam: { target: [ST.gut, 4.0, 0], az: -10, el: 14, dist: 46 }, lit: 'microbes', look: {}, scene: 'gut',
    fig: "以纤维为食的微生物",
  },
  {
    kicker: "A.2.2 · IB SEHS", title: "为健康和运动表现提供燃料", sub: "糖原负荷、时机与蛋白质",
    body: `
      <p class="lede">就健康而言，均衡的饮食从碳水化合物获得大部分能量（主要是全谷物、水果和蔬菜），限制饱和脂肪、添加糖和盐，并包含大量膳食纤维。运动员需要同样的食物，只是分量要与训练相匹配。</p>
      ${tbl(["训练负荷", "每天的碳水化合物"], M.CARB_DAY.map(c => [c.load, `${range(c.g)} g/kg`]))}
      <p>糖原储备很少：肌肉中几百克，肝脏中约 100 g，大约够 90 分钟的高强度耐力运动。<b>糖原负荷</b>是在超过 ${M.LOADING.event} 分钟的比赛之前提高糖原储备：减轻训练量，并在 ${range(M.LOADING.hours)} 小时内每天每 kg 体重摄入 ${range(M.LOADING.g)} g 碳水化合物。图中显示的是示意的结果，肌糖原上升到正常水平的约 ${M.PEAK_X} 倍。</p>
      <p>对于一位 ${M.ATH} kg 的跑步者，${M.LOADING.g[0]} g/kg 就是 ${M.ATH} × ${M.LOADING.g[0]} = ${M.LOAD_G} g 每天，仅碳水化合物就提供 ${M.LOAD_G} × 4 = ${M.LOAD_KCAL} kcal。每克糖原要与约 3 g 水一起储存，所以做了糖原负荷的运动员体重会略有增加。</p>
      <ul>
        <li><b>赛前：</b>比赛前 ${range(M.PRE.h)} h 吃一顿 ${range(M.PRE.g)} g/kg 的碳水化合物餐，低脂肪、低纤维，使它能很快从胃里排空。</li>
        <li><b>赛中：</b>在 1 到 ${M.DURING.longH} h 的比赛中，每小时摄入 ${range(M.DURING.g)} g 碳水化合物；超过这个时间，可达每小时 ${M.DURING.long} g，来自混合的糖（葡萄糖和果糖通过肠道中不同的转运蛋白）。</li>
        <li><b>赛后：</b>如果很快还有下一次训练，最初 ${M.RECOVER.h} h 内每小时摄入 ${M.RECOVER.g[0]}–${M.RECOVER.g[1]} g/kg 碳水化合物，因为糖原在运动刚结束时重建得最快。</li>
        <li><b>蛋白质：</b>每天 ${M.PROTEIN.day[0]}–${M.PROTEIN.day[1]} g/kg，分次摄入，训练后不久以及之后每隔几小时摄入约 ${M.PROTEIN.dose} g/kg（这位跑步者为 ${f(M.PROT_DOSE)} g），以修复和增长肌肉。</li>
      </ul>`,
    cam: { target: [ST.glycogen, 4.2, 0], az: -6, el: 6, dist: 46 }, lit: 'loaded', look: {}, scene: 'glycogen',
    fig: "碳水化合物负荷",
  },
  {
    kicker: "A.2.3 · IB SEHS", title: "ATP 与 ATP–CP 系统", sub: "能量货币，以及最快的重建方式",
    body: `
      <p class="lede">每一次肌肉收缩都靠 ATP 来支付。脱去它末端的磷酸基团所释放的能量，被肌球蛋白头部用于动力冲程。</p>
      <div class="eq">${tex(String.raw`\text{ATP} + \text{H}_2\text{O} \xrightarrow{\text{ATPase}} \text{ADP} + \text{P}_i + \text{energy}`)}</div>
      <p><b>ATP</b>（三磷酸腺苷）是腺嘌呤和核糖连着一条由三个磷酸基团组成的链。肌肉中储存的 ATP，只够全力运动约 ${M.ATP_STORE_S} 秒，所以 ATP 必须以与消耗一样快的速度由 ADP 重建。三个能量系统承担这项工作；它们的速度不同，持续时间也不同。</p>
      <p>最快的是 <b>ATP–CP 系统</b>（磷酸肌酸系统）。储存在肌浆中的<b>磷酸肌酸（PCr）</b>在肌酸激酶的催化下，把磷酸基团直接交给 ADP：</p>
      <div class="eq">${tex(String.raw`\text{PCr} + \text{ADP} \xrightarrow{\text{creatine kinase}} \text{ATP} + \text{Cr}`)}</div>
      <ul>
        <li>它是<b>无氧</b>的，只需一步，所以供应 ATP 的速率最高。</li>
        <li>PCr 的储备很少：只够维持约 ${M.PCR_S[0]}–${M.PCR_S[1]} s 的最大努力（100 m 冲刺、一次跳跃、一次投掷）。</li>
        <li>它不留下导致疲劳的副产物。PCr 在恢复期通过有氧过程重建：约 ${M.PCR_HALF} s 重建一半，约 ${M.PCR_FULL} 分钟内几乎全部重建。</li>
      </ul>
      <p>这个恢复时间说明了为什么间歇很短的反复冲刺会越来越慢，也说明了为什么提高肌肉 PCr 储备的肌酸补充剂，对反复的短时高强度运动帮助最大。</p>`,
    cam: { target: [ST.atp + 1, 5.0, 0], az: -6, el: 8, dist: 44 }, lit: 'pcr', look: {}, scene: 'atp',
    fig: "ATP 被分解又被重建",
  },
  {
    kicker: "A.2.3 · IB SEHS", title: "无氧糖酵解", sub: "葡萄糖变成乳酸，速度快但持续短",
    body: `
      <p class="lede">第二个系统不需要氧气就能分解葡萄糖。它速度快，但每个葡萄糖产生的 ATP 很少，而且副产物会积累。</p>
      <p><b>糖酵解</b>是在肌浆中由酶控制的十个步骤组成的链。它的燃料是血液中的葡萄糖或储存在肌肉中的糖原，关键的调节酶是磷酸果糖激酶（PFK）。</p>
      <ol>${M.GLY_STEPS.map(x => `<li>${x.say}.</li>`).join('')}</ol>
      <p>净产量是<b>每个葡萄糖 ${M.GLY.net} 个 ATP</b>（从糖原取出的每个葡萄糖单位为 ${M.GLY.fromGlycogen} 个，因为跳过了第一个消耗 ATP 的步骤）。</p>
      <p>当氧气的输送和线粒体跟不上糖酵解的速率时，丙酮酸会转化为<b>乳酸</b>。这样就释放出 NAD⁺，糖酵解得以继续进行。在大约 10 秒到大约 2 分钟的高强度运动（400 m 跑、100 m 游泳）中，这个系统占主导。</p>
      <p>它的限制是酸度。氢离子随乳酸一起积累，使肌肉中的 pH 降低，这会抑制 PFK 等酶，并干扰收缩：这是高强度运动中疲劳的一个原因。乳酸本身并不是废物：它被运到肝脏重新合成葡萄糖，或被心脏和慢肌纤维用作燃料。</p>`,
    cam: { target: [ST.glyco + 1.5, 4.6, 0], az: -6, el: 8, dist: 48 }, lit: 'lactate', look: {}, scene: 'glyco',
    fig: "葡萄糖变成乳酸",
  },
  {
    kicker: "A.2.3 · IB SEHS", title: "有氧系统", sub: "在线粒体中彻底分解",
    body: `
      <p class="lede">有氧气时，燃料被一直分解到二氧化碳和水，释放出多得多的 ATP，但速度较慢。</p>
      ${tbl(['stage', 'where', "发生了什么"], M.AERO_STAGES.map(x => [x.name, x.where, x.does]))}
      <ul>
        <li><b>碳水化合物：</b>糖酵解产生的丙酮酸进入线粒体。一个葡萄糖总共产生约 ${M.AERO.glucose} 个 ATP。</li>
        <li><b>脂肪：</b>甘油三酯产生的脂肪酸经 β 氧化被切成乙酰辅酶 A。一个棕榈酸（16 个碳）产生约 ${M.AERO.palmitate} 个 ATP，但每个 ATP 需要的氧气比葡萄糖更多。所以脂肪是静息时和轻松运动中的主要燃料，随着强度上升，碳水化合物接替它。</li>
        <li><b>蛋白质：</b>通常只占百分之几的能量，在糖原不足的超长时间运动后期会多一些。</li>
      </ul>
      <p>氧是电子传递链末端的最终电子受体，生成水。没有它，传递链就会停止，克雷布斯循环也会停止。</p>
      <p>有氧系统要很慢才能达到最大速率，因为氧气的输送必须先增加，而且它供应 ATP 的速度赶不上无氧系统。但它的容量几乎没有限制（有燃料就能持续），它的副产物二氧化碳和水也很容易排出。持续几分钟以上的运动以及恢复所需的能量，几乎全部由它提供。</p>`,
    cam: { target: [ST.aerobic, 4.8, 0], az: -8, el: 12, dist: 50 }, lit: 'atpout', look: {}, scene: 'aerobic',
    fig: "一个正在工作的线粒体",
  },
  {
    kicker: "A.2.3 · IB SEHS", title: "能量系统协同工作", sub: "哪个系统占主导，取决于强度和持续时间",
    body: `
      <p class="lede">三个系统始终都在运行。随着努力的强度和时间长度而变化的，是各自提供的份额。</p>
      ${tbl(['system', 'fuel', "ATP 速率", "持续时间(全力)", 'by-products', 'example'], M.SYSTEMS.map(x => [x.name, x.fuel, x.rate, x.lasts, x.by, x.ex]))}
      <p>图中显示的是不同时长的全力运动中的近似份额，数据来自 Gastin（2001）综述的研究。即使是 ${M.GASTIN[0][0]} s 的冲刺，也有约 ${M.GASTIN[0][1]}% 的能量来自有氧代谢。两者在约 ${Math.round(M.CROSS)} s 时相等，到 ${M.GASTIN[M.GASTIN.length - 1][0]} s 时约有 ${M.GASTIN[M.GASTIN.length - 1][1]}% 是有氧的。</p>
      <p>要读出两个测量点之间的值，需要内插。对于 ${M.WORKED_T} s 的全力运动，介于 ${M.GASTIN[4][0]} s（${M.GASTIN[4][1]}%）和 ${M.GASTIN[5][0]} s（${M.GASTIN[5][1]}%）之间：</p>
      <div class="eq">${tex(String.raw`${M.GASTIN[4][1]} + (${M.GASTIN[5][1]} - ${M.GASTIN[4][1]}) \times \frac{${M.WORKED_T} - ${M.GASTIN[4][0]}}{${M.GASTIN[5][0]} - ${M.GASTIN[4][0]}} \approx ${Math.round(M.aerobicPct(M.WORKED_T))}\%\ \text{aerobic}`)}</div>
      <p>所以约有 ${100 - Math.round(M.aerobicPct(M.WORKED_T))}% 来自 ATP–CP 系统和无氧糖酵解之和。</p>
      <p>间歇性运动项目在几秒钟内就把它们混合起来。在足球或篮球中，每次冲刺都靠 ATP–CP 系统和糖酵解，而有氧系统在较轻松的间隙中重建 PCr 并清除乳酸，这就是为什么高有氧体能有助于球员重复冲刺。</p>`,
    cam: { target: [ST.share, 4.4, 0], az: -6, el: 6, dist: 46 }, lit: 'anaer', look: {}, scene: 'share',
    fig: "有氧与无氧的比例",
  },
  {
    kicker: "A.2.3 · IB SEHS HL", title: "乳酸拐点", sub: "血乳酸开始上升的地方",
    body: `
      <p class="lede">乳酸一直在生成，也一直在被清除。强度较低时，清除能跟上，血乳酸保持在接近静息的水平；超过某个强度，生成超过清除，乳酸就陡然上升。</p>
      <p>这个强度就是<b>乳酸拐点（LIP）</b>，也叫乳酸阈。它通过递增负荷测试找到：每一级速度提高，并在每一级结束时取一滴血测量。一位假设的跑步者：</p>
      ${tbl(["速度(km/h)", ...M.STAGES], [["乳酸(mmol/L)", ...M.LAC.map(l => f(l, 1))]])}
      <p>一条常用的规则把 LIP 定在乳酸比基线高 ${M.LIP_RISE} mmol/L 或更多的第一级：这里基线是 ${f(M.LAC[0], 1)} mmol/L，达到或超过 ${f(M.LAC[0] + M.LIP_RISE, 1)} 的第一级是 <b>${M.LIP_V} km/h</b>（${f(M.LAC[M.LIP_I], 1)} mmol/L）。第二个标志是<b>血乳酸开始积累点（OBLA）</b>，即乳酸达到固定的 ${M.OBLA} mmol/L 时的强度：这位跑步者约为 ${f(M.OBLA_V, 1)} km/h。</p>
      <p>它上升的原因：强度较高时，更多的快速糖酵解型肌纤维被募集，肾上腺素加快糖酵解，乳酸生成的速度超过肝脏、心脏和慢肌纤维摄取它的速度。</p>
      <p>未经训练的人，LIP 往往在 VO₂max 的约 50–60% 处；受过训练的耐力运动员可达 70–80% 或更高。耐力训练使曲线向右移动（线粒体和毛细血管增多，乳酸清除更好），所以运动员能在乳酸和 H⁺ 积累之前保持更快的配速。教练用 LIP 来确定比赛配速和训练区间。</p>`,
    cam: { target: [ST.lactate, 4.2, 0], az: -6, el: 6, dist: 46 }, lit: 'lip', look: {}, scene: 'lactate',
    fig: "一次乳酸分级测试",
  },
  {
    kicker: "A.2.3 · IB SEHS HL", title: "氧亏与 EPOC", sub: "氧债以及它如何偿还",
    body: `
      <p class="lede">运动开始时，工作立刻需要更多的 ATP，但摄氧量要花一两分钟才能升高到满足需求。运动停止后，摄氧量还要在静息水平之上维持一段时间。两处差距都能在摄氧量的曲线图上看到。</p>
      <p>一位假设的跑步者静息时为 ${M.OX.rest} L/min，然后从第 ${M.OX.t0} 分钟到第 ${M.OX.t1} 分钟以需要 ${M.OX.steady} L/min 的配速稳定地跑。</p>
      <ul>
        <li><b>氧亏</b>（蓝色）是所需氧量与开始时实际摄取的氧量之差，这里约为 ${f(M.DEFICIT, 1)} L。它由无氧系统（储存的 ATP、PCr 和糖酵解）以及肌红蛋白储存的氧来弥补。</li>
        <li><b>运动后过量氧耗（EPOC）</b>（红色）是恢复期中高于静息水平摄取的氧，在图中所示的 ${M.OX.end - M.OX.t1} 分钟里约为 ${f(M.EPOC, 1)} L。EPOC 大于氧亏，因为恢复本身还有额外的消耗。</li>
      </ul>
      ${tbl(['component', "这里的氧气", "它偿还什么"], [["快速(非乳酸)", `${f(M.EPOC_FAST, 1)} L，在最初的 2 到 3 分钟内`, "ATP 和 PCr 的再合成；肌红蛋白重新结合氧"], ["慢速(乳酸)", `${f(M.EPOC_SLOW, 1)} L，持续几分钟到几小时`, "转化并清除乳酸；体温、心率和呼吸升高；肾上腺素等激素；糖原再合成"]])}
      <p>运动越剧烈、越长，EPOC 就越大、越长。受过训练的运动员更早达到稳态，因为他们的氧气输送上升得更快，所以积累的氧亏更小；他们的恢复也更快。</p>`,
    cam: { target: [ST.epoc, 4.2, 0], az: -6, el: 6, dist: 46 }, lit: 'epoc', look: {}, scene: 'epoc',
    fig: "氧亏与 EPOC",
  },
];

const comp = k => { const c = M.COMPART.find(x => x.key === k); return { text: `${c.name}: ${c.is}.`, facts: () => [['amount', `${f(c.L, 1)} ${k === 'solids' ? 'kg' : 'L'}`], ["占体重的份额", `${Math.round(100 * c.L / M.BM)}%`]] }; };
const macro = k => { const m = mac(k); return { text: `${m.name}：${m.use}。储存为 ${m.store}。`, facts: () => [['energy', `${m.kcal} kcal/g（${m.kJ} kJ/g）`], ["在这一餐中", `${M.MEAL[k]} g → ${M.mealKcal(k)} kcal`]] }; };
export const PLATES = {
  person: { text: `一个 ${M.BM} kg 的成年人：约 ${100 * M.TBW_FRAC}% 的体重是水，通过饮水和进食摄入，并通过尿液、汗液和呼吸流失。`, facts: () => [["体内水分", `${f(M.TBW)} L`]] },
  icf: comp('icf'), isf: comp('isf'), plasma: comp('plasma'), solids: comp('solids'),
  beam: { text: "静息时一天之内，摄入的水与排出的水保持平衡；肾脏调节尿液来维持这个平衡。", facts: () => [["每一边", `${M.IN_TOT} mL`]] },
  intake: { text: "摄入的水：饮料、食物中的水，以及有氧呼吸产生的代谢水。", facts: () => M.IN.map(x => [x.name, `${x.mL} mL`]) },
  output: { text: "排出的水：尿液、皮肤和肺的不显性失水、汗液和粪便。运动时，汗液增加最多。", facts: () => M.OUT.map(x => [x.name, `${x.mL} mL`]) },
  scale: { text: "运动前后称体重：变化几乎全是水，每升对应 1 kg。", facts: () => [['before', `${f(M.RUNW.pre, 1)} kg`], ['after', `${f(M.RUNW.post, 1)} kg`]] },
  athlete: { text: `一位假设的跑步者，跑了 ${M.RUNW.hours} h。`, facts: () => [["损失的质量", `${f(M.MASS_LOSS, 1)} kg（${f(M.LOSS_PCT, 1)}%）`], ['urine', `${M.RUNW.urine} L`]] },
  sweatdrops: { text: "汗液：损失的体重，加上饮用的液体，减去尿液。", facts: () => [["汗液流失", `${f(M.SWEAT_L, 2)} L`], ["出汗率", `${f(M.SWEAT_RATE, 1)} L/h`], ["流失的钠", `${f(M.NA_MMOL)} mmol`]] },
  bottle: { text: "跑步期间喝下的水必须加回去：它替代了一部分汗液。", facts: () => [['drunk', `${M.RUNW.drink} L`]] },
  bath: { text: "细胞外液。它的钠浓度决定水穿过细胞膜的方向。", facts: s => [["当前血浆 Na⁺", `${Math.round(M.naAt(M.U(s, 'cell')))} mmol/L`], ['normal', `${M.NA.lo}–${M.NA.hi} mmol/L`]] },
  cell: { text: "细胞的行为像一个渗透压计：它的体积与外部浓度成反比变化。图中按实际变化的四倍绘制。", facts: s => [["当前容积", `${Math.round(100 * M.cellVol(M.naAt(M.U(s, 'cell'))))}%`]] },
  sodium: { text: "钠是细胞外的主要离子，所以它决定了水所跟随的浓度。", facts: () => [["脱水(图中)", `${M.NA.dehyd} mmol/L`], ["低于此为低钠血症", `${M.NA.lo} mmol/L`]] },
  waterflow: { text: "水通过渗透流向浓度较高的一侧：脱水时流出细胞，低钠血症时流入细胞。", facts: s => { const n = M.naAt(M.U(s, 'cell')); return [['now', n > M.NA.normal + 0.5 ? "流出细胞" : n < M.NA.normal - 0.5 ? "进入细胞" : 'balanced']]; } },
  carb: macro('carb'), fat: macro('fat'), protein: macro('protein'),
  wall: { text: "大肠内壁。短链脂肪酸为它的细胞提供燃料，并使它保持严密的屏障。", facts: () => [["结肠细胞的主要燃料", 'butyrate']] },
  microbes: { text: "肠道微生物组：数万亿微生物，大多是细菌，大多在结肠里。多样化、富含膳食纤维的饮食支持其多样性。", facts: () => [["它们产生", "短链脂肪酸，一些维生素（K、部分 B 族）"]] },
  fiber: { text: "膳食纤维：未经消化就到达结肠的植物碳水化合物，微生物在那里发酵它。", facts: () => [["见于", "全谷物、豆类、水果、蔬菜"]] },
  scfa: { text: "短链脂肪酸：乙酸、丙酸和丁酸，由发酵膳食纤维产生。", facts: () => [['effects', "为结肠细胞供能；肠道屏障；免疫"]] },
  window: { text: `糖原负荷：在超过 ${M.LOADING.event} min 的比赛之前，减轻训练，每天 ${range(M.LOADING.g)} g/kg，持续 ${range(M.LOADING.hours)} h。`, facts: () => [[`${M.ATH} kg 的运动员`, `每天 ${M.LOAD_G} g 或更多`]] },
  normal: { text: "正常训练饮食下的肌糖原，每个训练日略有下降（示意）。", facts: () => [['level', "1 × 正常值"]] },
  loaded: { text: "糖原负荷时的肌糖原（示意）。", facts: s => { const d = M.DAYS * smooth01(M.U(s, 'glycogen')); return [['day', f(d, 1)], ['diet', M.carbAt(d)], ['glycogen', `${f(M.glyAt(d), 2)} × 正常体积`]]; } },
  atp: { text: "ATP：腺嘌呤、核糖和三个磷酸基团。与末端磷酸基团相连的键断开，释放出能量。", facts: () => [["储存的 ATP 能维持", `全力运动约 ${M.ATP_STORE_S} s`]] },
  pcr: { text: "磷酸肌酸一步就把磷酸基团交给 ADP：重建 ATP 最快的方式。", facts: () => [['lasts', `全力运动约 ${M.PCR_S[0]}–${M.PCR_S[1]} s`], ['restored', `${M.PCR_HALF} s 重建一半；${M.PCR_FULL} min 内几乎全部重建`]] },
  energy: { text: "ATP 分解释放的能量驱动肌球蛋白的动力冲程、钙泵和钠钾泵。", facts: s => [['now', M.ATP_STEPS[M.atpStep(M.U(s, 'atp'))].say]] },
  glucose: { text: "糖酵解：一个含 6 个碳的葡萄糖分裂成两个含 3 个碳的丙酮酸，氧气不足时再变成两个乳酸。", facts: s => [['now', M.GLY_STEPS[M.glyStep(M.U(s, 'glyco'))].say]] },
  gatp: { text: `糖酵解消耗 ${M.GLY.used} 个 ATP，生成 ${M.GLY.made} 个。`, facts: () => [["每个葡萄糖的净产量", `${M.GLY.net} ATP`], ["每个糖原单位的净产量", `${M.GLY.fromGlycogen} ATP`]] },
  lactate: { text: "乳酸的形成使 NAD⁺ 再生，糖酵解得以继续。积累的 H⁺ 使肌肉 pH 降低。", facts: () => [['dominant', "约 10 s 到 2 min 的高强度运动"]] },
  mito: { text: "线粒体：连接反应、克雷布斯循环和 β 氧化在基质中进行；电子传递链在嵴上。", facts: () => [['needs', 'oxygen']] },
  fuel: { text: "有氧系统的燃料：糖酵解产生的丙酮酸和甘油三酯产生的脂肪酸。", facts: () => [["每个葡萄糖产生的 ATP", M.AERO.glucose], ["每个棕榈酸的 ATP", `about ${M.AERO.palmitate}`]] },
  oxygen: { text: "氧在链的末端接受电子，生成水；二氧化碳来自连接反应和克雷布斯循环。", facts: () => [['by-products', "CO₂ 和水"]] },
  atpout: { text: "有氧系统每个葡萄糖产生的 ATP 比单独的糖酵解多得多，但速率较低。", facts: () => [["每个葡萄糖", `${M.AERO.glucose} 对 ${M.GLY.net} 个 ATP`]] },
  aerob: { text: "全力运动中有氧供能所占的份额，按时长排列（近似值，Gastin 2001）。", facts: s => { const t = shareT(s); return [['effort', `${Math.round(t)} s`], ['aerobic', `${Math.round(M.aerobicPct(t))}%`]]; } },
  anaer: { text: "无氧所占的份额：ATP–CP 系统与无氧糖酵解之和。", facts: s => { const t = shareT(s); return [['effort', `${Math.round(t)} s`], ['anaerobic', `${100 - Math.round(M.aerobicPct(t))}%`]]; } },
  cursor: { text: "拖动，浏览从冲刺到四分钟的各种运动。", facts: () => [["各占一半于", `约 ${Math.round(M.CROSS)} 秒`]] },
  stages: { text: "递增负荷测试每一级结束时的血乳酸（假设的跑步者）。", facts: () => M.STAGES.map((v, i) => [`${v} km/h`, `${f(M.LAC[i], 1)} mmol/L`]).slice(0, 9) },
  lip: { text: "乳酸拐点：血乳酸开始急剧上升时的强度。", facts: () => [['here', `${M.LIP_V} km/h`], ["所用规则", `比基线高 ${M.LIP_RISE} mmol/L`]] },
  obla: { text: `血乳酸开始积累点：乳酸达到 ${M.OBLA} mmol/L 时的强度。`, facts: () => [['here', `约 ${f(M.OBLA_V, 1)} km/h`]] },
  need: { text: "工作所需的氧：开始跑步时阶梯式升高，停止时又降回去。", facts: () => [['running', `${M.OX.steady} L/min`], ['rest', `${M.OX.rest} L/min`]] },
  vo2: { text: "摄氧量：开始时滞后，之后逐渐回落。", facts: s => { const t = epocT(s); return [['time', `${f(t, 1)} min`], ['uptake', `${f(M.vo2At(t), 2)} L/min`]]; } },
  deficit: { text: "氧亏：由 ATP–CP、糖酵解和肌红蛋白中的氧来弥补。", facts: () => [['size', `${f(M.DEFICIT, 2)} L`]] },
  epoc: { text: "EPOC：恢复期中高于静息水平的氧。先是快速成分，之后是慢速成分。", facts: () => [["所示总数", `${f(M.EPOC, 2)} L`], ['fast', `${f(M.EPOC_FAST, 2)} L`], ['slow', `${f(M.EPOC_SLOW, 2)} L`]] },
};
function smooth01(u) { return 0.999 * M.smooth(0.03, 0.85, u); }
function shareT(s) { return 10 + (M.SPAN - 10) * Math.sin(Math.PI * M.U(s, 'share')) ** 2; }
function epocT(s) { return M.OX.end * 0.999 * M.smooth(0.02, 0.86, M.U(s, 'epoc')); }
