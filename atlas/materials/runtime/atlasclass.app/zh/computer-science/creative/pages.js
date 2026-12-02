// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program, value and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const num = v => v === null || v === undefined ? '' : (v < 0 ? '−' : '') + Math.abs(v);
// a listing on the page: the reference sheet's pseudocode, with chosen lines in red or blue
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const list = xs => xs.length < 3 ? xs.join(' and ') : `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`;
const T = M.TICKET;
const avgTable = `<table class="data"><tr><th>输入</th><th>循环后的 total</th><th>显示</th></tr>${M.AVG_SETS.map((s, j) => `<tr><td>${s.map(num).join(', ')}</td><td>${num(M.avgTrace(s).at(-1).total)}</td><td>${num(M.AVG_OUT[j])}</td></tr>`).join('')}</table>`;
const testTable = `<table class="data"><tr><th>age（输入）</th><th>期望</th><th>实际</th><th></th></tr>${M.TEST_ROWS.map(r => `<tr><td>${r.age}</td><td>$${r.want}</td><td>$${r.got}</td><td>${r.ok ? 'pass' : "<b>不通过</b>"}</td></tr>`).join('')}</table>`;
// the hand trace of findMax as written: one row per element
const maxRows = M.MAX_TR[0].filter(s => s.line === M.MAX_DEBUG);
const traceTable = `<table class="data"><tr><th>num</th><th>num &gt; max?</th><th>之后的 max</th><th>DISPLAY 显示</th></tr>${maxRows.map((s, j) => `<tr><td>${num(s.num)}</td><td>${M.MAX_IN[j] > (j ? maxRows[j - 1].max : 0) ? 'true' : 'false'}</td><td>${num(s.max)}</td><td>${num(s.out.at(-1))}</td></tr>`).join('')}</table>`;
const [L0, L1, L2] = M.LANE_TR;

