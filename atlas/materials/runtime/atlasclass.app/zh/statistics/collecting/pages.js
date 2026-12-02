// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, MY } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2), f3 = x => x.toFixed(3);
const n = M.POP.n, ph = "<i>p̂</i>";
const lic = g => M.ALL.filter(i => M.gradeOf(i) === g && M.LIC[i]).length;
const FRAME_LIC = M.FRAME.filter(i => M.LIC[i]).length;
const SHOWN = M.TRIPLES.slice(0, M.DIG.show), FIRST = SHOWN.filter(x => x.why === 'use').map(x => x.v);
const groups5 = M.DIGITS.slice(0, 3 * M.DIG.show).match(/.{1,5}/g);
const pad3 = v => String(v).padStart(3, '0');
const [SA, SB, SC] = M.STRIPS;
const R_LO = Math.min(...M.RDIFFS), R_HI = Math.max(...M.RDIFFS);
const CAF_FIRST = M.PAIR_ORDER.first;
const BL_D = M.BLOCK.drinkers, BL_N = M.BLOCK.n - M.BLOCK.drinkers;

export const PAGES = [
  {
    kicker: "第 3 章", title: "收集数据", sub: "样本、实验与偏差",
    body: `
      <p class="lede">数据能告诉你什么,取决于数据是如何收集的。好的样本能让你代表整个总体发言;好的实验能让你说明因果关系。</p>
      <p>图中是一所有 ${M.N} 名学生的学校,每人一个小球。深色的是有驾照的学生:共 ${M.COUNT} 人,占比 ${M.P}。做调查的人并不知道这个数,只能询问一个样本。</p>
      <p>计算机随机抽取 ${n} 名学生(红色),他们中有驾照的比例 ${ph} 落到点图上。每个样本的结果都不同,但这些结果会聚集在真实值附近。</p>
      <p>本章讲的是如何获得可信的数据:如何选择测量对象,样本可能在哪些地方出错,如何设计实验,以及每种研究能得出哪些结论。</p>`,
    cam: { target: [ST.pop, 0.6, 0], az: 0, el: 4, dist: 40 }, lit: 'sample', look: {}, scene: 'pop',
    fig: "对一所学校抽样",
  },
  {
    kicker: '3.1', title: "统计学简介", sub: "我们收集的数据说的是真话吗?",
    body: `
      <p class="lede">数据是有变异的。从同一总体中抽取的两个随机样本会给出不同的结果,而统计学就是研究这种变异的学问。</p>
      <p>${M.KPOP} 个容量为 ${n} 的样本,得到的 ${ph} 值从 ${f2(M.PH_LO)} 到 ${f2(M.PH_HI)} 不等。没有哪个样本做错了:这就是<b>抽样变异性</b>,即随机样本的偶然变异。这些值以 ${f3(M.PH_MEAN)} 为中心,接近真实值 ${M.P},它们的标准差为 ${f3(M.PH_SD)}。</p>
      <p>所以,一个样本的结果只是估计值,不是真相。相信一个数之前,先问问它是怎么得到的:</p>
      <table class="data">
        <tr><th>问题</th><th>为什么重要</th></tr>
        <tr><td>测量了谁?是怎样选出来的?</td><td>只有随机样本才能代表总体。</td></tr>
        <tr><td>有没有施加处理?谁决定谁接受处理?</td><td>只有随机分配才能显示因果关系。</td></tr>
        <tr><td>测量了什么?是怎样提问的?</td><td>无论样本如何选取,诱导性的问题或糟糕的测量都会产生误导。</td></tr>
        <tr><td>仅凭偶然能解释这个结果吗?</td><td>变异总是存在的;一个规律必须超出偶然所能造成的程度。</td></tr>
      </table>
      <p>前两个问题是本章的内容。最后一个是本课程其余部分的内容:结果是否大于随机变异可能产生的程度。</p>`,
    cam: { target: [ST.pop, -2.7, 0], az: 0, el: 3, dist: 31 }, lit: 'dotplot', look: {}, scene: 'pop',
    fig: "每个样本,结果各不相同",
  },
  {
    kicker: '3.2', title: "研究设计导论", sub: "总体、样本与普查",
    body: `
      <p class="lede"><b>总体</b>是你想了解的整个群体。<b>样本</b>是你实际测量的那一部分。</p>
      <p>要准确说明总体:“本校全部 ${M.N} 名学生”,而不是“青少年”。结论只能推广到被抽样的那个总体。</p>
      <p><b>普查</b>测量总体中的每一个成员。对一所学校来说可以做到;对一个国家来说既慢又贵,对有些问题甚至不可能(把每个灯泡都测到烧坏,就没有可卖的了)。选得好的样本更便宜、更快,通常也足够好。</p>
      <p><b>参数</b>是描述总体的数;<b>统计量</b>描述样本,用来估计参数:</p>
      <div class="eq">${tex(String.raw`p = \frac{${M.COUNT}}{${M.N}} = ${M.P} \qquad \hat{p} = \frac{${Math.round(M.PHATS[0] * n)}}{${n}} = ${f2(M.PHATS[0])}\ \text{(sample 1)}`)}</div>
      <p>参数通常未知且固定;统计量已知,并随样本而变。比例用 <i>p</i> 和 ${ph};均值用 μ 和 <i>x̄</i>。</p>
      <p><b>推广。</b>只有当样本是从该总体中随机抽取的,结果才能从样本推广到总体。随手找来的人的数据,只能描述这些人。</p>`,
    cam: { target: [ST.pop - 0.5, 4.9, 0], az: 0, el: 3, dist: 37 }, lit: 'population', look: {}, scene: 'pop',
    fig: "种群",
  },
  {
    kicker: '3.2', title: "观察性研究与实验", sub: "只观察,或动手干预",
    body: `
      <p class="lede"><b>观察性研究</b>记录研究对象已有的行为,不做任何改变。<b>实验</b>则有意施加一种<b>处理</b>,并测量响应。</p>
      <p>考试前喝咖啡有帮助吗?同样的 ${M.OBS.n} 名学生被分了两次组。深色小球表示睡眠 8 小时或以上。</p>
      <p><b>上图:观察性研究。</b>学生自己选择。疲倦的学生会去喝咖啡,所以咖啡组 12 人中有 ${M.OBS_COUNTS.obs[0]} 人休息充足,另一组 12 人中有 ${M.OBS_COUNTS.obs[1]} 人。如果两组成绩不同,是咖啡的作用还是睡眠的作用?我们无法判断。</p>
      <p>睡眠是一个<b>混杂变量</b>:它与解释变量(咖啡)相关,又影响响应变量(成绩),所以这两种影响无法分开。</p>
      <p><b>下图:实验。</b>由随机洗牌决定分组,睡眠没有发言权:两组休息充足的分别有 ${M.OBS_COUNTS.exp[0]} 人和 ${M.OBS_COUNTS.exp[1]} 人。随机分配往往能使其他所有变量在各组之间保持平衡,无论是你知道的还是不知道的变量。</p>
      <p>因此,观察性研究可以显示<b>关联</b>,但永远不能证明因果关系。<b>回顾性</b>研究查看过去的记录;<b>前瞻性</b>研究则向前跟踪研究对象,并边进行边记录。抽样调查也是观察性研究。</p>
      <p>全章的规则:要推广到总体,需要<b>随机抽样</b>;要得出因果结论,需要<b>随机分配</b>。</p>`,
    cam: { target: [ST.obs, 0.0, 0], az: 0, el: 3, dist: 41 }, lit: 'obsStudy', look: {}, scene: 'obs',
    fig: "自主选择,或随机分配",
  },
  {
    kicker: '3.3', title: "随机抽样与数据收集", sub: "简单随机样本",
    body: `
      <p class="lede">容量为 <i>n</i> 的<b>简单随机样本</b>(SRS)的抽取方式,使总体中每一组 <i>n</i> 个个体成为样本的机会都相同。</p>
      <p><b>使用随机数表:</b></p>
      <p>1. <b>编号</b>:给每名学生一个不同的三位数编号,从 001 到 ${M.N}。<br>2. <b>读取</b>:每次读三位数字。<br>3. <b>跳过</b> 000、大于 ${M.N} 的数以及重复的数,直到选出 ${n} 名学生。</p>
      <table class="data"><tr>${groups5.map(g => `<td>${g}</td>`).join('')}</tr></table>
      <table class="data">
        <tr><th>数字</th>${SHOWN.map(x => `<td>${x.t}</td>`).join('')}</tr>
        <tr><th></th>${SHOWN.map(x => `<td>${x.why === 'use' ? '✓' : x.why === 'repeat' ? 'rep.' : '–'}</td>`).join('')}</tr>
      </table>
      <p>最先选出的 ${FIRST.length} 名学生是 ${FIRST.map(pad3).join(', ')}。沿着随机数表继续读下去,${M.TRIPLES.length} 组三位数字就能选出全部 ${n} 名。这个样本中 ${n} 人里有 ${Math.round(M.SRS_PHAT * n)} 人有驾照:${ph} = ${f2(M.SRS_PHAT)}。</p>
      <p><b>使用随机数生成器:</b>生成 1 到 ${M.N} 的整数,忽略重复的数,直到得到 ${n} 个。或者把每个名字写在相同的纸条上,在帽子里充分混合后抽取 ${n} 张。</p>
      <p>对人的抽样是<b>不放回</b>的:一名学生一旦被选中,就不能再被选。<b>有放回</b>抽样则把每个人放回去,所以可能被抽到两次。</p>
      <p>在简单随机样本中,每名学生被选中的概率是 <i>n</i>/<i>N</i> = ${n}/${M.N} = ${n / M.N}。不过,个体机会均等还不够:下一页的方法让每名学生有相同的 ${n / M.N},但并非每一组 ${n} 人都可能成为样本。</p>`,
    cam: { target: [ST.methods - 0.6, MY.srs + 0.7, 0], az: 0, el: 3, dist: 36 }, lit: 'srs', look: {}, scene: 'srs',
    fig: "一个简单随机样本",
  },
  {
    kicker: '3.3', title: "分层抽样、整群抽样和系统抽样", sub: "随机,一步一步来",
    body: `
      <p class="lede">其他随机方法分阶段利用随机性。每种方法都可能比简单随机样本(SRS)成本更低,或更精确。</p>
      <p><b>分层随机抽样。</b>把总体分成由相似个体组成的若干组,即<b>层</b>;从每层各抽取一个 SRS,再合在一起。这里的层就是年级,每个年级抽 ${M.STRAT_N} 名学生。</p>
      <table class="data">
        <tr><th>年级</th>${M.POP.grades.map(g => `<td>${g}</td>`).join('')}</tr>
        <tr><th>有驾照</th>${M.POP.grades.map((_, g) => `<td>${M.PER} 人中有 ${lic(g)} 人</td>`).join('')}</tr>
      </table>
      <p>层内个体应相似,层与层之间应有差异,这里的年级就是如此。这样每个年级都能在样本中占到应有的份额,估计值在不同样本间的变化也比同样大小的 SRS 更小。这个样本得到 ${ph} = ${f2(M.STRAT_PHAT)}。</p>
      <p><b>整群抽样。</b>把总体分成若干组,通常按位置划分(教室、街道、箱子):即<b>群</b>。随机选出几个群,对其中的每个个体都调查。这里从 ${M.POP.cols} 个班会小组中选了 ${M.CLUSTER.take} 个,其中的 ${M.CL_IDX.length} 名学生全部调查:${ph} = ${f3(M.CL_PHAT)}。当每个群内部都很混杂、像总体的缩小版时,整群抽样效果最好;它的好处是成本低,每个群只需走访一次。</p>
      <p>不要混淆:分层抽样是<b>从每一层中抽一部分</b>;整群抽样是<b>从部分群中抽全部</b>。</p>
      <p><b>系统随机抽样。</b>在名单上每隔 <i>k</i> 个取一个个体,起点在前 <i>k</i> 个中随机选取。这里 <i>k</i> = ${M.N}/${n} = ${M.SYS.k},起点是 ${M.SYS.start}:第 ${M.SYS_LABELS.slice(0, 3).join(', ')}、……、${M.SYS_LABELS.at(-1)} 号学生,得到 ${ph} = ${f2(M.SYS_PHAT)}。这种方法很快捷,只要名单没有每隔 <i>k</i> 位就重复的规律,就没有问题。</p>
    `,
    cam: { target: [ST.methods, -3.3, 0], az: 0, el: 3, dist: 55 }, lit: 'strat', look: {}, scene: 'strat',
    fig: "分层、整群、每隔 10 个",
  },
  {
    kicker: '3.4', title: "抽样中可能出现的问题", sub: "偏差的种类",
    body: `
      <p class="lede">如果一种抽样方法系统性地偏向某些结果,它就是<b>有偏的</b>:在多次抽样中,它的统计量总是朝同一方向偏离参数。</p>
      <p>学校门户网站只列出 10 到 12 年级,9 年级还没有在上面。实际抽取样本所依据的名单叫<b>抽样框</b>,总体中有一部分不在其中,就是<b>覆盖不足</b>。在这份名单上,${M.FRAME.length} 人中有 ${FRAME_LIC} 人有驾照,即 ${f3(M.P_FRAME)},而全校是 ${M.P},所以由它抽出的样本会高估这个比例。</p>
      <table class="data">
        <tr><th>偏差</th><th>产生方式</th></tr>
        <tr><td>覆盖不足</td><td>总体中有一部分被抽到的可能性较小(或根本无法被抽到)</td></tr>
        <tr><td>自愿回答</td><td>人们自己决定是否参与(网络投票、电话热线);观点强烈、往往是负面的人回答得最多</td></tr>
        <tr><td>便利抽样</td><td>选取最容易接触到的人:在学生停车场发放的问卷,调查到的大多是开车的人</td></tr>
        <tr><td>无回答</td><td>被选中的人联系不上或不愿回答,而且他们与回答的人不同</td></tr>
        <tr><td>回答偏差</td><td>回答不真实:对尴尬的行为撒谎、想讨好访问者、记错了</td></tr>
        <tr><td>问题措辞</td><td>带有诱导性或含糊的问题会引导答案:“你难道不同意……”</td></tr>
      </table>
      <p>无回答是指被选中的人却不回答;自愿回答是指从未被选中的人却自己来回答。</p>
      <p>考试时,要指出是哪种偏差,说明它在这个情境中如何产生,并说明它使估计值偏向哪个方向、为什么。</p>
    `,
    cam: { target: [ST.bias - 0.6, 7.0, 0], az: 0, el: 3, dist: 36 }, lit: 'frame', look: {}, scene: 'bias',
    fig: "漏掉一部分人的抽样框",
  },
  {
    kicker: '3.4', title: "偏差与变异性", sub: "偏离目标,以及分散",
    body: `
      <p class="lede">偏差和变异性是两种不同的缺陷。偏差是方法的缺陷;抽样变异性则是每个随机样本都有的。</p>
      <p>每种方法抽取四十个样本,参数 <i>p</i> = ${M.P},以蓝色表示:</p>
      <table class="data">
        <tr><th>方法</th><th>${ph} 的均值</th><th>${ph} 的标准差</th></tr>
        ${M.STRIPS.map(S => `<tr><td>${S.name}</td><td>${f3(S.m)}</td><td>${f3(S.s)}</td></tr>`).join('')}
      </table>
      <p><b>上图:</b>以 <i>p</i> 为中心:无偏,但结果分散。<b>中图</b>(红色):从门户名单中抽取,中心在 ${f2(SB.m)} 附近。每个样本都向同一方向偏离,这就是偏差。<b>下图:</b>样本量为 ${SC.n},中心在 <i>p</i>,离散程度不到样本量为 ${SA.n} 时的一半。</p>
      <p>更大的随机样本能降低变异性,但对偏差毫无作用:从门户名单中抽取 ${SC.n} 名学生,中心照样在 ${f3(M.P_FRAME)} 附近,只是更集中。消除偏差要靠更好的方法;减小变异性要靠更大的样本。</p>
      <p>一个常见错误:“样本太小,所以有偏差”。小的随机样本是变异大,而不是有偏差。</p>`,
    cam: { target: [ST.bias, -6.6, 0], az: 0, el: 3, dist: 41 }, lit: 'stripB', look: {}, scene: 'bias',
    fig: "有偏差、有变异、两者皆有、两者皆无",
  },
  {
    kicker: '3.5', title: "实验设计导论", sub: "实验单元、处理、因子与响应变量",
    body: `
      <p class="lede">实验是有意对研究对象施加某种处理,并测量他们的反应。</p>
      <p>咖啡因能加快反应速度吗?${M.EXP.n} 名志愿者各服下一粒药丸,等待一段时间,然后在灯亮时按一下按键。</p>
      <table class="data">
        <tr><th>术语</th><th>含义</th><th>本例</th></tr>
        <tr><td><b>实验单位</b></td><td>接受处理的对象;若是人,则称为<b>受试者</b></td><td>这 ${M.EXP.n} 名志愿者</td></tr>
        <tr><td><b>因素</b>(解释变量)</td><td>实验者改变的量</td><td>咖啡因</td></tr>
        <tr><td><b>水平</b></td><td>因素所取的值</td><td>咖啡因药丸、安慰剂</td></tr>
        <tr><td><b>处理</b></td><td>实验单位所接受的条件:每个因素各取一个水平</td><td>2 种处理</td></tr>
        <tr><td><b>响应变量</b></td><td>对每个单位测量的量</td><td>反应时间(ms)</td></tr>
      </table>
      <p>有两个因素时,处理就是各水平的组合:咖啡因(有、无)与睡眠(4 h、8 h)会产生 2 × 2 = 4 种处理。</p>
      <p>志愿者被随机打乱,分成两组,每组 ${M.EXP.n / 2} 人:这是<b>完全随机设计</b>。<b>对照组</b>服用安慰剂;它显示没有处理时会发生什么。平均反应时间:咖啡因组 ${f1(M.MCAF)} ms,安慰剂组 ${f1(M.MPLA)} ms。</p>
      <p>这些志愿者并不是从任何总体中随机抽取的:实验几乎总是使用愿意参加的人。这限制了结果可推广的范围(3.7)。</p>
    `,
    cam: { target: [ST.exp, 1.8, 0], az: 0, el: 3, dist: 37 }, lit: 'units', look: {}, scene: 'exp',
    fig: "咖啡因实验",
  },
  {
    kicker: '3.5', title: "实验设计的原则", sub: "比较、随机分配、控制、重复",
    body: `
      <p class="lede">一个设计良好的实验基于四条原则。</p>
      <p><b>1. 比较。</b>至少有两种处理,或一种处理加一个对照组。没有不服咖啡因时的反应时间,服用后的反应时间就说明不了什么。</p>
      <p><b>2. 随机分配。</b>靠随机方式把实验单位分配到各处理。它使影响响应的其他变量(睡眠、年龄、练习)在各组之间保持均衡,因此剩下的差异要么来自处理,要么来自随机性,而不是<b>混杂</b>。</p>
      <p><b>3. 控制。</b>让每个单位的其他条件都保持相同:相同的时间段、相同的屏幕、相同的说明。这样可以消除变异和混杂的来源。</p>
      <p><b>4. 重复。</b>每组有足够多的单位,使组间的随机差异趋于相互抵消。每组只有一名志愿者,什么结果都可能出现。</p>
      <p><b>安慰剂与盲法。</b>人们只要被“处理”就会有反应:这就是<b>安慰剂效应</b>。<b>安慰剂</b>是外观与真正处理相同的假处理,使两组的期望一致。在<b>单盲</b>实验中,受试者(或测量者)不知道谁接受了哪种处理;在<b>双盲</b>实验中,两者都不知道。</p>
      <p><b>描述随机分配</b>(常见的考试题):把志愿者编号为 1 到 ${M.EXP.n},将号码写在相同的纸条上,放进帽子里混匀,抽出 ${M.EXP.n / 2} 张;这些人服用咖啡因,其余的服用安慰剂。要说明怎么做、用什么做,以及谁得到哪种处理。</p>
    `,
    cam: { target: [ST.exp, 2.0, 0], az: 0, el: 3, dist: 36 }, lit: 'groups', look: {}, scene: 'exp',
    fig: "通过洗牌来分配",
  },
  {
    kicker: '3.6', title: "选择实验设计", sub: "完全随机设计与随机区组设计",
    body: `
      <p class="lede"><b>完全随机设计</b>把所有单位随机分配到各处理。<b>随机区组设计</b>先把相似的单位分入<b>区组</b>,再在每个区组内随机分配。</p>
      <p>经常喝咖啡的人可能对再多一剂几乎没有反应。如果碰巧他们大多落在咖啡因组,效果就会显得更小。所以按咖啡习惯分区组:</p>
      <table class="data">
        <tr><th>区组</th><th>单位数</th><th>咖啡因</th><th>安慰剂</th></tr>
        <tr><td>喝咖啡的人</td><td>${BL_D}</td><td>${BL_D / 2}</td><td>${BL_D / 2}</td></tr>
        <tr><td>不喝咖啡的人</td><td>${BL_N}</td><td>${BL_N / 2}</td><td>${BL_N / 2}</td></tr>
      </table>
      <p>每个区组都是一个小的完全随机实验,处理在每个区组内部进行比较。由咖啡习惯引起的变异被排除在比较之外,因此处理效应的估计更精确。</p>
      <p>应按你预期会影响响应的变量分区组。区组之于实验,就像分层之于抽样:先把相似的单位分组,再在每组内部使用随机性。区组在随机分配之前形成,而且区组不是处理。</p>
      <p>“能控制的要控制,不能控制的分区组,其余的随机化。”</p>
    `,
    cam: { target: [ST.block, 1.5, 0], az: 0, el: 3, dist: 35 }, lit: 'blocks', look: {}, scene: 'block',
    fig: "先分区组,再随机化",
  },
  {
    kicker: '3.6', title: "配对设计", sub: "两个一组的区组",
    body: `
      <p class="lede"><b>配对设计</b>是在非常相似的单位配成的对子上比较两种处理,或让同一个单位接受两种处理。</p>
      <p>这里 ${M.PAIRS.n} 名志愿者各测试两次,分别在不同的日子服用一种药丸后进行。由抛硬币决定顺序:${CAF_FIRST} 人先服咖啡因,${M.PAIRS.n - CAF_FIRST} 人先服安慰剂。人们会因练习而变快,所以固定顺序会把咖啡因的效应和练习的效应混在一起;随机化顺序可以使二者得到平衡。</p>
      <table class="data">
        <tr><th>志愿者</th>${M.PAIR_DATA.map((_, j) => `<td>${j + 1}</td>`).join('')}</tr>
        <tr><th>咖啡因</th>${M.PAIR_DATA.map(p => `<td>${p.caf}</td>`).join('')}</tr>
        <tr><th>安慰剂</th>${M.PAIR_DATA.map(p => `<td>${p.pla}</td>`).join('')}</tr>
        <tr><th>差值</th>${M.PAIR_DATA.map(p => `<td>${p.d}</td>`).join('')}</tr>
      </table>
      <p>分析使用的是<b>差值</b>,即安慰剂减去咖啡因,每位志愿者一个:均值 ${f1(M.PD_MEAN)} ms,标准差 ${f1(M.PD_SD)} ms。每位志愿者都充当自己的对照,所以人与人之间反应时间的巨大差异就被消除了。</p>
      <p>配对也可以是两个匹配得很接近的单位:双胞胎、一块地的两半、两个分数相同的学生。这时由抛硬币决定对子中哪一个接受哪种处理。</p>
    `,
    cam: { target: [ST.pairs, 2.2, 0], az: 0, el: 3, dist: 33 }, lit: 'subjects', look: {}, scene: 'pairs',
    fig: "每位志愿者做两次",
  },
  {
    kicker: '3.7', title: "推断与实验", sub: "这个差异在统计上显著吗?",
    body: `
      <p class="lede">如果处理组之间的差异大到不能合理地仅用随机分配的偶然性来解释,这个差异就是<b>统计显著</b>的。</p>
      <p>在咖啡因实验中(3.5):</p>
      <div class="eq">${tex(String.raw`\bar{x}_{\text{placebo}} - \bar{x}_{\text{caffeine}} = ${f1(M.MPLA)} - ${f1(M.MCAF)} = ${f1(M.DIFF)}\ \text{ms}`)}</div>
      <p>即使咖啡因毫无作用,两组各 ${M.EXP.n / 2} 人也会有一点差异,这取决于谁碰巧被分到哪一组。差异有多大?假设每位志愿者无论服哪种药丸,反应时间都相同。把这 ${M.EXP.n} 个时间重新随机分成两组,每组 ${M.EXP.n / 2} 个,再求均值之差。重复 ${M.RAND.R} 次。</p>
      <p>仅凭偶然,得到的差异从 ${f1(R_LO)} 到 ${f1(R_HI)} ms,中心接近 0;在 ${M.RAND.R} 次中有 ${M.AS_BIG === 0 ? 'none' : M.AS_BIG} 次与 ${f1(M.DIFF)} ms 一样大。所以这么大的差异仅由偶然产生的可能性很小:它在统计上显著,并为咖啡因能缩短与这些志愿者类似的人的反应时间提供了有说服力的证据。</p>
      <p>显著的意思是“不太可能是偶然”,而不是“大”或“重要”。而差异不显著,也不能说明处理没有效果;可能只是研究规模太小,看不出来。</p>
    `,
    cam: { target: [ST.rand, 0.4, 0], az: 0, el: 3, dist: 34 }, lit: 'randDist', look: {}, scene: 'rand',
    fig: "仅靠随机性会产生什么",
  },
  {
    kicker: '3.7', title: "推断的范围", sub: "研究设计允许你得出什么结论",
    body: `
      <p class="lede">随机抽样让你能推广到样本所来自的总体。随机分配让你能得出因果结论。二者各司其职。</p>
      <table class="data">
        <tr><th></th><th>随机分配</th><th>无随机分配</th></tr>
        <tr><th>随机抽样</th><td>对总体而言的因果关系</td><td>对总体而言仅有关联</td></tr>
        <tr><th>无随机抽样</th><td>对与被研究对象相似的单位而言的因果关系</td><td>仅对被研究对象而言的关联</td></tr>
      </table>
      <p><b>咖啡因实验</b>(亮色):志愿者,随机分配。咖啡因导致了更快的反应,但只适用于与这些志愿者类似的人。</p>
      <p><b>驾照调查</b>:全校的简单随机样本,不施加处理。样本的比例估计全校的比例;与因果无关。</p>
      <p><b>让学生自己选择的咖啡研究</b>(3.2):两者都没有。它只显示这些学生中存在关联,而睡眠可能解释这种关联。</p>
      <p>常见错误:声称对志愿者做的随机实验适用于所有人;声称一项大型随机调查能得出因果关系。大样本不能代替随机分配,随机分配也不能代替随机抽样。</p>
    `,
    cam: { target: [ST.scope + 0.2, 0.2, 0], az: 0, el: 3, dist: 40 }, lit: 'scopeAsg', look: {}, scene: 'scope',
    fig: "选取与分配",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const popNow = s => { const st = M.popAt(M.clk(s, 'pop')); return Math.min(st.k, M.KPOP - 1); };
const shown = (key, s) => M.shownOf(key, M.clk(s, key));
const scopeText = {
  scopeBoth: "随机样本,再随机分配处理:最强的设计。显著的差异表明因果关系,结论可推广到被抽样的总体。",
  scopeSel: "随机样本,不施加处理(调查)。结果可推广到总体,但只能显示关联。",
  scopeAsg: "志愿者,随机分配:大多数实验。显著的差异表明因果关系,但只适用于与研究中类似的单位。",
  scopeNone: "志愿者,按现有分组:没有任何随机化。数据只描述这些对象,只能显示关联。",
};
export const PLATES = {
  population: { text: `学校的每一名学生,每人一个球:总体。深色球表示有驾照。参数 p 是他们所占的比例:${M.COUNT}/${M.N}。`,
    facts: () => [['students', `${M.N}`], ["有驾照", `${M.COUNT}`], ['p', `${M.P}`]] },
  sample: { text: `这个样本中的 ${n} 名学生,有驾照的在前。每一组 ${n} 名学生被抽中的机会都相同。`,
    facts: s => { const k = popNow(s); return [['sample', `${k + 1}`], ["有驾照", `${Math.round(M.PHATS[k] * n)} of ${n}`], ['p̂', f2(M.PHATS[k])]]; } },
  dotplot: { text: "每个点代表一个样本的 p̂。它们因偶然而围绕 p 散布:抽样变异性。", facts: () => [['samples', `${M.KPOP}`], ["p̂ 的均值", f3(M.PH_MEAN)], ["p̂ 的标准差", f3(M.PH_SD)]] },
  param: { text: "参数:全校有驾照学生的比例。是固定的,实际中未知。", facts: () => [['p', `${M.P}`]] },
  obsStudy: { text: "学生自己选择。累的学生选了咖啡,所以睡眠与咖啡纠缠在一起:这是混杂变量。", facts: () => [["休息充足,喝咖啡", `12 人中 ${M.OBS_COUNTS.obs[0]} 人`], ["休息充足,不喝咖啡", `12 人中 ${M.OBS_COUNTS.obs[1]} 人`]] },
  expStudy: { text: "由随机洗牌决定。两组的睡眠大致平衡,所以无法解释两组之间的差异。", facts: () => [["休息充足,喝咖啡", `12 人中 ${M.OBS_COUNTS.exp[0]} 人`], ["休息充足,不喝咖啡", `12 人中 ${M.OBS_COUNTS.exp[1]} 人`]] },
  srs: { text: `学生编号 001–${M.N},每次读三位随机数字来选取,跳过重复和超出范围的数。`, facts: s => [['chosen', `${M.SRS_IDX.slice(0, shown('srs', s)).length} of ${n}`], ['p̂', f2(M.SRS_PHAT)]] },
  strat: { text: `在每个年级内各取 ${M.STRAT_N} 人的简单随机样本。各年级持有驾照的情况差别很大,所以这比简单随机样本的估计更稳定。`, facts: () => M.POP.grades.map((g, k) => [`grade ${g}`, `${M.STRAT_N} 人中有 ${M.STRAT[k].filter(i => M.LIC[i]).length} 人有驾照`]) },
  cluster: { text: `随机选取 ${M.CLUSTER.take} 个辅导小组,并取其中的每名学生。每组在每个年级各有两名学生,所以每组都是全校的缩影。`, facts: () => [['groups', M.CL_GROUPS.map(g => g + 1).join(', ')], ['students', `${M.CL_IDX.length}`], ['p̂', f3(M.CL_PHAT)]] },
  sys: { text: `在前 ${M.SYS.k} 名中随机选一个起点,然后每隔 ${M.SYS.k} 名取一名学生。`, facts: () => [['start', `${M.SYS.start}`], ['k', `${M.SYS.k}`], ['p̂', f2(M.SYS_PHAT)]] },
  frame: { text: "抽样所用的名单。名单中缺少 9 年级:覆盖不足。他们永远不可能被抽到,而且很少有人开车。", facts: () => [["在名单上", `${M.FRAME.length} of ${M.N}`], ["有驾照的比例", f3(M.P_FRAME)], ["全校", `${M.P}`]] },
  stripA: { text: "从全校抽取的 20 人样本:以 p 为中心(无偏),但较分散。", facts: () => [["p̂ 的均值", f3(SA.m)], ['SD', f3(SA.s)]] },
  stripB: { text: "从门户名单抽取的 20 人样本:中心偏高。偏差:每个样本都以同样的方式偏离。", facts: () => [["p̂ 的均值", f3(SB.m)], ['SD', f3(SB.s)], ["名单中的比例", f3(M.P_FRAME)]] },
  stripC: { text: "从全校抽取的 80 人样本:仍以 p 为中心,且更集中。更大的随机样本减小变异性,而不是偏差。", facts: () => [["p̂ 的均值", f3(SC.m)], ['SD', f3(SC.s)]] },
  biasParam: { text: "样本试图命中的参数。", facts: () => [['p', `${M.P}`]] },
  units: { text: `实验单位:${M.EXP.n} 名志愿者。每人被随机分配一种处理并接受测量。`, facts: () => [['subjects', `${M.EXP.n}`], ['caffeine', `${M.EXP.n / 2}`], ['placebo', `${M.EXP.n / 2}`]] },
  groups: { text: "随机洗牌形成的两个处理组。安慰剂组是对照组。", facts: () => [['treatments', "咖啡因,安慰剂"], ["每组的单元数", `${M.EXP.n / 2}`]] },
  responses: { text: "每位志愿者按组别分列的响应变量,即反应时间;直线表示各组均值。", facts: () => [["咖啡因组均值", `${f1(M.MCAF)} ms`], ["安慰剂组均值", `${f1(M.MPLA)} ms`], ['difference', `${f1(M.DIFF)} ms`]] },
  blocks: { text: "志愿者先按喝咖啡的习惯分区组(深色:经常喝咖啡者),再在每个区组内随机分开:左边咖啡因,右边安慰剂。", facts: () => [["喝咖啡的人", `${BL_D / 2} + ${BL_D / 2}`], ['non-drinkers', `${BL_N / 2} + ${BL_N / 2}`]] },
  subjects: { text: "每一列是一位志愿者,测试两次。红色:咖啡因,蓝色:安慰剂。顺序由抛硬币决定。", facts: () => [["先咖啡因", `${CAF_FIRST}`], ["先安慰剂", `${M.PAIRS.n - CAF_FIRST}`]] },
  pdiffs: { text: "每位志愿者的安慰剂时间减咖啡因时间。大多为正:服咖啡因更快。", facts: () => [["均值之差", `${f1(M.PD_MEAN)} ms`], ['SD', `${f1(M.PD_SD)} ms`]] },
  shuffle: { text: "这 24 个反应时间保持不变,重新随机分成两组,每组 12 个(红色和蓝色)。直线是两组的均值。", facts: s => { const st = M.randAt(M.clk(s, 'rand')); return [['reshuffle', st.held ? "按实际分配" : `${Math.min(st.k, M.RAND.R - 1) + 1}`]]; } },
  randDist: { text: "仅由偶然产生的均值之差,每次重新洗牌一个点。中心接近 0。", facts: () => [['reshuffles', `${M.RAND.R}`], ['range', `${f1(R_LO)} 到 ${f1(R_HI)} ms`], ["与观测值一样大", `${M.AS_BIG}`]] },
  observed: { text: "实验实际得到的差异。超出了仅由偶然产生的几乎所有结果:统计显著。", facts: () => [['observed', `${f1(M.DIFF)} ms`]] },
  ...Object.fromEntries(M.SCOPE.map(c => [c.key, { text: scopeText[c.key], facts: () => [["推广到总体", c.sel ? 'yes' : 'no'], ["因果关系", c.asg ? 'yes' : 'no']] }])),
};
