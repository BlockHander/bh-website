// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const G1 = M.G1, D = M.DJ.dist, path = M.pathTo(M.DJ.prev, 'F');
const deg = v => M.ADJ1[v].length, degSum = G1.names.reduce((s, v) => s + deg(v), 0);
const w = (G, u, v) => G.E.find(([a, b]) => (a === u && b === v) || (!G.directed && a === v && b === u))[2];
const sptW = G1.names.filter(v => M.DJ.prev[v]).reduce((s, v) => s + w(G1, M.DJ.prev[v], v), 0);
const times = v => `${M.DF.start[v]}/${M.DF.finish[v]}`;
const skipped = M.MST.log.filter(l => !l.take);
const firstSkip = skipped[0];

export const PAGES = [
  {
    kicker: "第 6 章", title: "图算法", sub: "顶点、边，以及它们之间的路径",
    body: `
      <p class="lede"><b>图</b>是由<b>边</b>连接起来的一组<b>顶点</b>。城市与道路，网页与链接，人与友谊，任务与它们必须执行的顺序：凡是由事物及其之间的联系组成的东西，都是图，而同样的几个算法就能回答关于它们所有的问题。</p>
      <p>图中是一张<b>带权</b>图：每条边都有一个长度。<b>Dijkstra 算法</b>求出从 ${M.SRC} 到每个顶点的最短路线。直接的边 ${M.SRC}–B 代价为 ${w(G1, 'A', 'B')}，但 ${M.SRC}–C–B 代价为 ${w(G1, 'A', 'C')} + ${w(G1, 'B', 'C')} = ${D.B}；到 F 的最短路线是 ${path.join(' → ')}，长度 ${D.F}。</p>
      <p>我们用 <b>V</b> 表示顶点数，用 <b>E</b> 表示边数（这里 V = ${G1.names.length}，E = ${G1.E.length}）。图算法的代价要同时用这两个量来衡量：最好的算法运行时间为 Θ(V + E)，也就是仅仅读入这张图所需的时间。</p>
      <p>本章依次讲图的存储（6.1），广度优先和深度优先的遍历（6.2–6.3），任务排序（6.4），有负权和无负权时的最短路径（6.5–6.6），以及用尽可能小的代价把所有顶点连起来（6.7）。</p>`,
    cam: cam([ST.cover - 0.4, -0.2, 0], 25), lit: 'cvGraph', look: { p: 0 }, scene: 'cover',
    fig: "带权图中的最短路径",
  },
  {
    kicker: '6.1', title: "存储一张图", sub: "邻接表与邻接矩阵",
    body: `
      <p class="lede"><b>邻接表</b>为每个顶点存储它的邻居列表。<b>邻接矩阵</b>是一张 V × V 的表，单元格 (u, v) 里存放边的权重；如果没有这条边，就什么也不存。</p>
      ${pre(["adj = {", ...G1.names.map(u => `    "${u}": [${M.ADJ1[u].map(([v, x]) => `("${v}", ${x})`).join(', ')}],`), '}'])}
      <p>图中每次点亮一个顶点：它的列表、它在矩阵中的那一行，以及它的边。邻居的个数叫做顶点的<b>度</b>。每条无向边出现在两个列表里，所以所有度加起来等于 2E：这里 ${G1.names.map(deg).join(' + ')} = ${degSum} = 2 × ${G1.E.length}。出于同样的原因，无向图的矩阵是对称的。</p>
      <table class="data"><tr><th></th><th>邻接表</th><th>邻接矩阵</th></tr>
        <tr><td>内存</td><td>Θ(V + E)</td><td>Θ(V²)</td></tr>
        <tr><td>u–v 之间有边吗？</td><td>O(u 的度)</td><td>O(1)</td></tr>
        <tr><td>访问 u 的邻居</td><td>O(u 的度)</td><td>Θ(V)</td></tr></table>
      <p>大多数实际的图是<b>稀疏</b>的：E 远小于 V²。一张公路地图上每个路口只有几条路；一个有十亿人的社交网络里，每个人只有几百个朋友。默认用邻接表；只有对<b>稠密</b>图，或者需要常数时间检查边时，用矩阵才划算。</p>`,
    cam: cam([ST.repr + 0.2, 0.0, 0], 44), lit: 'rpMat', look: { p: 1 }, scene: 'repr',
    fig: "一张图，两种存法",
  },
  {
    kicker: '6.2', title: "广度优先搜索", sub: "用队列一圈一圈地探索",
    body: `
      <p class="lede"><b>广度优先搜索</b>（BFS）先访问起点，再访问它所有的邻居，然后是邻居的邻居，一圈一圈地向外。<b>队列</b>（2.6）保持这个顺序：顶点按被发现的先后顺序访问。</p>
      ${pre(M.BFS)}
      <p>图中从 0 开始运行。每个顶点在边第一次到达它时被<b>发现</b>（蓝色，加入队列），且仅一次，它的距离比发现它的那个顶点的距离大 1。蓝色的边构成<b>BFS 树</b>。</p>
      <p>因为队列按距离的顺序交出顶点，所以 BFS 能在<b>无权图中找到最短路径</b>：即从起点出发经过的边数最少的路径。顶点 7 在 ${M.BF.dist[7]} 条边之外，从 7 沿着树往回走，就得到一条这样的路径。</p>
      <p>每个顶点至多进入队列一次，每个邻接表只扫描一次，所以 BFS 的运行时间是 <b>Θ(V + E)</b>。它能找到网络中跳数最少的路径、两个人之间的分隔度数，以及解一个谜题所需的最少步数（谜题的各种局面就是顶点）。</p>`,
    cam: cam([ST.bfs, -4.4, 0], 34), lit: 'bfGraph', look: { p: 2 }, scene: 'bfs',
    fig: "从 0 出发的广度优先搜索",
  },
  {
    kicker: '6.3', title: "深度优先搜索", sub: "先深入，再退回",
    body: `
      <p class="lede"><b>深度优先搜索</b>（DFS）沿着边尽可能往深处走，然后退回到最近一个还有未探索边的顶点。递归保存着来时的路径，就像 1.5 中的调用栈。</p>
      ${pre(M.DFS)}
      <p>图中是一张<b>有向</b>图：每条边都带箭头。DFS <b>发现</b>一个顶点时（红色）时钟走一下，<b>完成</b>它时（蓝色，它所有的边都已探索）再走一下。每个标签是 发现/完成：u ${times('u')}，v ${times('v')}，y ${times('y')}，x ${times('x')}。从 u 再也到不了别的顶点，于是 DFS 从 w 重新开始（${times('w')}）。</p>
      <p>这些区间像括号一样嵌套：一个顶点在另一个顶点未结束时被发现，就会先于它完成。指向一个仍未结束（已发现、未完成）的顶点的边是<b>回边</b>：它指向当前路径上的一个祖先，因此形成一个<b>环</b>。这里 x → v 闭合了 v → y → x → v。一张有向图有环，当且仅当 DFS 找到回边。</p>
      <p>DFS 的运行时间同样是 <b>Θ(V + E)</b>。它能找出环、一张图分成的各个部分（即它的<b>连通分量</b>），能解迷宫，也是拓扑排序的基础。</p>`,
    cam: cam([ST.dfs, -2.9, 0], 31), lit: 'dfGraph', look: { p: 3 }, scene: 'dfs',
    fig: "带发现和完成时间的深度优先搜索",
  },
  {
    kicker: '6.4', title: "拓扑排序", sub: "一个满足每条箭头的顺序",
    body: `
      <p class="lede"><b>有向无环图</b>（DAG）有箭头但没有环。<b>拓扑序</b>把它的顶点排成一列，使每条箭头都指向前方：每门课都排在它的先修课之后，每个构建步骤都排在它所需的文件之后。</p>
      ${pre(M.KAHN)}
      <p><b>Kahn 算法</b>统计每个顶点的<b>入度</b>，即指向它的箭头数（尚未修完的先修课）。任何入度为 0 的顶点都可以排在下一个；取走它，就去掉它发出的箭头，这可能使别的顶点降到 0。图中按字母顺序取可修的课程：${M.TOPO.order.join(', ')}。</p>
      <p>别的顺序同样有效（DM 可以排第一）；一个 DAG 通常有很多种拓扑序。如果存在环，环上的顶点永远到不了入度 0，得到的序会比图的顶点数短：构建工具和电子表格就是这样报告循环依赖的。</p>
      <p>每个顶点和每条边只处理一次：<b>Θ(V + E)</b>。DFS 给出另一种方法：按完成时间从大到小列出顶点（6.3），因为在 DAG 中，每条边 u → v 都是 v 先于 u 完成。</p>`,
    cam: cam([ST.topo + 0.4, -1.6, 0], 33), lit: 'tpOut', look: { p: 4 }, scene: 'topo',
    fig: "Kahn 算法用在一份课程计划上",
  },
  {
    kicker: '6.5', title: "Dijkstra 算法", sub: "带权的最短路径",
    body: `
      <p class="lede">有了权重，边数最少的路径就不一定是最短路径。<b>Dijkstra 算法</b>为每个顶点保存当前已知的最短距离（起初为 ∞），并反复<b>确定</b>未确定顶点中最近的那个，再<b>松弛</b>它的边：如果经过它更短，邻居的距离就会减小。</p>
      ${pre(M.DIJKSTRA)}
      <p>图中依次确定 ${M.DJ.order.map(v => `${v} (${D[v]})`).join(', ')}。D 先通过 C 得到 10，再通过 B 得到 8；F 先通过 D 得到 14，再通过 E 得到 12：到 F 的最短路线是 ${path.join(' → ')}，${D.F}，用到了长边 C–E（${w(G1, 'C', 'E')}）。</p>
      <p>为什么未确定顶点中最近的那个就是最终的？到它的任何别的路线，都必须经过一个至少同样远的顶点离开已确定的集合，而在<b>没有负权</b>的情况下，这条路线的其余部分不可能使它变得更短。</p>
      <p>用二叉堆（4.6）作为优先队列，每个顶点弹出一次，每条边至多压入一次：<b>O((V + E) log V)</b>。地图导航、网络路由（OSPF）和游戏寻路（A*，它加入了距离估计）都建立在它之上。</p>`,
    cam: cam([ST.dijkstra, -5.4, 0], 40), lit: 'djTab', look: { p: 5 }, scene: 'dijkstra',
    fig: "Dijkstra 算法及其距离表",
  },
  {
    kicker: '6.6', title: "负权", sub: "Dijkstra 失效的地方，以及 Bellman–Ford",
    body: `
      <p class="lede">负权是收益而不是代价：一段行程中的退款，下坡时回收的能量。它会破坏 Dijkstra 算法的证明。</p>
      <p>图中，从 S 出发的 Dijkstra 算法在确定 B（${M.DJ5.B}）之前，先确定了 A（${M.DJ5.A}，即边 S → A）。边 B → A 的代价为 −3，所以 S → B → A 是 ${M.BF5.dist.A}，但 A 已经是最终的了：Dijkstra 算法报告 T = ${M.DJ5.T}，而最短路径 S → B → A → T 是 ${M.BF5.dist.T}。</p>
      ${pre(M.BELLMAN)}
      <p><b>Bellman–Ford</b> 不会过早确定任何顶点。它把<b>每一条</b>边都松弛 V − 1 轮。一条最短路径至多用 V − 1 条边，而第 k 轮之后，所有 k 条边的路径都已考虑过，所以此时的距离是精确的。这里第二轮就已经得到 T = ${M.BF5.dist.T}。代价：<b>O(VE)</b>，比 Dijkstra 慢。</p>
      <p>如果一个环的总权重为负，绕着它再转一圈总会更好，这时不存在最短路径。最后再做一遍就能发现：如果还有任何一条边可以松弛，就存在<b>负环</b>。在货币交易中，把每个汇率 r 存成权重 −log r，负环就是一连串交易，结束时手里的钱比开始时多。</p>`,
    cam: cam([ST.bellman, -3.0, 0], 31), lit: 'bmGraph', look: { p: 6 }, scene: 'bellman',
    fig: "Bellman–Ford，一条边一条边地松弛",
  },
  {
    kicker: '6.7', title: "最小生成树", sub: "以尽可能小的代价把所有顶点连起来",
    body: `
      <p class="lede"><b>生成树</b>用 V − 1 条边把所有 V 个顶点连起来，且没有环。<b>最小生成树</b>（MST）的总权重最小：这就是连通所有人的电缆、管道或道路的最便宜网络。</p>
      ${pre(M.KRUSKAL)}
      <p><b>Kruskal 算法</b>从最轻的边到最重的边依次考察，除非会形成环，否则就保留。图中选了 ${M.MST.tree.map(([u, v, x]) => `${u}–${v} (${x})`).join(', ')}，跳过了 ${firstSkip.u}–${firstSkip.v}（${firstSkip.w}），因为 A 和 B 已经通过 C 连通。总权重：<b>${M.MST.total}</b>。</p>
      <p>为什么这里贪心是安全的？把顶点分成任意两组：跨越两组的最轻的边属于某棵最小生成树（<b>割性质</b>），而 Kruskal 选的每条边，都是连接它两端两个分量的最轻的边。</p>
      <p><b>并查集</b>记录每个顶点在哪个分量中；用按秩合并和路径压缩，它的操作几乎是 O(1)，所以主要代价是对边排序：<b>O(E log E)</b>。Prim 算法则是从一个顶点出发生长一棵树，类似 Dijkstra 的做法。</p>
      <p>最小生成树不是最短路径树。从 ${M.SRC} 出发的 Dijkstra 树（6.5）用了 C–E（${w(G1, 'C', 'E')}），权重为 ${sptW}；最小生成树的权重是 ${M.MST.total}，但它从 ${M.SRC} 到 F 的路径更长。一个使整个网络最小，另一个使从一个地方出发的每一次行程最短。</p>`,
    cam: cam([ST.mst, -3.0, 0], 32), lit: 'msGraph', look: { p: 7 }, scene: 'mst',
    fig: "Kruskal 最小生成树",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvGraph: { text: `六个顶点，九条带权边。已确定的顶点为蓝色；红色的边正在松弛。`, facts: nowFacts('cover') },
  rpGraph: { text: "这张图。被点亮的顶点所连的边就是它的邻接表。", facts: nowFacts('repr') },
  rpMat: { text: "邻接矩阵：第 u 行、第 v 列存放 u–v 的权重；空格表示没有边。它是对称的。", facts: () => [['cells', G1.names.length ** 2], ['filled', 2 * G1.E.length], ["度之和", degSum]] },
  bfGraph: { text: "从 0 出发的 BFS：每个数字是该顶点以边数计的距离；蓝色的边构成 BFS 树。", facts: nowFacts('bfs') },
  bfQueue: { text: "队列：被发现的顶点在这里等待，并从队首离开。", facts: () => [["访问顺序", M.BF.order.join(', ')]] },
  dfGraph: { text: "DFS 的时间，发现/完成。红色：未结束；蓝色：已完成；深色：回边（一个环）。", facts: () => M.G3.names.map(v => [v, times(v)]) },
  tpGraph: { text: "课程与先修课。灰色数字是每门课的入度：尚未修完的先修课。", facts: nowFacts('topo') },
  tpOut: { text: "Kahn 算法生成的顺序。", facts: () => M.TOPO.order.map((v, k) => [k + 1, M.COURSE[v]]) },
  djGraph: { text: "已确定的顶点和最短路径树为蓝色；正在松弛的边为红色。", facts: nowFacts('dijkstra') },
  djTab: { text: "距离表：目前找到的从 A 出发的最短距离，变蓝后即为最终值。", facts: () => G1.names.map(v => [v, D[v]]) },
  bmGraph: { text: "Bellman–Ford 每一轮都松弛每一条边。红色：刚刚改进了某个距离的边。", facts: nowFacts('bellman') },
  msGraph: { text: "Kruskal 树为蓝色；深色的边会形成环。", facts: nowFacts('mst') },
};