export const PAGES = [
  {
    kicker: "第1章", title: "创造性开发", sub: "协作、设计与调试",
    body: `
      <p class="lede">程序不是一遍写成的。它们要经过调查、设计、粗略构建、测试和再次修订，一圈又一圈，直到满足用户的需要。</p>
      <p>图中运行一种常见的开发过程：<b>${list(M.PHASES)}</b>。红球是手头的工作；在每个站点，它都可能让团队回到更早的阶段。每一圈都让程序（蓝色）更完整：${M.LAPS} 圈之后是版本 ${M.LAPS}。</p>
      <p>过程可以是有序且有意的，按计划分阶段进行，也可以是探索式的，尝试各种想法并保留可行的。过程有很多种；这四个阶段是其中大多数所共有的。</p>
      <p>本章是 AP 计算机科学原理的大概念 1，<b>创意开发</b>：占选择题考试的 ${M.EXAM.weight}。内容包括协同工作（1.1）、程序做什么以及有哪些输入和输出（1.2）、程序如何设计、构建和编写文档（1.3），以及如何发现和修正错误（1.4）。它也是本章最后一页 <b>Create 表现任务</b> 的工作内容。</p>`,
    cam: { target: [ST.loop - 2.2, 0.1, 0], az: -6, el: 6, dist: 33 }, lit: 'artifact', look: {}, scene: 'loop',
    fig: "开发过程，一圈一圈",
  },
  {
    kicker: '1.1', title: "计算创新", sub: "以及改进它们的各种视角",
    body: `
      <p class="lede"><b>计算创新</b>包含一个程序，作为其功能不可分割的一部分。</p>
      <p>它可以是<b>实体的</b>，如自动驾驶汽车；<b>非实体的计算软件</b>，如图片编辑软件；或<b>非实体的计算概念</b>，如电子商务。</p>
      <p>创新通过<b>协作</b>得到改进。有效的协作产生的创新，反映了设计它的人的才能和视角的多样性，而<b>多元的视角有助于避免偏差</b>：成员都有同一种经历的团队，往往会为那种经历去构建。</p>
      <p>图中是一个假想的团队，列出了它的应用必须处理的各种情形。${M.PEOPLE[0].name} 一人只想到了 ${M.CASES} 种中的 ${M.ALONE} 种。三位开发者合起来想到 ${M.TEAM} 种。其余的来自<b>咨询用户</b>：${M.CASES} 种中的 ${M.ALL} 种。</p>
      <p>这就是为什么与用户商议和沟通很重要。从潜在用户那里收集的信息，帮助开发者从多元的视角理解程序的目的，并构建出充分吸纳这些视角的程序。</p>`,
    cam: { target: [ST.persp - 0.4, -0.3, 0], az: -8, el: 6, dist: 32 }, lit: 'cases', look: {}, scene: 'persp',
    fig: "视角，叠加起来",
  },
  {
    kicker: '1.1', title: "协同工作", sub: "结对编程、在线工具、人际交往技能",
    body: `
      <p class="lede">小组用常见的协作模式来开发创新。其中之一是<b>结对编程</b>。</p>
      <p>两位程序员共用一台计算机。<b>驾驶员</b>（红色）输入代码；<b>领航员</b>（蓝色）在每行写出时进行审查，抓出错误并往前思考。图进行到一半时，他们交换角色：角色跟着键盘走，而不是跟着人走。他们编写的程序就是下一页的那个。</p>
      <p><b>在线工具</b>支持协作，让程序员无论是否在同一个房间里工作，都能分享想法和文档并对其给出反馈。</p>
      <p>高效的团队会练习<b>人际交往技能</b>，包括但不限于：</p>
      <ul><li><b>沟通</b>：清楚地说明自己在做什么、为什么这样做，并认真倾听；</li>
      <li><b>达成共识</b>：得出整个团队都能支持的决定；</li>
      <li><b>化解冲突</b>：解决关于工作的分歧，同时不损害团队；</li>
      <li><b>协商</b>：权衡不同成员的诉求以达成一致。</li></ul>`,
    cam: { target: [ST.pair, 0.0, 0], az: -10, el: 8, dist: 30 }, lit: 'pair', look: {}, scene: 'pair',
    fig: "驾驶员与领航员",
  },
  {
    kicker: '1.2', title: "程序与代码段", sub: "程序做什么，以及怎么做",
    body: `
      <p class="lede"><b>程序</b>是一组程序语句的集合，由计算机运行时执行某项特定任务。程序常被称为<b>软件</b>。</p>
      ${pre(M.AVG)}
      <p><b>代码段</b>是一组程序语句的集合，是程序的一部分：这里是第 ${M.AVG_SEG[0] + 1}–${M.AVG_SEG[1] + 1} 行的循环（图中的蓝色部分）。</p>
      <p>程序可以<b>概括地</b>描述，说它做什么：“它显示用户输入的三个数的平均值。”也可以<b>更详细地</b>描述，说它做什么以及它的语句怎样做到：“它把 <code>total</code> 设为 0；重复三次，每次读入一个数到 <code>n</code> 并加到 <code>total</code> 上；然后显示 <code>total / 3</code>。”</p>
      <p>程序需要<b>对各种输入</b>和情形都能工作。图中把它运行了两次：</p>
      ${avgTable}
      <p>它的<b>行为</b>是它在执行过程中如何起作用，通常用用户如何与它交互来描述：用户输入三个数，出现一个数。</p>
      <p>每项创新都有一个<b>目的</b>：解决问题，或通过创造性表达追求某种兴趣。理解目的的开发者能更好地开发程序。</p>`,
    cam: { target: [ST.prog - 0.6, 0.1, 0], az: -6, el: 5, dist: 33 }, lit: 'segment', look: {}, scene: 'prog',
    fig: "一个程序，在两组输入上运行",
  },
  {
    kicker: '1.2', title: "输入与输出", sub: "数据进，数据出，形式多样",
    body: `
      <p class="lede"><b>程序输入</b>是发送给计算机、供程序处理的数据。<b>程序输出</b>是从程序发送到某个设备的任何数据。</p>
      <p>二者都有多种形式：<b>触觉</b>（触摸、振动）、<b>听觉</b>（说出的一个词、一个声音）、<b>视觉</b>（摄像头图像、屏幕）或<b>文本</b>。图中依次把每种形式的一个输入送进程序，并让每种形式的一个输出从中送出。</p>
      <p>输入可以来自<b>用户</b>或<b>其他程序</b>；右下角的文本输出送给另一个程序，对它来说就是输入。</p>
      <p>输入通常会影响程序产生的输出。输出通常基于程序的输入<b>或它先前的状态</b>：即它存储的值。这个程序保存着它已收到输入的计数（蓝色），所以对屏幕的同一次触摸，第二次可能产生不同的输出。</p>
      <p>在上一页的平均值程序中，对 <code>INPUT()</code> 的三次调用就是它的输入，<code>DISPLAY</code> 把它的输出送到屏幕。</p>`,
    cam: { target: [ST.io, 0, 0], az: -6, el: 5, dist: 36 }, lit: 'data', look: {}, scene: 'io',
    fig: "输入进，输出出",
  },
  {
    kicker: '1.2', title: "事件", sub: "语句在被触发时运行",
    body: `
      <p class="lede"><b>事件</b>与某个动作相关联，并向程序提供输入数据。</p>
      <p>按下某个键、点击鼠标、程序启动，或发生任何其他影响执行流程的已定义动作时，都会产生事件。</p>
      <p>在<b>事件驱动编程</b>中，程序语句在被触发时才执行，而不是通过顺序的控制流。没有任何东西从顶部开始一行接一行地运行：每个事件运行处理它的过程，然后程序等待下一个事件。</p>
      ${pre(M.EV_LINES)}
      <p>考试参考页没有事件语法，所以这里每个处理程序都是一个过程，事件发生时由一个假想的环境调用它。图中程序启动，按钮被点击三次，按下一个键，然后按钮再被点击一次。显示的值是 ${M.EV_TRACE.at(-1).out.join(', ')}。</p>
      <p><code>count</code> 属于整个程序，所以每次点击的输出都取决于它之前的事件。</p>`,
    cam: { target: [ST.events - 0.2, 0.3, 0], az: -6, el: 5, dist: 34 }, lit: 'event', look: {}, scene: 'events',
    fig: "事件及其处理程序",
  },
  {
    kicker: '1.3', title: "开发过程", sub: "迭代式与增量式",
    body: `
      <p class="lede">开发过程可以是有序且有意的，也可以是探索式的。过程有很多种；大多数都包含<b>调查与反思</b>、<b>设计</b>、<b>原型制作</b>和<b>测试</b>这几个阶段。</p>
      <p><b>迭代式</b>过程要求在整个过程中，根据反馈、测试或反思进行完善和修订。这可能需要回到更早的阶段。在下面一行中，整个程序从第一遍起就已存在，只是粗糙；每一轮反馈（红色）都把它送回去，每个部分都变得更完整。</p>
      <p><b>增量式</b>过程把问题分成较小的部分，并确保每个部分都能工作后，再把它加入整体。在上面一行中，一次构建并测试一个部分，只有它的测试通过后才加入整体。</p>
      <p>两者并非对立。大多数团队两者兼用：一块一块地构建，并随着反馈到来修订每个部分以及整体。</p>`,
    cam: { target: [ST.process - 0.2, 0, 0], az: -6, el: 5, dist: 34 }, lit: 'incremental', look: {}, scene: 'process',
    fig: "增量式与迭代式",
  },
  {
    kicker: '1.3', title: "调查与设计", sub: "需求、规格说明、故事板、模块",
    body: `
      <p class="lede">程序的设计从<b>调查</b>开始，以确定它的<b>需求</b>。</p>
      <p>调查要找出程序的约束，以及将使用它的人的关切和兴趣。可以通过 ${list(M.INVESTIGATE.map(s => `<b>${s}</b>`))} 来进行。</p>
      <p><b>程序需求</b>描述程序如何运行，可能包括对它必须提供的用户交互的描述。程序的<b>规格说明</b>定义它的需求。以一个假想的预订图书馆自习室的应用为例：${M.REQS.map((r, j) => `(${j + 1}) ${r.toLowerCase().replace(/\.$/, '')}`).join('; ')}。</p>
      <p><b>设计阶段</b>概述如何实现规格说明。它可能包括：</p>
      <ul>${M.DESIGN.map(d => `<li>${d}</li>`).join('')}</ul>
      <p>图中画了其中两项：界面的<b>故事板</b>，每一步一个界面，用户的点击带着他们从一个界面到下一个；以及按<b>模块</b>组织的程序，每项需求一个模块。</p>`,
    cam: { target: [ST.design - 1.1, 0.4, 0], az: -6, el: 5, dist: 36 }, lit: 'storyboard', look: {}, scene: 'design',
    fig: "从调查到设计",
  },
  {
    kicker: '1.3', title: "文档", sub: "并注明来自他人的代码",
    body: `
      <p class="lede"><b>程序文档</b>是对代码段、事件、过程或程序的功能，以及它是如何开发出来的书面描述。</p>
      <p><b>注释</b>是写在程序中、供人阅读的一种文档；它们不影响程序如何运行。并非所有编程环境都支持注释，考试参考页也没有注释，所以图中每个过程的文档改放在它旁边。</p>
      ${pre(M.DOC_LINES, { b: [M.DOC_ACK[0], M.DOC_ACK[0] + 1, M.DOC_ACK[0] + 2, M.DOC_ACK[0] + 3] })}
      <p><code>average([${M.DOC_EX.join(', ')}])</code> 返回 ${M.average(M.DOC_EX)}。文档要<b>在整个开发过程中</b>编写：<code>average</code> 的卡片随它的代码一起增长。它有助于开发和维护正确的程序，无论独自还是团队，因为下一位读者（往往是日后的作者本人）能看出每个部分的用途。</p>
      <p>重要的是要<b>注明</b>任何合作开发或来自其他来源的代码段。注明可以写在程序文档中，并应包括<b>出处或原作者的姓名</b>。图中，<code>isEven</code>（蓝色）来自另一个来源，它的卡片上就这样写明了。</p>`,
    cam: { target: [ST.docs - 0.6, 0.6, 0], az: -6, el: 5, dist: 34 }, lit: 'docs', look: {}, scene: 'docs',
    fig: "文档与来源注明",
  },
  {
    kicker: '1.4', title: "语法错误、运行时错误和逻辑错误", sub: "各自何时显现",
    body: `
      <p class="lede">三个程序，每个都应显示 <code>[${M.SCORES.join(', ')}]</code> 中的每个分数；每个程序各有一处错误。</p>
      <p><b>语法错误</b>是程序中不符合编程语言规则的错误。第一个程序的第 ${M.LANES[0].bad + 1} 行缺少右括号。程序根本无法运行：没有任何一行被执行，也不显示任何内容。</p>
      <p><b>运行时错误</b>是程序执行期间发生的错误；各编程语言定义自己的运行时错误。第二个程序在显示之前先给 <code>i</code> 加 1，所以它显示 ${L1.out.join(' and ')}，然后访问 <code>scores[${M.SCORES.length + 1}]</code>。按参考手册，小于 1 或大于列表长度的索引是错误，程序随即终止。</p>
      <p><b>逻辑错误</b>是算法或程序中导致其行为不正确或出乎意料的错误。第三个程序少重复了一次。没有任何东西阻止它：它一直运行到结束，却只显示了 ${M.SCORES.length} 个分数中的 ${L2.out.length} 个。只有把输出与预期输出对照，才能发现这个错误。</p>
      ${pre(M.LANES[2].lines, { r: [M.LANES[2].bad] })}
      <p>改正后，第 3 行是 <code>REPEAT LENGTH(scores) TIMES</code>。</p>`,
    cam: { target: [ST.errors - 0.3, 0.2, 0], az: -4, el: 4, dist: 40 }, lit: 'runtime', look: {}, scene: 'errors',
    fig: "三种错误",
  },
  {
    kicker: '1.4', title: "溢出错误", sub: "超出范围的数",
    body: `
      <p class="lede"><b>溢出错误</b>发生在计算机试图处理超出已定义取值范围的数时。</p>
      <p>许多编程语言用固定的位数存储整数，这限制了取值范围。以一种假想的语言为例，它用 ${M.BITS} 位存储整数：它能容纳的最大值是 ${M.bits(M.BIG)}，也就是 ${M.BIG}。</p>
      <p>图中从 ${M.OV_FROM} 开始往上数。每一步翻转发生变化的位。到 ${M.BIG} 时，加 1 需要多一位（${M.BIG + 1} 是 ${(M.BIG + 1).toString(2)}），而存储只有 ${M.BITS} 位：发生溢出。接下来会怎样取决于语言：有些会报错停止，另一些会保留放得下的位，带着错误的值继续（这里是 0）。</p>
      <p>现实中的语言使用更多位，所以它们的限制要大得多，但依然是限制。考试参考页上的语言则不同：在那里，整数的大小只受计算机内存的限制。</p>`,
    cam: { target: [ST.overflow - 1.0, 0.2, 0], az: -10, el: 8, dist: 24 }, lit: 'overflow', look: {}, scene: 'overflow',
    fig: "4 位存储发生溢出",
  },
  {
    kicker: '1.4', title: "测试", sub: "定义好的输入，预期的输出",
    body: `
      <p class="lede"><b>测试</b>使用预先定义的输入，确保算法或程序产生预期的结果。程序员根据测试结果修改程序。</p>
      <p>假设一家剧院的<b>需求</b>是：${T.child} 岁以下，或 ${T.senior} 岁及以上，票价为 $${T.low}；其他人票价为 $${T.full}。测试人员根据需求来确定要试哪些输入，以及每个输入应得到什么结果。</p>
      ${pre(M.PRICE_LINES, { r: [M.PRICE_BAD] })}
      <p>好的测试输入要能体现<b>不同的预期结果</b>，并且取在输入数据的<b>极值（最小值和最大值）处或略超出极值处</b>，因为错误往往集中在那里：这里是在一个边界两侧的 ${T.child - 1} 和 ${T.child}，另一个边界两侧的 ${T.senior - 1} 和 ${T.senior}，以及最小年龄 0。</p>
      ${testTable}
      <p>对 ${M.FAILS.join(', ')} 的测试未通过：代码写的是 <code>age ≥ ${T.senior - 1}</code>，而需求的意思是 <code>age ≥ ${T.senior}</code>，这是逻辑错误。只测 40 这样的典型年龄，永远发现不了它。</p>`,
    cam: { target: [ST.testing - 0.6, 0.3, 0], az: -5, el: 5, dist: 34 }, lit: 'tests', look: {}, scene: 'testing',
    fig: "price(age) 的测试用例",
  },
  {
    kicker: '1.4', title: "查找并改正错误", sub: "跟踪、可视化、调试、显示输出",
    body: `
      <p class="lede">查找并改正错误的有效方法：<b>测试用例</b>、<b>手动跟踪</b>、<b>可视化</b>、<b>调试器</b>，以及<b>增加额外的输出语句</b>。</p>
      <p><code>findMax</code> 应返回列表中最大的数。用 <code>[${M.MAX_IN.join(', ')}]</code> 测试时，它返回 ${num(M.MAX_RET[0])}，而不是 ${num(M.MAX_WANT)}。为了找出原因，程序员在循环中加入 <code>DISPLAY(max)</code>（蓝色）：这就是一条额外的输出语句。</p>
      ${pre(M.MAX_LINES, { r: [M.MAX_BAD], b: [M.MAX_DEBUG] })}
      <p>对它进行<b>手动跟踪</b>，每个元素一行：</p>
      ${traceTable}
      <p><code>max</code> 始终没有变化：没有任何元素大于 0。<b>调试器</b>通过暂停程序并显示其变量，呈现同样的情况（图中的单元格就是其状态的<b>可视化</b>）。错误在第 ${M.MAX_BAD + 1} 行：<code>max</code> 从 0 开始，比全为负数的列表中的每个元素都大。</p>
      <p>修正方法是 <code>${esc(M.MAX_FIX.trim())}</code>：从列表中的一个元素开始。再次运行，额外的输出显示 ${M.MAX_TR[1].at(-1).out.map(num).join(', ')}，返回的是 ${num(M.MAX_RET[1])}。然后把多加的 <code>DISPLAY</code> 删掉。</p>`,
    cam: { target: [ST.debug - 1.4, 0.4, 0], az: -5, el: 5, dist: 35 }, lit: 'maxout', look: {}, scene: 'debug',
    fig: "调试 findMax",
  },
  {
    kicker: '1.1–1.4', title: "Create 表现任务", sub: "你自己的程序，以及关于它的问题",
    body: `
      <p class="lede"><b>Create 表现任务</b>是把本章所学付诸实践：自选一个程序，运用 1.1–1.4 中的开发过程、文档和测试来完成。</p>
      <p>你要在 <b>AP Digital Portfolio</b> 中提交三样东西：<b>程序代码</b>、程序运行的<b>视频</b>，以及<b>个性化项目参考（PPR）</b>。学校至少会给你 ${M.EXAM.ptHours} 小时的课堂时间来完成。你的程序必须包含某些元素，例如列表和过程。</p>
      <p>考试当天是<b>书面回答</b>：${M.EXAM.wrMin} 分钟，${M.EXAM.wrQs} 道关于你自己 PPR 中代码的题，答题时可以查看 PPR。</p>
      <ul>${M.WR.map(w => `<li>${w.replace(/^(WR [^:]+):/, '<b>$1</b>:')}</li>`).join('')}</ul>
      <p>该任务与书面回答合计占 AP 成绩的 ${M.EXAM.ptShare}；选择题部分（${M.EXAM.mcq} 题，${M.EXAM.mcqMin} 分钟）占其余的 ${M.EXAM.mcqShare}。</p>
      <p>所以本章的问题会回到你自己的程序上：它的目的和功能是什么，输入和输出是什么，你测试了什么、用了哪些输入，你发现并改正了什么错误。</p>`,
    cam: { target: [ST.create - 0.2, 0.2, 0], az: -6, el: 5, dist: 34 }, lit: 'written', look: {}, scene: 'create',
    fig: "先提交，再回答",
  },
];

