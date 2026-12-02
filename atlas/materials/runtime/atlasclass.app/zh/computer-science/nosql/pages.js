// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const n0 = M.N0, pc = v => `${Math.round(v * 100)}%`, f2 = v => v.toFixed(2);
const S = M.SCALE, D = M.DOCS, K = M.KV, G = M.G, C = M.COL, P = M.SP, W = M.WH, T = M.ETL, Cu = M.CUBE, Mi = M.MINE, Sh = M.SHARD, Cp = M.CAP;

export const PAGES = [
  {
    kicker: "第 12 章 · IB Computer Science HL", title: "非关系型数据库", sub: "NoSQL、数据仓库与分布式数据",
    body: `
      <p class="lede">关系表适合大多数数据。但是，一个有一亿用户的网络服务、一个社交网络，或者要分析十年的销售数据，可能需要把数据以别的形态，同时存放在许多台机器上。</p>
      <p>图中展示了同一位客户的四种存放方式：作为某个键下的一个值、作为嵌套文档、放在分成若干族的列中，以及作为图中的一个节点。每种形态会让一些问题变得很快，让另一些问题变得很慢。</p>
      <p>本章对应 IB 计算机科学 A3.4(HL):替代型数据库、数据仓库及其支持的分析(OLAP、ETL、数据挖掘),以及分布式数据库和它们的取舍。所有数据集都是假想的。</p>`,
    cam: { target: [ST.title, -0.3, 0], az: -8, el: 6, dist: 35 }, lit: 't1', look: {}, scene: 'title',
    fig: "一位顾客，四种形态",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "关系型数据库的局限", sub: "纵向扩展与横向扩展",
    body: `
      <p class="lede">关系型 DBMS 是为在一台服务器上运行、并保证每个事务都满足 ACID 而设计的。到了极大的规模，这种设计会碰到三个限制。</p>
      <p><b>扩展。</b>图中，需求从每秒 ${n0(S.demand[0])} 个请求翻倍到 ${n0(S.demand.at(-1))} 个。<b>纵向扩展</b>(垂直扩展)是买一台更大的服务器，但即使最大的也有上限，这里是 ${n0(S.big)}:在 ${n0(S.demand.at(-1))} 时，它每秒要拒绝 ${n0(S.dropped.at(-1))}。<b>横向扩展</b>(水平扩展)是增加普通服务器，每台 ${n0(S.node)},随着需求增长加到 ${S.out.join(', ')} 台，没有上限，但需要协调的机器更多了。</p>
      <p><b>跨机器的连接。</b>表一旦被拆分到许多服务器上，连接就必须通过网络收集行，而在多台服务器之间保持 ACID 事务很慢。</p>
      <p><b>固定的模式。</b>表的每一行都有相同的字段；改变一张巨大表的结构是一项大操作。各条记录各不相同的数据，或以新形态到来的数据，很难放进去。</p>
      <p><b>NoSQL</b>(“不仅仅是 SQL”)数据库放宽了其中一些限制：灵活的模式或没有模式、把数据放在一起存储因而不需要连接，以及为横向扩展而设计。多数为此放弃了一些一致性或查询能力。</p>`,
    cam: { target: [ST.scale, 0.3, 0], az: -8, el: 6, dist: 29 }, lit: 'scaleout', look: {}, scene: 'scale',
    fig: "一台大服务器，还是许多台",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "文档数据库", sub: "自描述的嵌套记录",
    body: `
      <p class="lede"><b>文档数据库</b>(如 MongoDB)把每条记录存成一个<b>文档</b>,通常是 JSON:字段和值，可以嵌套列表和更多的文档。文档被分组放进集合，同一个集合里的两个文档不必有相同的字段。</p>
      ${code(D.json)}
      <p>Ana 的订单被<b>嵌入</b>她的文档里，所以读取一位客户及其所有订单只需一次查找，不需要连接。图中,Ben 有电话，没有邮箱也没有订单;Cai 有一个别人都没有的 <code>vip</code> 字段(${D.fields.join(', ')} 个顶层字段)。查询 <code>find({ "orders.items": "ink" })</code> 会深入嵌套的列表，找到 ${D.filter(d => d.orders.some(o => o.items.includes('ink'))).length} 位客户。</p>
      <p>在 Python 中，文档是一个字典,<code>doc["orders"][0]["total"]</code> 是 ${D[0].orders[0].total};在 Java 中，是 <code>Map&lt;String, Object&gt;</code>,或者每种文档类型一个类。</p>
      <p>适用于：商品目录、内容、用户资料、形态多变的数据。代价：数据在文档之间重复(产品名称被复制进每个订单),而且涉及许多文档之间关系的查询比 SQL 连接更难。</p>`,
    cam: { target: [ST.doc - 0.4, 0.0, 0], az: -8, el: 6, dist: 30 }, lit: 'nested', look: {}, scene: 'doc',
    fig: "带嵌套订单的文档",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "键值存储", sub: "一个键，一个值，即刻找到",
    body: `
      <p class="lede"><b>键值存储</b>(如 Redis 或 DynamoDB)是最简单的 NoSQL 模型：一本巨大的字典。每个值存放在一个唯一的键下，仅有的操作是 <code>PUT(key, value)</code>、<code>GET(key)</code> 和 <code>DELETE(key)</code>。存储不会查看值的内部。</p>
      <p>查找很快，因为<b>哈希函数</b>能把键直接变成位置。图中的哈希是键的字符码之和，桶号是这个和 mod ${K.buckets}:</p>
      <table class="data"><tr><th>键</th><th>哈希</th><th>桶</th></tr>${K.keys.map((k, i) => `<tr><td>${k}</td><td>${K.h[i]}</td><td>${K.b[i]}</td></tr>`).join('')}</table>
      <p>所以 <code>GET ${K.keys[3]}</code> 直接去桶 ${K.b[3]},不用搜索其他的桶：不管有多少个键，平均都只要固定的步数。两个键可能落进同一个桶(<b>冲突</b>,这里是 ${K.keys.filter((_, i) => K.b[i] === 2).join(' and ')}),这时桶里就同时存放两者。</p>
      <p>在 Python 中这就是 <code>dict</code>(<code>store["cart:17"] = ["pen", "ink"]</code>);在 Java 中是 <code>HashMap&lt;String, String&gt;</code>。适用于：会话、缓存、购物车、设置。做不到：按键以外的任何条件搜索(“所有含墨水的购物车”)。</p>`,
    cam: { target: [ST.kv - 0.6, 0.3, 0], az: -8, el: 6, dist: 30 }, lit: 'hashfn', look: {}, scene: 'kv',
    fig: "键被哈希到桶中",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "图数据库", sub: "把关系当作一等数据",
    body: `
      <p class="lede"><b>图数据库</b>(如 Neo4j)存储<b>节点</b>(事物，带属性)和<b>边</b>(关系，也可以带属性)。每个节点直接保存对邻居的引用，所以沿着一个关系走只是一步，而不是一次搜索。</p>
      <p>图中通过沿边向外走(广度优先搜索)找出 Ana 朋友的朋友：一跳之外有 ${G.h1.length} 人(${G.h1.join(', ')}),然后两跳之外有 ${G.h2.length} 人(${G.h2.join(', ')})。</p>
      ${code(["def friends_of_friends(graph, start):", "    hop1 = set(graph[start])", "    hop2 = set()", "    for f in hop1:", "        hop2 |= set(graph[f])", "    return hop2 - hop1 - {start}"])}
      <p>在关系型数据库中，同样的问题要把 Friendships 表与它自己连接，每一跳连接一次；对几百万人做“六跳以内”的查询会很慢，而图遍历只访问它到达的那些节点。</p>
      <p>适用于：社交网络、推荐(“买了这个的人……”)、欺诈团伙、路线规划、知识图谱。代价：不太适合对所有记录求总数，也较难分散到多台服务器上，因为边会在服务器之间穿过。</p>`,
    cam: { target: [ST.graph + 0.2, 0.4, 0], az: -8, el: 6, dist: 27 }, lit: 'gedges', look: {}, scene: 'graph',
    fig: "朋友的朋友",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "列族存储", sub: "按列存储数据",
    body: `
      <p class="lede"><b>列族</b>(宽列)数据库(如 Cassandra 或 HBase)把列分组为存放在一起的族，并让每一行有自己的一组列，需要时可以有上百万列。一个相关的想法是<b>列式存储</b>,它在磁盘上把每一列的值放在一起，而不是把每一行的值放在一起。</p>
      <p>图中的表有 ${n0(C.rows)} 行 ${C.cols} 列，每格 ${C.bytes} 字节：共 ${C.mb(C.table)} MB。要计算 <code>AVG(price)</code>,<b>行存储</b>必须把每一行完整读出来才能拿到其中的价格，一共 ${C.mb(C.table)} MB。<b>列存储</b>只读价格这一列,${C.mb(C.one)} MB,少了 ${C.ratio} 倍，而且同一类型的值挨在一起，压缩效果也好。</p>
      <p>代价则在另一边：写入或读取一整条记录，要碰到每一列的文件。所以行存储适合事务(插入一个订单、读取一位客户),列存储适合分析(对几百万行求某个字段的总和)。</p>
      <p>宽列存储是为横向扩展到许多服务器、承受极高的写入速率而建的：传感器读数、事件日志、消息。</p>`,
    cam: { target: [ST.column, 0.4, 0], az: -8, el: 6, dist: 25 }, lit: 'cread', look: {}, scene: 'column',
    fig: "读取多行，或一列",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "空间数据库、内存数据库与云数据库", sub: "数据在哪里、如何存放",
    body: `
      <p class="lede">有些数据库与其说由数据模型来定义，不如说由它们为何而建来定义。</p>
      <p><b>空间数据库</b>(如 PostGIS)存储点、线和区域，并回答与位置有关的问题：“离我 ${P.r} km 以内有什么？”“这个地址属于哪个配送区？”<b>空间索引</b>避免去测量到每一个对象的距离。图中，网格索引把地图分成 ${P.grid * P.grid} 个格子；只有搜索圆覆盖到的 ${P.cells.length} 个格子才可能有答案，所以 ${P.n} 个地点中只检查了 ${P.checked} 个，找到 ${P.hits} 个。(真实的系统使用更精细的结构，如 R 树。)</p>
      <p><b>内存数据库</b>(如 Redis)把数据放在内存(RAM)里，而不是磁盘上。读取主存大约比读取固态硬盘还快一千倍，所以它适合缓存、排行榜和实时竞价。RAM 会丢失数据而且昂贵，所以这类系统也会把日志或快照写到磁盘上，以便断电后还能恢复。</p>
      <p><b>云数据库</b>由服务商运行，作为服务出租：不用买硬件，容量按需增长，备份和复制由对方处理。作为回报：持续的费用、依赖服务商和网络，以及数据存放在另一个组织的控制之下，可能还处在另一个国家的司法管辖之内。</p>`,
    cam: { target: [ST.spatial + 0.6, 0.2, 0], az: -8, el: 6, dist: 27 }, lit: 'spindex', look: {}, scene: 'spatial',
    fig: "网格索引上的半径搜索",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "数据仓库", sub: "为分析而汇集的历史数据",
    body: `
      <p class="lede">支撑企业日常运转的数据库是<b>操作型</b>数据库，为<b>联机事务处理</b>(OLTP)而建：对当前数据做大量小规模的读写。<b>数据仓库</b>则是为分析而建的独立存储：用户少，在多年的历史数据上做巨大的只读查询。</p>
      <table class="data"><tr><th></th><th>操作型数据库</th><th>数据仓库</th></tr>
        <tr><td>目的</td><td>运转当下的业务</td><td>随时间分析业务</td></tr>
        <tr><td>数据</td><td>当前的，原地更新</td><td>历史的，追加</td></tr>
        <tr><td>查询</td><td>多而小，读和写</td><td>少而大，只读</td></tr>
        <tr><td>设计</td><td>规范化</td><td>常为快速读取而反规范化</td></tr></table>
      <p>仓库中的数据是<b>面向主题的</b>(围绕销售、客户、产品来组织)、<b>集成的</b>(来自多个来源，统一成一致的格式)、<b>随时间变化的</b>(每条记录都关联一个日期，因此可以追踪趋势)以及<b>非易失的</b>(加载进来之后就不再改动)。</p>
      <p>图中有三个系统每夜加载:${W.src.map(([n, r]) => `${n.toLowerCase()} ${n0(r)}`).join(', ')} 行，每夜 ${n0(W.night)}。经过 ${W.nights} 夜，仓库里有 ${n0(W.total)} 行，而操作型系统从未被分析人员的查询拖慢。</p>`,
    cam: { target: [ST.warehouse - 0.8, -0.2, 0], az: -8, el: 6, dist: 32 }, lit: 'whstore', look: {}, scene: 'warehouse',
    fig: "每晚向仓库加载数据",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "提取、转换、加载", sub: "把数据送进仓库",
    body: `
      <p class="lede"><b>ETL</b> 是数据到达仓库的方式。<b>抽取</b>(Extract)从源系统复制记录;<b>转换</b>(Transform)清洗它们，并转成仓库统一的格式;<b>加载</b>(Load)把它们写进去。</p>
      <p>图中的 ${T.src.length} 条记录来自三个互不一致的系统:</p>
      <table class="data"><tr><th>来源</th><th>日期</th><th>金额</th><th>客户</th></tr>${T.src.map(r => `<tr><td>${r.from}</td><td>${r.date}</td><td>${r.amount || '(blank)'}</td><td>${r.email}</td></tr>`).join('')}</table>
      <p>转换规则：欧盟商店写成 日/月，美国商店写成 月/日，所以两者都变成 ISO 日期(<code>${T.out[0].date}</code>);欧元按假想的每欧元 $${T.rate} 换成美元(€20.00 → $${f2(T.out[0].usd)});邮箱统一转为小写，这样“ANA@…”和“ana@…”算同一位客户；没有金额的记录被拒绝，留待检查，而不是去猜。</p>
      <p>共加载 ${T.loaded.length} 条记录，合计 $${f2(T.total)},来自 ${T.customers} 位客户;${T.rejected} 被拒绝。如果没有转换，仓库会数出 ${new Set(T.src.map(r => r.email)).size} 位客户，还会把 11/03 和 03/11 当成不同的日子。</p>
      <p>有些系统先加载，再在仓库内部转换(ELT)。无论哪种，数据质量的成败都取决于转换这一步。</p>`,
    cam: { target: [ST.etl + 1.0, 0.3, 0], az: -8, el: 6, dist: 35 }, lit: 'etlrows', look: {}, scene: 'etl',
    fig: "数据在进入时被清洗",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "OLAP", sub: "对数据立方体进行切片和上卷",
    body: `
      <p class="lede"><b>联机分析处理</b>(OLAP)让分析人员同时沿着多个<b>维度</b>探索仓库数据。数据被想象成一个<b>立方体</b>:这里是按产品(${Cu.prod.join(', ')})、地区(${Cu.reg.join(', ')})和季度划分的销售额：共 ${Cu.cells} 个单元格，总计 ${Cu.total} 件。</p>
      <ul><li><b>切片</b>:固定一个维度。仅 Q2 就是一张 ${Cu.prod.length} × ${Cu.reg.length} 的表，共 ${Cu.sliceTotal} 件:</li></ul>
      <table class="data"><tr><th>Q2</th>${Cu.reg.map(r => `<th>${r}</th>`).join('')}</tr>${Cu.prod.map((p, i) => `<tr><td>${p}</td>${Cu.sliceT[i].map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>
      <ul><li><b>切块</b>:选出一个子立方体，例如 Q1–Q2 期间北区的钢笔和便笺本。</li>
        <li><b>上卷</b>:把一个维度汇总掉。把地区和季度加起来，得到每种产品全年的销量:${Cu.prod.map((p, i) => `${p} ${Cu.byProdYear[i]}`).join(', ')}。加成季度:${Cu.qtr.map((q, i) => `${q} ${Cu.byQtr[i]}`).join(', ')}。</li>
        <li><b>下钻</b>:反过来，从全年到各季度，或从一个季度到各月。</li>
        <li><b>旋转</b>:交换哪些维度作行、哪些作列。</li></ul>
      <p>OLAP 回答的是人们已经知道该问的问题。接下来的数据挖掘，则寻找没人问过的模式。</p>`,
    cam: { target: [ST.olap + 1.0, 0.4, 0], az: -26, el: 16, dist: 26 }, lit: 'cubeop', look: {}, scene: 'olap',
    fig: "一个被切片和上卷的销售立方体",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "数据挖掘", sub: "找出没人问起的模式",
    body: `
      <p class="lede"><b>数据挖掘</b>自动在大数据集中搜索有用的模式。它的主要任务:</p>
      <ul><li><b>分类</b>:把记录分到已知的类别(是否欺诈),从以往的例子中学习。</li>
        <li><b>聚类</b>:在没有给定类别的情况下，把相似的记录分组(客户细分)。</li>
        <li><b>关联规则</b>:一起出现的物品或事件。</li>
        <li><b>异常检测</b>:与其余记录不同的记录(一笔不寻常的刷卡交易)。</li>
        <li><b>回归与预测</b>:预测一个数，例如下个月的销售额。</li></ul>
      <p>图中在 ${Mi.n} 个购物篮中挖掘规则 <b>${Mi.a} → ${Mi.b}</b>。用两个度量来判断它:</p>
      <p><b>支持度</b> = 同时含两者的购物篮 ÷ 全部购物篮 = ${Mi.both} ÷ ${Mi.n} = ${Mi.support}:这个模式有多常见。<br><b>置信度</b> = 同时含两者的购物篮 ÷ 含 ${Mi.a} 的购物篮 = ${Mi.both} ÷ ${Mi.nA} = ${Mi.conf}:规则适用时，它有多常成立。</p>
      <p>黄油本来就在 ${Mi.n} 个购物篮中的 ${Mi.nB} 个里，即 ${Mi.nB / Mi.n},所以这条规则把它出现的概率从 ${Mi.nB / Mi.n} 提高到 ${Mi.conf}(<b>提升度</b>为 ${Mi.lift})。商店可以把它们摆在一起，或者买一样送另一样。挖掘出的模式是相关性，不是因果，而挖掘个人数据会引出 A4.4 中的隐私问题。</p>`,
    cam: { target: [ST.mining + 0.4, 0.0, 0], az: -8, el: 6, dist: 28 }, lit: 'rule', look: {}, scene: 'mining',
    fig: "购物篮中的关联规则",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "分布式数据库", sub: "一个数据库分布在多台机器上",
    body: `
      <p class="lede"><b>分布式数据库</b>把一个逻辑上的数据库存放在多台服务器上，通常还在多个地点，并向用户呈现为一个整体。</p>
      <p><b>分区</b>(分片)把数据拆开：这里用行键 mod ${Sh.nodes} 来选服务器，所以 ${Sh.nodes} 台服务器各存 ${Sh.rows} 行中的 ${Sh.per} 行，各承担三分之一的工作。<b>复制</b>保留副本：每个分片也被复制到下一台服务器，所以每一行都在 ${Sh.rf} 台服务器上，每台服务器存 ${Sh.held} 行。当服务器 2 出故障时，每一行仍然在某台正常运行的服务器上。</p>
      <p>好处：增加服务器就能提高容量和速度；没有单点故障；数据可以放在靠近用户的地方(延迟更低),或放在规定的国家。代价：设计和运行更复杂；跨服务器的查询和事务更慢；而让各副本保持同步，正是下一页的难题。</p>
      <p>同样的想法也能让关系型数据库跨服务器运行；多数 NoSQL 系统从一开始就围绕它们来设计。</p>`,
    cam: { target: [ST.shard, 0.2, 0], az: -8, el: 6, dist: 33 }, lit: 'replicas', look: {}, scene: 'shard',
    fig: "行被分片并复制",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "一致性还是可用性？", sub: "CAP 权衡",
    body: `
      <p class="lede">副本之间通过网络把每次写入复制给对方。如果网络发生<b>分区</b>,副本彼此到达不了，那么到达一个副本的写入就传不到其余副本，系统必须做出选择。</p>
      <p>图中的两个副本都保存 x = ${Cp.x0}。链路中断，一个客户端向 A 写入 x = ${Cp.x1}。</p>
      <ul><li><b>一致性优先(CP)</b>:A 拒绝这次写入(或 B 拒绝读取),直到链路恢复。给出的每个答案都是最新的，但有些请求得不到答案。</li>
        <li><b>可用性优先(AP)</b>:A 接受这次写入,B 继续以 x = ${Cp.x0} 回答读取，这个值现在已经过时。链路恢复后,B 追赶上来:<b>最终一致性</b>。</li></ul>
      <p><b>CAP 定理</b>精确地表述了这一点：发生网络分区时，分布式系统不能同时保证一致性(每次读取都看到最新的写入)和可用性(每个请求都得到响应)。真实的网络中无法排除分区，所以选择的是在分区<i>期间</i>放弃什么；网络正常时，系统可以两者兼顾。</p>
      <p>银行余额应该是 CP:宁可拒绝，也不要让钱被花两次。社交媒体的点赞数可以是 AP:短暂过时无伤大雅。许多 NoSQL 系统选择可用性，并提供 <b>BASE</b>(基本可用、软状态、最终一致)来代替 ACID。</p>`,
    cam: { target: [ST.cap, 0.6, 0], az: -8, el: 6, dist: 28 }, lit: 'link', look: {}, scene: 'cap',
    fig: "一次分区，两种选择",
  },
];

export const PLATES = {
  t0: { text: "键值存储：一个值只能通过它的键找到，仅此而已。", facts: () => [['lookup', "只能按键查找"]] },
  t1: { text: "文档存储：一条自描述的记录，可以嵌套列表和子文档。", facts: () => [['schema', 'flexible']] },
  t2: { text: "列族存储：列被分组存放在一起；各行的列可以不同。", facts: () => [['strength', "庞大而稀疏的表"]] },
  t3: { text: "图存储：节点以及节点之间的边。", facts: () => [['strength', "沿关系查找"]] },
  scaleup: { text: "纵向扩展：换一台更强大的服务器。简单，但有上限。", facts: s => { const k = M.scaleAt(M.U(s, 'scale')).k; return [['demand', n0(S.demand[k])], ['served', n0(S.up[k])], ["背向光", n0(S.dropped[k])]]; } },
  scaleout: { text: "横向扩展：更多普通服务器分担负载。", facts: s => { const k = M.scaleAt(M.U(s, 'scale')).k; return [['demand', n0(S.demand[k])], ['servers', S.out[k]], ['capacity', n0(S.out[k] * S.node)]]; } },
  docs: { text: "一个文档集合。每个文档带着自己的字段名，所以文档之间可以不同。", facts: () => D.map((d, i) => [d._id, `${D.fields[i]} fields`]) },
  nested: { text: "Ana 的订单就在她的文档里面：一次读取就返回客户和每一个订单。", facts: () => D[0].orders.map(o => [o.id, `$${o.total.toFixed(2)}`]) },
  buckets: { text: "存储槽位。键的哈希决定它的桶，所以查找直接去那里。", facts: () => Array.from({ length: K.buckets }, (_, b) => [`bucket ${b}`, K.keys.filter((_, i) => K.b[i] === b).join(', ') || 'empty']) },
  hashfn: { text: "哈希把键变成一个数；对桶数取模，就是一个位置。", facts: s => { const i = Math.min(K.keys.length - 1, Math.floor(M.kvAt(M.U(s, 'kv')).k)); return [['key', K.keys[i]], ['hash', K.h[i]], ['bucket', K.b[i]]]; } },
  kvpairs: { text: "每个键与它的值一起存放。值是不透明的：存储无法在其中搜索。", facts: () => K.keys.slice(0, 3).map((k, i) => [k, K.vals[i]]) },
  gnodes: { text: "人作为节点。红色：离 Ana 一跳；蓝色：两跳。", facts: () => [["1 跳", G.h1.join(', ')], ["2 跳", G.h2.join(', ')]] },
  gedges: { text: "每条边都被存成一个直接的链接，所以沿着它走不需要搜索或连接。", facts: () => [['edges', G.edges.length]] },
  cgrid: { text: "表的一部分。每一块是一个值。", facts: () => [['rows', n0(C.rows)], ['columns', C.cols], ['size', `${C.mb(C.table)} MB`]] },
  cread: { text: "为了计算 AVG(price),查询从磁盘上读取的内容。", facts: s => { const h = M.colAt(M.U(s, 'column')).h; return [['layout', h ? "按列" : "按行"], ['read', `${h ? C.mb(C.one) : C.mb(C.table)} MB`]]; } },
  sppoints: { text: "带坐标存储的地点。", facts: () => [['places', P.n]] },
  spindex: { text: "网格索引：把地图分成格子。只搜索圆碰到的格子。", facts: () => [['cells', P.grid * P.grid], ['searched', P.cells.length], ["已检查的地点", `${P.checked} of ${P.n}`]] },
  spring: { text: "查询：用户半径范围内的每一个地点。", facts: () => [['radius', `${P.r} km`], ['found', P.hits]] },
  whsrc: { text: "操作型系统：运转业务，只保留当前数据。", facts: () => W.src.map(([n, r]) => [n, `${n0(r)} rows/day`]) },
  whstore: { text: "仓库：每夜的数据作为带日期的一层追加进来，从不编辑。", facts: s => { const a = M.whAt(M.U(s, 'warehouse')), n = Math.min(5, a.night + (a.w > 0.6 ? 1 : 0)); return [["已加载的夜数", n], ['rows', n0(n * W.night)]]; } },
  etlstage: { text: "抽取从源头复制；转换清洗并转换；加载写入仓库。", facts: () => [['sources', 3]] },
  etlrows: { text: "转换前后的记录。", facts: () => [['loaded', T.loaded.length], ['rejected', T.rejected], ['total', `$${f2(T.total)}`]] },
  cube: { text: "作为立方体的销售额：每个小方块是一种产品、一个地区和一个季度。", facts: () => [['cells', Cu.cells], ["总件数", Cu.total]] },
  cubeop: { text: "切片固定一个维度；上卷把一个维度汇总掉。", facts: s => { const k = M.olapAt(M.U(s, 'olap')).k; return k === 1 ? [['slice', 'Q2'], ['total', Cu.sliceTotal]] : Cu.prod.map((p, i) => [p, Cu.byProdYear[i]]); } },
  baskets: { text: "购物篮：被挖掘的交易。", facts: () => [['baskets', Mi.n]] },
  rule: { text: `如果一个购物篮里有 ${Mi.a},它往往也有 ${Mi.b}。`, facts: () => [['support', Mi.support], ['confidence', Mi.conf], ['lift', Mi.lift]] },
  nodes: { text: "共同保存一个数据库的服务器。", facts: () => [['servers', Sh.nodes], ["每个的行数", Sh.held]] },
  rows: { text: `主副本：行键 mod ${Sh.nodes} 选出服务器。`, facts: () => [0, 1, 2].map(n => [`server ${n + 1}`, Sh.home.map((h, i) => h === n ? i + 1 : 0).filter(Boolean).join(', ')]) },
  replicas: { text: "副本放在下一台服务器上，所以一台故障不会丢失任何数据。", facts: () => [["每行的副本数", Sh.rf]] },
  replicaA: { text: "接收写入的副本。", facts: s => [['x', M.capAt(M.U(s, 'cap')).a]] },
  replicaB: { text: "提供读取的副本。", facts: s => [['x', M.capAt(M.U(s, 'cap')).b]] },
  link: { text: "副本通过这条链路把每次写入复制给对方。分区会把它切断。", facts: s => [['link', M.capAt(M.U(s, 'cap')).cut > 0.5 ? 'cut' : 'up'], ['choice', M.capAt(M.U(s, 'cap')).h ? 'availability' : 'consistency']] },
  write: { text: `一个客户端在副本 A 设置 x = ${Cp.x1};另一个在 B 读取 x。`, facts: () => [['write', `x = ${Cp.x1}`]] },
};
