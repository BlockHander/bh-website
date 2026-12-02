// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and every value comes from model.js (each one compiled and run by javac/java).
import * as M from './model.js';
import { ST } from './world.js';

const pre = lines => `<pre class="code">${lines.map(M.esc).join('\n')}</pre>`;
const c = s => `<code>${M.esc(s)}</code>`;
const ind = (lines, n = 2) => lines.map(l => l ? ' '.repeat(n) + l : l);
const P = M.P, last = a => a[a.length - 1];
const lvSteps = M.LV_TRACE.filter(t => t.line === 5);
const testTable = `<table class="data"><tr><th>调用</th><th>期望值</th><th>返回值</th><th></th></tr>${M.TEST_RES.map(t => `<tr><td>${c(`percent(${t.a}, ${t.b})`)}</td><td>${t.e}</td><td>${t.got}</td><td>${t.pass ? 'pass' : 'fail'}</td></tr>`).join('')}</table>`;
const defTable = `<table class="data"><tr><th>字段</th><th>类型</th><th>默认值</th></tr>${M.LAMP.map(f => `<tr><td>${c(f.n)}</td><td>${c(f.t)}</td><td>${c(f.d)}</td></tr>`).join('')}</table>`;
const bonusSteps = M.SC_TRACE.filter(t => t.line === 5).map(t => t.bonus);