const lp = s => M.loopAt(M.U(s, 'loop'));
const pg = s => M.progAt(M.U(s, 'prog'));
const ev = s => M.eventsAt(M.U(s, 'events'));
const ov = s => M.overflowAt(M.U(s, 'overflow'));
const dbg = s => M.debugAt(M.U(s, 'debug'));
export const PLATES = {
  phases: { text: `一种常见的开发过程：${list(M.PHASES)}。任何阶段都可能把工作送回到更早的阶段。`, facts: s => [["当前阶段", lp(s).fade > 0.5 ? '—' : M.PHASES[lp(s).phase]], ['lap', `${lp(s).lap + 1} of ${M.LAPS}`]] },
  work: { text: "手头的工作，在各阶段之间推进。测试和反思得到的反馈会让它再走一轮。", facts: s => [['phase', M.PHASES[lp(s).phase]]] },
  artifact: { text: "程序每走一轮就更完整：先是粗糙的原型，再根据测试和反思的发现不断改进。", facts: s => [["已构建的版本", `${Math.floor(lp(s).built + 0.001)} of ${M.LAPS}`]] },
  cases: { text: `一个假设的应用必须处理的 ${M.CASES} 种需求和情形（有人想到后变为蓝色）。`, facts: () => [["一名开发者", `${M.ALONE} of ${M.CASES}`], ["三名开发者", `${M.TEAM} of ${M.CASES}`], ["咨询了用户", `${M.ALL} of ${M.CASES}`]] },
  team: { text: "三名经验各不相同的开发者，以及他们咨询的用户。每个人都补上其他人漏掉的情形：多元的视角有助于避免偏差。", facts: () => M.PEOPLE.map(p => [p.name, `${p.sees.length} cases`]) },
  desk: { text: "一台计算机，一个键盘，由两人共用。", facts: s => [["已写的行数", `${M.pairAt(M.U(s, 'pair')).lines} of ${M.PAIR_LINES.length}`]] },
  pair: { text: "结对编程：驾驶员负责编写，领航员检查每一行并考虑下一步。两人定期交换角色。", facts: s => [["正在驾驶", M.pairAt(M.U(s, 'pair')).swap < 0.5 ? 'A' : 'B']] },
  program: { text: "程序：运行时执行特定任务的一组语句。这个程序显示用户输入的三个数的平均值。", facts: () => [['statements', `${M.AVG.length} lines`]] },
  segment: { text: "代码段：属于程序一部分的语句。这是读取三个输入并保存累计总和的循环。", facts: () => [['lines', `${M.AVG_SEG[0] + 1}–${M.AVG_SEG[1] + 1}`]] },
  vars: { text: "程序运行时的变量：total 是累计的和，n 是刚读入的输入。", facts: s => { const g = pg(s), t = g.k >= 0 ? g.tr[g.k] : null; return [['total', t ? num(t.total) : '—'], ['n', t && t.n !== null ? num(t.n) : '—']]; } },
  avgio: { text: "它的输入由用户键入，由 INPUT() 读取；它的输出显示在屏幕上。", facts: s => { const g = pg(s); return [['inputs', M.AVG_SETS[g.run].map(num).join(', ')], ['output', num(M.AVG_OUT[g.run])]]; } },
  ioprog: { text: "程序接收输入并发出输出。它记录已收到的输入个数：它的输出取决于这个存储的状态，而不只是输入。", facts: s => [['count', `${M.ioAt(M.U(s, 'io')).count}`]] },
  inputs: { text: "输入的形式：触觉、音频、视觉和文本。输入可以来自用户，也可以来自另一个程序。", facts: () => M.INS.map(([f, d]) => [f, d]) },
  outputs: { text: "输出：程序发送给设备的数据，形式相同。", facts: () => M.OUTS.map(([f, d]) => [f, d]) },
  data: { text: "数据的流动：输入送入程序进行处理，输出从程序送到设备。", facts: s => { const k = M.ioAt(M.U(s, 'io')).k; return [['input', `${M.INS[k][0]}: ${M.INS[k][1]}`], ['output', `${M.OUTS[k][0]}: ${M.OUTS[k][1]}`]]; } },
  handlers: { text: "三个过程，每个都在其事件发生时运行，而不是从头按顺序执行：这就是事件驱动编程。", facts: () => Object.entries(M.HANDLERS).map(([e, h]) => [M.EV_NAME[e], M.EV_LINES[h.at].replace('PROCEDURE ', '')]) },
  sources: { text: "产生事件的动作：程序启动、鼠标点击、按键。", facts: () => [["循环中的事件", `${M.EVENTS.length}`]] },
  event: { text: "事件：与某个动作相关联，它向程序提供输入并触发对应的事件处理程序。", facts: s => { const e = ev(s); return [['event', e.k >= 0 ? `${e.k + 1}: ${M.EV_NAME[e.e]}` : '—']]; } },
  evstate: { text: "count（所有事件处理程序共享）和目前已显示的值。", facts: s => { const e = ev(s), c = e.cnt >= 0 ? M.EV_TRACE[e.cnt] : null, t = e.set >= 0 ? M.EV_TRACE[e.set] : null; return [['count', c ? num(c.count) : '—'], ['displayed', t ? t.out.map(num).join(' ') : '—']]; } },
  incremental: { text: "增量式：把问题分成若干部分；每一部分都先做通并经过测试，再并入整体。", facts: s => { const p = M.processAt(M.U(s, 'process')); return [['piece', p.k >= 0 ? M.MODULES[p.k] : '—']]; } },
  iterative: { text: "迭代式：整个程序在每一轮中根据反馈、测试或反思进行改进和修订。", facts: s => { const p = M.processAt(M.U(s, 'process')); return [['pass', p.k >= 0 ? `${p.k + 1} / 4` : '—']]; } },
  feedback: { text: "反馈：测试、用户和反思发现的问题，会把工作送回更早的阶段。", facts: () => [] },
  investigate: { text: "调查：弄清需求、约束，以及将使用该程序的人所关心的问题和兴趣。", facts: () => M.INVESTIGATE.map((m, j) => [`${j + 1}`, m]) },
  spec: { text: "规格说明：它定义需求，需求描述程序必须如何运作以及必须提供哪些交互。", facts: () => M.REQS.map((r, j) => [`R${j + 1}`, r]) },
  storyboard: { text: "故事板：按用户遇到的顺序，逐屏画出的用户界面。", facts: () => M.SCREENS.map((n, j) => [`screen ${j + 1}`, n]) },
  modules: { text: "程序被组织成模块：功能组件，每个需求对应一个。", facts: () => M.MODS.map((n, j) => [`R${j + 1}`, n]) },
  doccode: { text: "两个过程。第一个由团队编写；第二个（蓝色）改编自其他来源。", facts: () => [['lines', `${M.DOC_LINES.length}`]] },
  docs: { text: "文档：每个过程做什么、是怎样开发的，在写代码的同时写下。", facts: () => M.DOCS.map((d, j) => [j ? 'isEven' : 'average', d.split(': ')[1]]) },
  source: { text: "来自其他来源的代码。可以使用；但必须注明，写明出处或原作者。", facts: () => [["注明于", "文档"]] },
  syntax: { text: "语法错误：违反了语言的规则（缺少一个括号）。程序根本无法运行。", facts: () => [['displays', 'nothing']] },
  runtime: { text: "运行时错误：在程序运行时发生。这里列表索引超出了列表末尾，使程序停止。", facts: () => [["停止前已显示的内容", L1.out.join(' ')]] },
  expect: { text: "三个程序本应显示的内容：按顺序显示每个分数。", facts: () => [['scores', M.SCORES.join(', ')]] },
  logic: { text: "逻辑错误：程序运行到结束，但行为不正确。只有与预期输出对比才能发现。", facts: () => [['displays', L2.out.join(' ')], ['expected', M.SCORES.join(' ')]] },
  register: { text: `一个 ${M.BITS} 位的存储空间可以存放 0 到 ${M.BIG} 的整数。蓝色方块表示 1。`, facts: s => { const o = ov(s); return [['value', o.over ? `${M.BIG + 1}（放不下）` : `${o.v}`], ['bits', o.over ? (M.BIG + 1).toString(2) : M.bits(o.v)]]; } },
  overflow: { text: `${M.BIG} + 1 = ${M.BIG + 1}，需要 ${M.BITS + 1} 位：超出了存储空间能容纳的范围。`, facts: () => [['largest', `${M.BIG} = ${M.bits(M.BIG)}`], ['next', `${M.BIG + 1} = ${(M.BIG + 1).toString(2)}`]] },
  pricecode: { text: "被测试的过程。第 3 行在老年边界处有一个逻辑错误。", facts: () => [['written', M.PRICE_LINES[M.PRICE_BAD].trim()], ["应为", M.PRICE_FIX.trim()]] },
  tests: { text: "测试用例：定义好的输入，每个都配有需求所预期的输出。蓝色表示通过；红色表示未通过。", facts: () => [['tests', `${M.TESTS.length}`], ['failing', M.FAILS.join(', ')]] },
  maxcode: { text: "findMax，增加了一条额外的 DISPLAY（蓝色）来观察 max 的变化。第二次运行时，第 3 行已修正。", facts: s => [["第 3 行", (dbg(s).run ? M.MAX_FIX : M.MAX_LINES[M.MAX_BAD]).trim()]] },
  numlist: { text: "测试输入。正在查看的元素为红色。", facts: () => [['numList', `[${M.MAX_IN.map(num).join(', ')}]`], ['largest', num(M.MAX_WANT)]] },
  maxvars: { text: "过程运行时的 num 和 max：调试器在暂停程序时显示的内容。", facts: s => { const d = dbg(s), t = d.k >= 0 ? d.tr[d.k] : null; return [['num', t && t.num !== null ? num(t.num) : '—'], ['max', t ? num(t.max) : '—']]; } },
  maxout: { text: "每个元素之后额外的 DISPLAY(max) 显示的内容：让错误变得可见。", facts: () => [["原样的代码", M.MAX_TR[0].at(-1).out.map(num).join(' ')], ['fixed', M.MAX_TR[1].at(-1).out.map(num).join(' ')]] },
  submit: { text: "Create 表现任务：你的程序代码、程序运行的视频，以及你的个性化项目参考。", facts: () => [["课堂时间", `至少 ${M.EXAM.ptHours} 小时`]] },
  portfolio: { text: "AP Digital Portfolio，提交该任务的地方。", facts: () => [["任务 + 书面回答", `占成绩的 ${M.EXAM.ptShare}`]] },
  written: { text: "课程结束时的书面回答：关于你自己 PPR 中代码的问题，答题时可以查看。", facts: () => [['time', `${M.EXAM.wrMin} minutes`], ['questions', `${M.EXAM.wrQs}`]] },
};
