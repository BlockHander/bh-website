// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.5, dist = 29, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
// counts after each pass of the word loop
const countRows = T.count.steps.filter(s => s.line === 3).map(s => [code(valueOf(s, 'w')), code(valueOf(s, 'counts'))]);
const [h12, h20, hm3] = outLines(T.hashes)[0].split(' '), mods = outLines(T.hashes)[1].split(' ');
const opsAfter = i => valueOf(T.ops.steps[i], 'ages');
const [fileTotal] = outLines(T.files);
const totals = [...new Set(T.files.steps.map(s => valueOf(s, 'total')))];
const so = outLines(T.setops);
const [, recAvg] = outLines(T.records)[0].split(' ');

export const PAGES = [
  {
    kicker: "第 5 章", title: "字典、集合与文件", sub: "按键查找",
    body: `
      <p class="lede"><b>字典</b>（<code>dict</code>）存储<b>键值对</b>：给它一个键，它就返回对应的值。列表按位置索引，而字典可以用任何能作键的东西来索引，比如一个单词。</p>
      ${pre(T.count.code)}
      ${outPre(T.count)}
      <p>统计单词出现次数是最经典的用法。<code>counts.get(w, 0)</code> 查找 <code>w</code>，如果它还不存在就返回 0，<code>counts[w] = … + 1</code> 则把新的计数存到这个键下。图中逐趟展示字典如何增长：</p>
      ${tbl(['w', "之后的 counts"], countRows)}
      <p>第二个 <code>"the"</code> 发现它的键已经存在，所以它的计数增加到 2，而不是新建一对。字典的键是唯一的。</p>
      <p>无论字典里有多少对，查找一个键所用的时间都差不多；而在列表中查找，列表越长就越慢。下一页说明这是怎么做到的。</p>`,
    cam: cam('count'), lit: 'countH', look: {}, scene: 'count',
    fig: "统计单词",
  },
  {
    kicker: '5.1', title: "哈希", sub: "字典如何找到一个键",
    body: `
      <p class="lede">字典把它的键值对存放在<b>哈希表</b>中，也就是一排槽位。要存储或查找一个键，Python 先计算这个键的<b>哈希值</b>（一个数），用它来选出一个槽位，这样就能直接到那里去，而不必逐个查找。</p>
      ${pre(T.hashtab.code)}
      ${outPre(T.hashtab)}
      <p>图中使用有 ${M.SLOTS} 个槽位的表和最简单的规则：槽位 = hash % ${M.SLOTS}。对于小整数，哈希值就是它本身（<code>hash(12)</code> 是 ${h12}，<code>hash(-3)</code> 是 ${hm3}），所以 12 放进槽位 ${mods[0]}。但 20 % ${M.SLOTS} 也是 ${mods[1]}：这就是<b>冲突</b>。图中把 20 移到下一个空槽位 ${M.PLACED[1].slot}，随后 5 发现它的槽位 ${mods[2]} 已被占用，于是移到 ${M.PLACED[2].slot}。</p>
      <p>查找 <code>colors[${M.LOOK}]</code> 会沿着同样的路径重走一遍：算哈希值，前往槽位 ${M.PLACED[2].home}，发现那里是另一个键，再往下走一步，找到 ${M.LOOK}。冲突很少时，无论表有多大，都只需一两步。</p>
      <p>这只是一幅简化的图景。Python 真正的哈希表是跳到一个打乱的槽位序列上，而不是下一个槽位，并且在表满到三分之二时扩容（重新哈希每一个键），以使冲突保持稀少。字符串也有哈希值，由它的字符计算得出。</p>`,
    cam: cam('hash', -0.4, 0.8), lit: 'table', look: {}, scene: 'hash',
    fig: "键找到自己的槽位",
  },
  {
    kicker: '5.2', title: "使用字典", sub: "查找、添加、修改、删除",
    body: `
      <p class="lede"><code>d[key]</code> 取得一个值；<code>d[key] = value</code> 添加一对，如果键已经存在则替换它的值；<code>del d[key]</code> 删除一对。</p>
      ${pre(T.ops.code)}
      ${outPre(T.ops)}
      ${tbl(['line', "之后的 ages"], T.ops.code.slice(1, 4).map((l, i) => [code(l), code(opsAfter(i + 1))]))}
      <p><code>ages["Bo"] = 17</code> 修改 Bo 的值；它不会再添加第二个 <code>"Bo"</code>。用方括号去取一个不存在的键会引发 <code>KeyError</code>，最后一行就是这样。</p>
      ${pre(T.keyerr.code)}
      ${outPre(T.keyerr)}
      <p><code>get(key, default)</code> 返回默认值而不是报错，而单独的 <code>get(key)</code> 返回 None。<code>setdefault</code> 只在键缺失时才添加这一对。<code>key in d</code> 检测的是键，不是值。</p>`,
    cam: cam('ops'), lit: 'opsH', look: {}, scene: 'ops',
    fig: "添加、修改、删除的键值对",
  },
  {
    kicker: '5.3', title: "遍历字典", sub: "键、值和键值对",
    body: `
      <p class="lede">对字典做 <code>for</code> 循环得到的是它的键。<code>d.values()</code> 得到值，<code>d.items()</code> 把每一对作为元组给出，循环可以把它解包。</p>
      ${pre(T.items.code)}
      ${outPre(T.items)}
      <p>循环把每一对解包到 <code>item</code> 和 <code>n</code> 中，并收集库存不剩的物品。<code>sum(stock.values())</code> 把各个值相加：${outLines(T.items)[0].split(' ').at(-1)}。</p>
      ${pre(T.order.code)}
      ${outPre(T.order)}
      <p>从 Python 3.7 起，字典按键被添加的顺序保存它们，所以“b”排在“a”之前。<code>sorted(d)</code> 给出排好序的键。遍历字典时不要添加或删除键：Python 会引发 <code>RuntimeError</code>。可以改为遍历 <code>list(d)</code>。</p>`,
    cam: cam('items'), lit: 'itemsF', look: {}, scene: 'items',
    fig: "解包后的每一对",
  },
  {
    kicker: '5.4', title: "练习组数", sub: "唯一的元素，没有顺序",
    body: `
      <p class="lede"><b>集合</b>存放没有重复、没有顺序的元素：相当于只有键、没有值的字典。检测 <code>x in s</code> 很快，靠的是哈希，和字典的键一样。</p>
      ${pre(T.sets.code)}
      ${outPre(T.sets)}
      ${tbl(['operation', 'gives'], [["<code>a &amp; b</code>", "同时在两者中的元素（交集）"], ["<code>a | b</code>", "在任意一个中的元素（并集）"], ["<code>a - b</code>", "在 a 中但不在 b 中的元素（差集）"], ["<code>a &lt;= b</code>", "如果 a 的每个元素都在 b 中则为 True（子集）"]])}
      <p><code>set([3, 1, 3, 2])</code> 去掉了重复的 3。图中把每个集合画成一排没有索引编号的元素，因为集合没有位置：<code>a[0]</code> 会引发 <code>TypeError</code>。</p>
      ${pre(T.setops.code)}
      ${outPre(T.setops)}
      <p>想快速找出不同的元素，集合是个好办法：“banana”有 ${so[0].split(' ')[0]} 个不同的字母。空集合写作 <code>set()</code>，因为 <code>{}</code> 是空字典。</p>`,
    cam: cam('sets'), lit: 'setsH', look: {}, scene: 'sets',
    fig: "两者都有、任一有、只有一个有",
  },
  {
    kicker: '5.5', title: "什么可以作键", sub: "可哈希的值",
    body: `
      <p class="lede">键必须是<b>可哈希的</b>：它的哈希值绝不能改变，否则字典会到错误的槽位去找。不能改变的值，比如整数、字符串以及由它们组成的元组，是可哈希的。列表、字典和集合则不是。</p>
      ${pre(T.keys.code)}
      ${outPre(T.keys)}
      <p>由坐标组成的元组适合作网格方格的键。换成列表则会引发 <code>TypeError</code>：列表在存入之后还可能改变，它的哈希值也会随之改变。</p>
      ${pre(T.unhash.code)}
      ${outPre(T.unhash)}
      <p>相等的值有相等的哈希值，所以查找键时可以用任何与它相等的值，而不一定是同一个对象。值则没有这样的规则：字典的值可以是任何东西，包括列表。</p>`,
    cam: cam('keys'), lit: 'keysH', look: {}, scene: 'keys',
    fig: "作键的元组",
  },
  {
    kicker: '5.6', title: "嵌套数据", sub: "字典组成的列表",
    body: `
      <p class="lede">真实的数据是嵌套的：一个记录列表，每条记录是由各字段组成的字典。要从外到里逐层索引。</p>
      ${pre(T.records.code)}
      ${outPre(T.records)}
      <p><code>ada</code> 和 <code>people[0]</code> 指向同一个字典，即第一条记录，<code>people[0]["name"]</code> 是它的名字。循环依次取出每条记录并累加它的 <code>"born"</code> 字段，<code>//</code> 给出整数平均值 ${recAvg}。</p>
      <p>图中画出的列表指向 ${val(T.records, 'people').split('{').length - 1} 个字典，每个字典又指向它的各个值：还是同样的栈帧加箭头的图景，只是又深了一层。JSON 是大多数网络数据采用的格式，可以直接对应到这样的列表和字典（Python 的 <code>json</code> 模块可以读写它）。</p>`,
    cam: cam('records', 0, 0.6, 30), lit: 'recordsH', look: {}, scene: 'records',
    fig: "记录列表",
  },
  {
    kicker: '5.7', title: "读写文件", sub: "with open",
    body: `
      <p class="lede"><code>open(name)</code> 打开一个文本文件，对文件做 <code>for</code> 循环会一次给出一行，每行以换行符结尾。<code>with</code> 在其代码块结束时关闭文件，即使出错也一样。</p>
      ${pre(T.files.code)}
      ${outPre(T.files)}
      <p>文件 <code>scores.txt</code> 有 ${M.FILE.length} 行，每行是一个名字和一个分数。每一行先去掉末尾的换行符，在逗号处拆开并解包；<code>int</code> 把分数文本变成数字。总和依次是 ${totals.join(', ')}。</p>
      ${pre(T.write.code)}
      ${outPre(T.write)}
      <p>模式 <code>"w"</code> 以写入方式打开文件，并替换其中原有的内容（<code>"a"</code> 则在末尾追加）。<code>write</code> 不会添加换行符，所以要自己写 <code>\\n</code>。<code>read()</code> 把整个文件作为一个字符串给出。</p>
      ${pre(T.missing.code)}
      ${outPre(T.missing)}
      <p>打开不存在的文件会引发 <code>FileNotFoundError</code>（第 6 章会讲怎样捕获它）。像 <code>"scores.txt"</code> 这样的相对路径名，会在程序运行所在的文件夹中查找。</p>`,
    cam: cam('files', 0.4, 0.4, 30), lit: 'file', look: {}, scene: 'files',
    fig: "逐行读取文件",
  },
];

const ha = s => M.hashAt(M.U(s, 'hash'));
export const PLATES = {
  ...M.MEM.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  table: { text: `有 ${M.SLOTS} 个槽位的哈希表。键进入槽位 hash(key) % ${M.SLOTS}；如果该槽位已有另一个键，就继续往下走（这里是走到下一个槽位）。查找一个键会沿着同样的路径重走一遍。`,
    facts: s => M.PLACED.filter((_, j) => j < ha(s).done).map(P => [`key ${P.key}`, `slot ${P.slot}${P.tried.length ? ` （槽位 ${P.home} 已被占用）` : ''}`]).concat([['slots', M.SLOTS]]).slice(0, 6) },
  key: { text: "正在存储或查找的键。它的哈希值是根据它的值算出的一个数，决定先看哪里。", facts: s => [['key', ha(s).P.key], ["hash % 8", ha(s).P.home], ["落入", `slot ${ha(s).P.slot}`]] },
  file: { text: `程序所读取的文件，共 ${M.FILE.length} 行文本。对已打开的文件做 for 循环，每一趟取一行。`, facts: () => M.FILE.map((l, i) => [`line ${i + 1}`, l]) },
};