export const PAGES = [
  {
    kicker: "第 3 章", title: "类的创建", sub: "蓝图和由它造出的对象",
    body: `
      <p class="lede"><b>类</b>是一张蓝图：规定每个对象保存哪些数据、能做哪些事。由它造出的每个对象都是这个类的一个<b>实例</b>，各有自己的值。</p>
      <p>下面是一个游戏玩家的小类（本章贯穿始终的例子）。它保存两项数据，即得分和生命数，并有一个构造方法和两个方法：</p>
      ${pre(M.BLUEPRINT)}
      <p>图中依次运行三次构造方法调用：</p>
      ${pre(M.STAMP_CALLS)}
      <p>每个 ${c('new')} 都造出一个独立的对象，各有自己的 ${c('score')} 和 ${c('lives')}。${c(M.STAMP[0].v)}、${c(M.STAMP[1].v)} 和 ${c(M.STAMP[2].v)} 并不保存对象本身，而是各保存一个指向对象的<b>引用</b>（箭头）。一个类，三个对象，三种不同的状态。</p>
      <p>单元 1 和 2 用的是别人写好的类（${c("细绳")}、${c("Math")}）。本章是 AP 计算机科学 A 的单元 3，即<b>类的创建</b>，占选择题得分的 10–18%：先用抽象来设计类（3.1），并考虑程序产生的影响（3.2）；然后动手写类：类的结构（3.3）、构造方法（3.4）、方法（3.5–3.6）、类变量和类方法（3.7）、作用域（3.8）和 ${c('this')}（3.9）。自由回答第 2 题“类的设计”，要求你写出像这样的一个完整的类。</p>
      <p>Java 的类之间还可以相互继承；继承的设计与编写不在 AP 课程范围内，本章不使用它。</p>`,
    cam: { target: [ST.stamp - 0.1, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'objects', look: {}, scene: 'stamp',
    fig: "一个类，三个对象",
  },
  {
    kicker: '3.1', title: "抽象", sub: "做什么，而不是怎么做",
    body: `
      <p class="lede"><b>抽象</b>通过聚焦主要思想来降低复杂度：把与当前问题无关的细节隐藏起来，把相关的细节集中到一起。</p>
      <p><b>数据抽象</b>把一项数据的含义与它的表示方式分开。${c('score')} 是一个数的名字；使用 ${c("Player")} 的代码处理的是“得分”，从不关心它是怎样存储的。数据可以是单个变量，也可以是一组数据，比如类的字段。</p>
      <p><b>过程抽象</b>给一个处理过程起个名字，这样使用方法时只需知道它<i>做什么</i>，不必知道<i>怎么做</i>。调用这个方法的人只需要知道它的签名和返回值：</p>
      ${pre([M.SUM_SIG, '{', ...ind(M.SUM_LOOP), '}'])}
      <p>${c(M.SUM_CALL)} 把 ${c('t')} 设为 ${M.SUM_T}。后来程序员把逐个加 ${M.SUM_ADDS(M.SUM.n)} 个数的循环换成一个公式，无论 ${c('n')} 是多少，都只需同样的三次运算（一次加法、一次乘法和一次除法）：</p>
      ${pre([M.SUM_SIG, '{', ...ind(M.SUM_FORMULA), '}'])}
      <p>${c(`sumTo(${M.SUM.n})`)} 仍然返回 ${M.sumFormula(M.SUM.n)}。因为方法的签名和它的功能都没变，所以内部实现可以更换（更快、更高效、更省存储），而<b>无需告知方法的使用者</b>：任何地方的调用都不用改。图中把方法盖子合上，换掉方法体，两个版本各运行一遍。</p>`,
    cam: { target: [ST.abstr - 0.4, 0.1, 0], az: -8, el: 6, dist: 28 }, lit: 'blackbox', look: {}, scene: 'abstr',
    fig: "一个签名，两种方法体",
  },
  {
    kicker: '3.1', title: "设计一个类", sub: "先定属性和行为，再写代码",
    body: `
      <p class="lede">写类之前先设计它：它的<b>属性</b>（数据）和它的<b>行为</b>（方法）。设计可以用自然语言写出，也可以画成图。</p>
      <p>用自然语言来说：<i>一个玩家有得分、生命数和在棋盘上的位置；所有玩家共享一个已创建玩家数的计数。玩家可以报告自己的得分、获得分数，也可以玩一个回合：掷骰子、移动，并检查是否获胜。</i>图中的示意图说的是同一件事，列出了每一个属性和行为。</p>
      <p><b>属性</b>是在类中定义的数据抽象，位于任何方法或构造方法之外。<b>实例变量</b>是值对每个实例都独有的属性（每个玩家自己的 ${c('score')}）。<b>类变量</b>是所有实例共享的属性（唯一的 ${c('count')}，3.7）。</p>
      <p><b>方法分解</b>把较大的行为拆成较小的行为，每个行为一个方法：</p>
      ${pre([...M.PLAYROUND, '', ...M.HELPERS])}
      <p>每一段都很短并有名字，还可以重复使用：其他任何要移动玩家的地方都调用 ${c('move')}，而不是重复它的代码。过程抽象还能把多个行为的共同部分提取出来，做到泛化，而不是重复写代码。复用能控制复杂度。</p>
      <p><b>参数让方法更通用</b>。${c('addPoints(int pts)')} 可以加任意多的分数；没有参数的话，你就需要 ${c('addTen()')}、${c('addFifty()')} 等等。一个方法就能应对各种实参。</p>`,
    cam: { target: [ST.design + 0.1, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'decomp', look: {}, scene: 'design',
    fig: "一份设计，和被分解的行为",
  },
  {
    kicker: '3.2', title: "程序设计的影响", sub: "可靠性、影响和法律",
    body: `
      <p class="lede"><b>系统可靠性</b>是指程序在规定条件下按预期完成任务而不出故障。程序员通过在各种条件下测试程序，让它尽可能可靠。</p>
      <p>这个方法本应给出部分占整体的百分比（规定条件：${c('whole')} 大于 0）：</p>
      ${pre([M.PCT_SIG, '{', '  ' + M.PCT_BUG, '}'])}
      ${testTable}
      <p>前 ${M.TEST_RES.findIndex(t => !t.pass)} 个测试通过了，测试者若到此为止，就会认为大功告成。其余的失败了：${c("part / whole")} 是整数除法，只要部分小于整体，结果就是 0。${M.TESTS.length} 个测试中有 ${M.TESTS_FAILED} 个失败。先乘后除，即 ${c(M.PCT_FIX)}，则 ${M.TESTS.length} 个测试全部通过。</p>
      <p>程序对<b>社会、经济和文化</b>都有影响，有益的，也有有害的。为满足某种需求或解决某个问题而编写的程序，可能在预期用途之外产生<b>意想不到的有害影响</b>：比如一个假想的路线规划应用，本意是帮驾驶员节省时间，却把大量车流引到安静的居民街道上。</p>
      <p><b>法律问题与知识产权</b>：程序员常常复用别人以<b>开源</b>方式发布的代码，这些代码（在其许可证条款下）可以免费使用。没有以开源方式发布的代码归所有者所有：要放进自己的程序，须先获得所有者的<b>许可</b>，通常还要购买。</p>`,
    cam: { target: [ST.impact, -0.2, 0], az: -6, el: 6, dist: 28 }, lit: 'tests', look: {}, scene: 'impact',
    fig: "在各种条件下测试",
  },
  {
    kicker: '3.3', title: "类的结构", sub: "public、private 和封装",
    body: `
      <p class="lede"><b>数据封装</b>把类的实现细节对其他类隐藏起来。关键字 ${c('public')} 和 ${c('private')} 规定谁可以访问一个类、它的数据、它的构造方法和它的方法。</p>
      <p>${c('private')} 把访问限制在声明它的类之内；${c('public')} 则允许类之外的代码访问。在本课程中，<b>类总是 ${c('public')}</b>，用关键字 ${c('class')} 声明，<b>构造方法总是 ${c('public')}</b>。</p>
      <p><b>实例变量</b>属于对象：每个对象各有一份。要封装它们，就把访问限制在类的内部：除非类的规格说明另有规定，否则把它们声明为 ${c('private')}。</p>
      <p>方法两种都可以。${c('public')} 方法可以在类的内部或外部调用；${c('private')} 方法（如上一页的 ${c('rollDie')}）只能在类的内部调用。</p>
      <p>图中，另一个类中的代码尝试用两种方式进入：</p>
      ${pre(M.ANAT_CALLS)}
      <p>第二行无法编译：<i>${M.ANAT_ERR}</i>。第三行通过 public 方法进入，这是墙上的一道门，${c('score')} 变成了 ${P.s + M.ANAT.add}。只有 ${c("Player")} 自己的方法才会碰它的字段，所以它可以检查或改变字段的保存方式，而不会破坏任何其他类。</p>`,
    cam: { target: [ST.anatomy - 0.1, 0.4, 0], az: -10, el: 8, dist: 28 }, lit: 'doors', look: {}, scene: 'anatomy',
    fig: "private 字段，public 的门",
  },
  {
    kicker: '3.4', title: "构造方法", sub: "设置对象的初始状态",
    body: `
      <p class="lede">对象的<b>状态</b>是它在某一时刻的属性及其值，由它的实例变量定义。玩家<i>有</i>得分，<i>有</i>生命数：这是一种<b>has-a</b>（拥有）关系。</p>
      <p><b>构造方法</b>设置对象的初始状态，其中应当为每个实例变量给出起始值。它与类同名，没有返回类型：</p>
      ${pre(M.CTOR)}
      <p>${c(M.CTOR_CALL)} 运行时，图中会展示每一步：</p>
      <ol><li>${c('new')} 为新的 ${c("Player")} 对象分配内存（它的字段起初为 0）。</li>
      <li>构造方法的参数接收实参：${c('s')} 是 ${P.s}，${c('l')} 是 ${P.l}。</li>
      <li>方法体把它们复制到字段中：${c('score')} 变成 ${P.s}，${c('lives')} 变成 ${P.l}。</li>
      <li>参数消失，指向新对象的引用被返回并存入 ${c('p')}。</li></ol>
      <p>构造方法如果有参数，参数就提供用来初始化实例变量的数据。</p>`,
    cam: { target: [ST.ctor - 0.2, 0.6, 0], az: -8, el: 5, dist: 28 }, lit: 'cobj', look: {}, scene: 'ctor',
    fig: "new Player(40, 3)，逐步执行",
  },
  {
    kicker: '3.4', title: "默认构造方法", sub: "没有写构造方法时",
    body: `
      <p class="lede">如果一个类完全没有构造方法，Java 会提供一个不带参数的构造方法，即<b>默认构造方法</b>，并且每个实例变量都取其类型的<b>默认值</b>。</p>
      ${pre([...M.LAMP_CLASS, '', M.LAMP_CALL])}
      ${defTable}
      <p>数值从零开始，布尔值为 ${c('false')}，所有引用类型（${c("细绳")} 或任何类）为 ${c('null')}：${c('m.room')} 还没有引用任何对象。</p>
      <p>只有类中没有构造方法时，Java 才会提供默认构造方法。${c("Player")} 有自己的构造方法，所以 ${c(M.NO_DEFAULT.code)} 无法编译（<i>${M.NO_DEFAULT.err}</i>）。</p>`,
    cam: { target: [ST.defaults - 0.2, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'lamp', look: {}, scene: 'defaults',
    fig: "默认值",
  },
  {
    kicker: '3.5', title: "有返回值的方法", sub: "void 与非 void",
    body: `
      <p class="lede"><b>void</b> 方法不返回值：它的方法头在方法名前写 ${c('void')}。<b>非 void</b> 方法返回一个值：它的方法头用返回类型取代 ${c('void')}。</p>
      <p>在非 void 方法中，先计算一个与返回类型兼容的 ${c('return')} 表达式，再返回这个值：这是<b>按值返回</b>。</p>
      ${pre(M.LEVEL)}
      <p>${c('return')} 关键字把控制流送回方法（或构造方法）被调用的地方。选择语句或迭代语句中的 ${c('return')} 会终止该语句，并立即退出方法。来跟踪 ${c(M.LEVEL_CALL)}：</p>
      <ul>${lvSteps.map(t => `<li>${c('level')} 是 ${t.level}：${M.LV.points} &lt; ${t.level * M.LV.step} 为 ${t.test}${t.test ? `，所以 ${c("return level;")} 返回 ${t.level}` : ''}。</li>`).join('')}</ul>
      <p>${c('lv')} 是 ${M.LV_RET}。循环不会再检查它的条件，${c(`return ${M.LV.top};`)} 在这次调用中不会运行。</p>
      <p>放在 ${c('return')} 之后、按顺序排列的代码永远不会执行。Java 拒绝编译同一代码块中紧跟在 ${c('return')} 之后的语句（<i>${M.UNREACH.err}</i>）：</p>
      ${pre(M.UNREACH.code)}`,
    cam: { target: [ST.ret - 0.2, 0.6, 0], az: -8, el: 5, dist: 28 }, lit: 'lret', look: {}, scene: 'ret',
    fig: "return，跳出循环",
  },
  {
    kicker: '3.5', title: "访问器和修改器", sub: "读取字段，修改字段",
    body: `
      <p class="lede"><b>访问器</b>方法让其他类的对象获得实例变量或类变量的值的一个副本。它是非 void 的。</p>
      <p><b>修改器</b>方法改变实例变量或类变量的值。它通常是 void 的。</p>
      ${pre(["public int getScore()", '{', "  return score;", '}', '', "public void addPoints(int pts)", '{', "  score += pts;", '}', '', "public void loseLife()", '{', '  lives--;', '}'])}
      <p>图中运行的是：</p>
      ${pre(M.AM_CALLS)}
      <p>${c(`addPoints(${M.AM.add})`)} 是修改器：${c('score')} 从 ${M.AM_TRACE[0].score} 变成 ${M.AM_TRACE[1].score}。${c('getScore()')} 是访问器：${c('s')} 得到一个副本 ${M.AM_TRACE[2].s}，之后再改变 ${c('s')} 不会影响对象。${c('loseLife()')} 是修改器：${c('lives')} 从 ${M.AM_TRACE[2].lives} 变成 ${M.AM_TRACE[3].lives}。</p>
      <p>private 字段加上访问器和修改器，就是封装在起作用：其他类只能按类允许的方式读取和改变玩家（${c('lives')} 只能通过 ${c('loseLife()')} 一次减少一个）。</p>`,
    cam: { target: [ST.accmut - 0.2, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'amobj', look: {}, scene: 'accmut',
    fig: "一个修改器，一个访问器，一个修改器",
  },
  {
    kicker: '3.5', title: "基本类型参数", sub: "参数得到的是副本",
    body: `
      <p class="lede">带参数的方法通过参数接收值，并用这些值完成任务。当实参是基本类型的值时，参数用该值的一个<b>副本</b>来初始化。</p>
      <p>假设 ${c('addPoints')} 这样写，在末尾重置了它的参数：</p>
      ${pre(M.PR_METHOD)}
      ${pre(M.PR_CALLS)}
      <p>调用把 ${c('bonus')} 中的 ${M.PR.bonus} 复制到 ${c('pts')} 中。${c("score += pts;")} 让得分变成 ${M.PR_SCORE}。${c("pts = 0;")} 只改变副本：<b>对参数的修改不会影响实参</b>。方法返回时，${c('pts')} 就消失了，最后一行输出 ${M.PR_PRINT}。</p>`,
    cam: { target: [ST.prim - 0.2, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'pframe', look: {}, scene: 'prim',
    fig: "值的副本",
  },
  {
    kicker: '3.6', title: "传递引用", sub: "指向同一个对象的第二条箭头",
    body: `
      <p class="lede">当实参是对象引用时，参数用<b>该引用的一个副本</b>来初始化。并不会产生对象的新的独立副本：参数和实参引用的是同一个对象。</p>
      <p>如果这个对象是可变的，方法就可以通过引用来改变它的状态。在类 ${c("Coach")} 中：</p>
      ${pre(M.REF_METHOD)}
      ${pre(["Coach coach = new Coach();", ...M.REF_CALLS])}
      <ul><li>调用把 ${c('p')} 的引用复制到 ${c('q')}：两条箭头，一个对象。</li>
      <li>${c(`q.addPoints(${M.REF.add});`)} 改变了那个对象。${c('p')} 能看到这一变化：它的得分现在是 ${M.REF_PRINT}。</li>
      <li>${c(`q = new Player(${M.REF.s2}, ${M.REF.l2});`)} 只把 ${c('q')} 的箭头移到了一个新对象上。${c('p')} 不受影响。</li>
      <li>${c(`q.addPoints(${M.REF.add2});`)} 改变的是新对象（得分 ${M.REF_B}），而不是 ${c('p')} 的。</li>
      <li>${c('train')} 返回后，${c('q')} 消失，不再有任何东西引用第二个玩家。程序输出 ${M.REF_PRINT}。</li></ul>
      <p>通过参数改变对象，调用者看得到；给参数重新赋值，调用者看不到。除非规格说明要求，否则最好不要修改作为参数传入的可变对象。</p>`,
    cam: { target: [ST.ref - 0.2, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'rframe', look: {}, scene: 'ref',
    fig: "两条箭头，一个对象",
  },
  {
    kicker: '3.6', title: "返回引用", sub: "以及复制传入的内容",
    body: `
      <p class="lede">当方法的返回表达式的值是对象引用时，返回的是这个<b>引用</b>，而不是指向对象新副本的引用。</p>
      ${pre(M.TEAM)}
      ${pre(M.RR_CALLS)}
      <p>${c('t.getCaptain()')} 返回 ${c('captain')} 中保存的引用，所以 ${c('c')} 引用的就是球队自己的队长。${c(`c.addPoints(${M.RR.add});`)} 改变的正是这一个玩家，最后一行输出 ${M.RR_PRINT}。</p>
      <p>传入的内容也要同样小心（3.4）。当<b>构造方法的参数是可变对象</b>时，实例变量应当用它的一个<b>副本</b>来初始化，这样它就不会保存调用者那个对象的引用，类的方法也就无法改变原对象。已知 ${c("Player")} 中有访问器 ${c('getLives')}：</p>
      ${pre(M.TEAM_COPY)}
      <p>只有当参数与方法所在的类是同一类型时，方法才能使用该参数对象的 private 字段和方法。在 ${c("Player")} 内部，下面的代码可以编译：</p>
      ${pre(M.BEATS)}
      <p>在 ${c("Team")} 内部，${c("return captain.score;")} 则不行（<i>${M.PEEK.err}</i>）：${c("Team")} 必须调用 ${c('captain.getScore()')}。</p>`,
    cam: { target: [ST.retref - 0.2, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'captain', look: {}, scene: 'retref',
    fig: "被返回的引用",
  },
  {
    kicker: '3.7', title: "类变量", sub: "static：只有一份，共享",
    body: `
      <p class="lede"><b>类变量</b>属于类：该类的所有对象共享<b>同一份</b>。声明时在类型前加关键字 ${c('static')}。</p>
      ${pre(M.COUNT_CLASS)}
      <p>每个对象有自己的 ${c('score')} 和 ${c('lives')}，但 ${c('count')} 只有一个，保存在类上。每次调用构造方法都让它加 1，所以图中三次调用之后，它是 ${M.countAfter(M.STAMP.length)}。</p>
      ${pre(M.STAMP_CALLS)}
      <p>${c('public')} 类变量要在类的外部用<b>类名</b>加点运算符来访问，因为它属于类，不属于任何对象。声明为 ${c('final')} 的变量不能被修改：</p>
      ${pre([`public static final int ${M.COUNT_FINAL.name} = ${M.COUNT_FINAL.v};`])}
      <p>任何类都可以读取 ${c(`Player.${M.COUNT_FINAL.name}`)}（它是 ${M.COUNT_FINAL.v}）；没有任何代码能改变它。${c('count')} 是 private 的，所以其他类要通过类方法来读取它（下一页）。</p>`,
    cam: { target: [ST.statv - 0.1, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'countcell', look: {}, scene: 'statv',
    fig: "所有 Player 共用一个计数",
  },
  {
    kicker: '3.7', title: "类方法", sub: "static 方法，及它能访问什么",
    body: `
      <p class="lede"><b>类方法</b>（声明为 ${c('static')}）也属于类，用类名来调用：${c('Player.getCount()')} 返回 ${M.countAfter(M.STAMP.length)}。</p>
      ${pre(M.STATM)}
      <p>类方法<b>可以</b>访问和改变类变量，也可以调用其他类方法：${c('getCount')} 返回 ${c('count')}。</p>
      <p>类方法<b>不能</b>访问或改变实例变量，也不能调用实例方法，除非通过参数传给它该类的一个实例。${c('reset')} 无法编译（<i>${M.STATM_ERR}</i>）：有三个 ${c('score')}，而类方法自己没有对象来指明是哪一个。</p>
      <p>${c('doubled')} 得到了一个实例：它通过 ${c('q')} 对那个玩家调用 ${c('getScore()')}。${c(`Player.doubled(${M.STAMP[1].v})`)} 返回 2 × ${M.STAMP[1].s} = ${M.STATM_DOUBLED}。</p>`,
    cam: { target: [ST.statm - 0.1, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'smreach', look: {}, scene: 'statm',
    fig: "类方法能访问什么",
  },
  {
    kicker: '3.8', title: "作用域", sub: "变量在哪里可以使用",
    body: `
      <p class="lede"><b>局部变量</b>声明在代码块的头部或主体中，只能在声明它的代码块内使用。</p>
      <p>构造方法和方法也是代码块，所以它们的<b>参数也是局部变量</b>：只能在该构造方法或方法内部使用。局部变量不能声明为 ${c('public')} 或 ${c('private')}。</p>
      ${pre(M.BONUS)}
      <p>图中对得分为 ${P.s} 的玩家运行 ${c(M.SC_CALL)}：</p>
      <ul><li>${c('level')}（参数）在调用开始时出现，其值为 ${M.SC.level}。</li>
      <li>${c('bonus')} 在声明处出现，一直存在到方法结束。</li>
      <li>${c('k')} 声明在 ${c('for')} 的头部，只存在于循环中。${c('bonus')} 变成 ${bonusSteps.join(', then ')}；随后 ${c(`k <= level`)} 为假，${c('k')} 消失。循环之后的 ${c(M.K_AFTER.line)} 无法编译（<i>${M.K_AFTER.err}</i>）。</li>
      <li>${c("score += bonus;")} 使得分变成 ${M.SC_SCORE}。方法结束时，${c('level')} 和 ${c('bonus')} 消失；字段 ${c('score')} 是对象的一部分，依然存在。</li></ul>`,
    cam: { target: [ST.scope - 0.1, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'sframe', look: {}, scene: 'scope',
    fig: "局部变量，只在所在代码块运行期间存在",
  },
  {
    kicker: '3.8', title: "遮蔽", sub: "与字段同名的参数",
    body: `
      <p class="lede">当局部变量或参数与实例变量同名时，在该方法或构造方法内部，这个名字指的是<b>局部变量</b>，而不是实例变量。</p>
      <p>构造方法的参数用字段的名字来命名，读起来很顺，但是：</p>
      ${pre(M.SHADOW)}
      ${pre(M.SH_CALLS)}
      <p>在构造方法内部，${c('score')} 指的是参数。${c("score = score;")} 把参数赋给它自己；字段从未被设置，保持默认值。程序输出 ${M.SH_PRINT[0]}。</p>
      <p>它能正常编译，没有任何提示：这个错误只有在程序运行时才会显现。下一页来修正它。</p>`,
    cam: { target: [ST.shadow + 0.3, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'shframe', look: { fix: 0 }, scene: 'shadow',
    fig: "score = score;",
  },
  {
    kicker: '3.9', title: "this 关键字", sub: "指向当前对象的引用",
    body: `
      <p class="lede">在实例方法或构造方法内部，关键字 <b>${c('this')}</b> 是一个特殊变量，保存着指向<b>当前对象</b>的引用：即正在调用其方法或构造方法的那个对象。</p>
      ${pre(M.THIS)}
      <p>${c('this.score')} 是正在构造的对象的字段；单独的 ${c('score')} 仍然是参数。现在字段得到的是 ${P.s} 和 ${P.l}，程序输出 ${M.SH_PRINT[1]}。图中，${c('this')} 是一条从调用内部指向对象本身的箭头。</p>
      <p>${c('this')} 还可以把当前对象作为实参传出去。${c("Player")} 可以把自己交给教练（3.6 页）：</p>
      ${pre(M.ASK)}
      <p>${c("p.askCoach(new Coach())")} 训练 ${c('p')} 自己：它的得分变成 ${M.REF_PRINT}。</p>
      <p><b>类方法没有 ${c('this')}</b>：它们不是在对象上调用的。在类方法中使用它无法编译（<i>${M.STATIC_THIS.err}</i>）。</p>`,
    cam: { target: [ST.shadow + 0.3, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'shobj', look: { fix: 1 }, scene: 'shadow',
    fig: "this.score = score;",
  },
];

// breakdowns: one per assembly; facts are live where the figure moves
const stamp = s => M.stampAt(M.U(s, 'stamp'));
export const PLATES = {
  blueprint: { text: "类：一张蓝图，写明每个 Player 保存的数据（score、lives）、设置它们的构造方法，以及使用它们的方法。它自己没有任何得分。", facts: () => [['fields', "score、lives"], ['constructor', 'Player(int s, int l)'], ['methods', "getScore、addPoints"]] },
  objects: { text: "每个 new 造出一个独立的对象：有各自的 score 和 lives，由构造方法根据实参设置。", facts: s => { const k = stamp(s).k; return M.STAMP.map((o, i) => [o.v, i <= k ? `score ${o.s}，lives ${o.l}` : '—']); } },
  refs: { text: "类类型的变量保存的是指向对象的引用（箭头），而不是对象本身。", facts: () => M.STAMP.map(o => [o.v, `→ 由 new Player(${o.s}, ${o.l}) 造出的 Player`]) },
  blackbox: { text: "从外部看方法：它的签名和它的功能。方法体可以更换，而调用者无需任何改动。", facts: s => { const a = M.abstrAt(M.U(s, 'abstr')); return [['signature', M.SUM_SIG], ["当前方法体", a.body ? 'formula' : 'loop'], [`sumTo(${M.SUM.n})`, String(M.SUM_T)]]; } },
  callsite: { text: "调用：实参传入，值传回。调用者从不知道它是怎么做的。", facts: () => [['call', M.SUM_CALL], ['t', String(M.SUM_T)]] },
  diagram: { text: "设计：在写任何代码之前，列出类的每个属性和每个行为。", facts: () => [['attributes', String(M.DIAGRAM.attrs.length)], ['behaviors', String(M.DIAGRAM.behaviors.length)]] },
  decomp: { text: "方法分解：playRound 由三个更小的方法构成，每个方法只做一件事。", facts: s => { const k = M.designAt(M.U(s, 'design')).k; return [["playRound 调用", M.PARTS.join(', ')], ['now', k >= 0 ? M.PARTS[k] : '—']]; } },
  pct: { text: "被测试的方法。part / whole 是整数除法：只要 part 小于 whole，结果就是 0。", facts: () => [['bug', M.PCT_BUG], ['fix', M.PCT_FIX]] },
  tests: { text: "在各种条件下测试。典型的测试通过了；部分小于整体的测试发现了这个程序错误。", facts: s => { const t = M.impactAt(M.U(s, 'impact')); const r = M.TEST_RES[Math.max(t.k, 0)]; return [['test', `percent(${r.a}, ${r.b})`], ['expected', String(r.e)], ['returned', String(r.got)], ["全部失败于", `${M.TESTS_FAILED} of ${M.TESTS.length}`]]; } },
  shell: { text: "对象的字段是 private 的：只有 Player 类内部的代码才能使用它们。", facts: s => [['score', String(M.anatAt(M.U(s, 'anatomy')).done > 0.5 ? P.s + M.ANAT.add : P.s)], ['lives', String(P.l)]] },
  doors: { text: "public 方法就是门：另一个类只能通过它们访问字段。", facts: () => [['public', 'getScore(), addPoints(int pts)'], ['private', "score、lives"]] },
  caller: { text: "另一个类中的代码。p.score 在编译时被拒绝；p.addPoints 被允许。", facts: () => [["p.score += 10", "无法编译"], [`p.addPoints(${M.ANAT.add})`, `score ${P.s + M.ANAT.add}`]] },
  cobj: { text: "new 为对象分配的内存。它的字段起初为默认值；构造方法体再设置它们。", facts: s => { const c = M.ctorAt(M.U(s, 'ctor')); return [['score', String(c.s > 0.98 ? P.s : 0)], ['lives', String(c.l > 0.98 ? P.l : 0)]]; } },
  cframe: { text: "构造方法的参数：保存实参的局部变量，只在构造方法运行期间存在。", facts: () => [['s', String(P.s)], ['l', String(P.l)]] },
  cvar: { text: "p 接收构造方法调用返回的引用。", facts: s => [['p', M.ctorAt(M.U(s, 'ctor')).ref > 0.5 ? "→ 新的 Player" : "尚未设置"]] },
  lamp: { text: "没有写构造方法，所以这个对象是由 Java 的默认构造方法造出的：每个字段都取其类型的默认值。", facts: () => M.LAMP.map(f => [`${f.t} ${f.n}`, f.d]) },
  lvar: { text: "m 引用新的 Lamp。", facts: () => [['m', "→ Lamp"]] },
  lframe: { text: "调用的参数和局部变量，随跟踪逐步变化。", facts: s => { const r = M.retAt(M.U(s, 'ret')), t = r.k >= 0 ? M.LV_TRACE[r.k] : null; return [['points', String(M.LV.points)], ['level', t ? String(t.level) : '—'], ['line', t ? M.LEVEL[t.line].trim() : '—']]; } },
  lret: { text: "return 把值送回调用处，并离开方法，连循环一起退出。", facts: () => [['returned', String(M.LV_RET)], ["循环检查次数", String(M.LV_TRACE.filter(t => t.line === 3).length)]] },
  amobj: { text: "对象：它的字段只能通过它的修改器改变。", facts: s => { const a = M.accmutAt(M.U(s, 'accmut')), t = M.amNow(a); return [['score', String(t.score)], ['lives', String(t.lives)]]; } },
  amvars: { text: "p 保存的是引用；s 保存的是得分的副本，是它自己的一个 int。", facts: () => [['s', String(M.AM_TRACE[2].s)]] },
  pobj: { text: "对象的 score 加上这些分数。", facts: () => [["之后的 score", String(M.PR_SCORE)]] },
  pcaller: { text: "调用者的 bonus：方法得到的是它的值的副本，所以它没有变。", facts: () => [['bonus', String(M.PR.bonus)], ['printed', String(M.PR_PRINT)]] },
  pframe: { text: "pts：bonus 的值的副本。把它设为 0 不会改变方法之外的任何东西。", facts: s => { const r = M.primAt(M.U(s, 'prim')); return [['pts', r.k >= 4 ? '0' : r.k >= 2 ? String(M.PR.bonus) : '—']]; } },
  rA: { text: "p 的 Player。通过 q 改变，所以 p 看到了变化。", facts: () => [['score', `${P.s} → ${M.REF_PRINT}`]] },
  rB: { text: "在 train 内部造出的 Player。只有 q 引用它；train 返回后，就没有任何东西引用它了。", facts: () => [['score', `${M.REF.s2} → ${M.REF_B}`]] },
  rp: { text: "p：它的箭头从不移动。", facts: () => [['printed', String(M.REF_PRINT)]] },
  rframe: { text: "q：p 的引用的副本。给 q 重新赋值只会移动 q 的箭头。", facts: s => { const r = M.refAt(M.U(s, 'ref')); return [["q 引用", r.k >= 3 ? "新的 Player" : r.k >= 1 ? "p 的 Player" : '—']]; } },
  team: { text: "Team：它的 captain 字段保存着指向 Player 的引用。", facts: () => [['captain', "→ 一个 Player"]] },
  captain: { text: "同一个 Player，有两种方式到达：通过 t 的 captain，和通过 c。通过任何一种方式所做的改变，都是对它的改变。", facts: s => { const r = M.retrefAt(M.U(s, 'retref')); return [['score', String(r.k >= 2 ? M.RR_PRINT : M.RR.s)]]; } },
  rvars: { text: "t 引用球队；c 得到 getCaptain 返回的引用。", facts: () => [['printed', String(M.RR_PRINT)]] },
  classplate: { text: "这个类，以及它唯一的类变量 count。", facts: () => [['declaration', "private static int count = 0;"]] },
  countcell: { text: "count：只有一份，属于类。每次调用构造方法都加 1。", facts: s => { const st = M.statvAt(M.U(s, 'statv')); return [["已创建对象", String(st.k < 0 ? 0 : st.k + (st.p > 0.5 ? 1 : 0))]]; } },
  sobjs: { text: "每个对象都有自己的实例变量，但没有一个对象有自己的 count。", facts: () => M.STAMP.map(o => [o.v, `score ${o.s}，lives ${o.l}`]) },
  smclass: { text: "类：它的类变量 count 和它的类方法。", facts: () => [['count', String(M.countAfter(M.STAMP.length))]] },
  smobjs: { text: "三个对象，三个 score。类方法没有参数就无法说明是哪一个。", facts: () => M.STAMP.map(o => [o.v, `score ${o.s}`]) },
  smreach: { text: "类方法能访问什么：可以直接访问类变量和类方法；实例变量和实例方法只能通过参数访问。", facts: s => { const k = M.statmAt(M.U(s, 'statm')).k; return [['now', ["getCount：count", "reset：被拒绝", `doubled(${M.STAMP[1].v}): ${M.STATM_DOUBLED}`][Math.max(k, 0)]]]; } },
  sobj: { text: "对象：score 是字段，所以它在调用结束后依然存在。", facts: () => [['score', `${P.s} → ${M.SC_SCORE}`]] },
  sframe: { text: "调用的局部变量。level 和 bonus 在整个方法中存在；k 只在 for 循环内存在。", facts: s => { const r = M.scopeAt(M.U(s, 'scope')), t = r.k >= 0 ? M.SC_TRACE[r.k] : null; return [['level', t && t.level !== undefined ? String(t.level) : '—'], ['bonus', t && t.bonus !== undefined ? String(t.bonus) : '—'], ['k', t && t.k !== undefined ? String(t.k) : '—']]; } },
  shobj: { text: "正在构造的对象：只有构造方法写出字段的名字，字段才会被设置。", facts: (s, look) => [['printed', `${M.SH_PRINT[0]} 用 score = score; ${M.SH_PRINT[1]} 用 this.score = score;`]] },
  shframe: { text: "参数 score 和 lives 遮蔽了字段；this 是指向正在构造的对象的引用。", facts: () => [['score', String(P.s)], ['lives', String(P.l)]] },
  shvar: { text: "p 得到指向新 Player 的引用。", facts: () => [['p', "→ 新的 Player"]] },
};
