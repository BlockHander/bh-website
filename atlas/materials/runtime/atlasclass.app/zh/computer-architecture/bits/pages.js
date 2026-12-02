// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const minus = x => String(x).replace('-', '−');
const sup = n => String(n).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d] ?? d).join('');
const big = n => n.toLocaleString('en-US');
const A = M.ADD, W = M.WRAP, O = M.SOVF;

export const PAGES = [
  {
    kicker: "第1章", title: "位与数", sub: "由开关组成的机器如何保存一个数",
    body: `
      <p class="lede">计算机内部只有开关,每个开关要么开,要么关。它存储的一切,从一首歌到一张电子表格,都是用这两种状态写成的。</p>
      <p>一个开关保存一个<b>位</b>(bit),即 0 或 1。八个位组成一个<b>字节</b>,一个字节有 2${sup(M.N)} = ${M.SPAN} 种可能的模式。图中保存的是其中一个:${c(M.bin(M.BYTE))}。</p>
      <p>它是什么意思?这些位本身并不说明。按无符号整数来读,它是 ${M.BYTE}。按文本来读,ASCII 把 ${M.BYTE} 对应到字母 ${c(`'${M.BYTE_CHAR}'`)}。写给人看,它是 ${c(M.hex(M.BYTE))}。含义来自使用这些位的指令,而不来自位本身。</p>
      <p>这一章讲保存数的各种位模式:正整数、负整数和小数。每种格式的位数是固定的,这个限制正是出现意外的地方:和会绕回、正数会变成负数、小数无法精确保存。</p>`,
    cam: { target: [ST.byte, 1.4, 0], az: 0, el: 8, dist: 56 }, lit: 'readings', look: {}, scene: 'byte',
    fig: "一个字节，三种读法",
  },
  {
    kicker: '1.1', title: "二进制位权", sub: "每一位的权是它右边一位的两倍",
    body: `
      <p class="lede">十进制各位的权是 1、10、100。二进制各位的权是 1、2、4、8 等等:每一位是它右边一位的 2 倍。</p>
      <p>在 8 位数中,各位的权依次是 ${M.WEIGHTS.join(', ')}。最左边的是<b>最高有效位</b>,最右边的是<b>最低有效位</b>。数值等于所有为 1 的位对应的权之和:</p>
      <p>${c(M.bin(M.PLACE))} = ${M.PLACE_TERMS.join(' + ')} = <b>${M.PLACE}</b></p>
      <p>图中从左到右读取各位,并把每个权加到累计总和上。</p>
      <p><b>十进制转二进制。</b>不断除以 2;把余数从最后一个读到第一个,就是各个位:</p>
      ${tbl(['number', '÷ 2', 'remainder'], M.DIVS.map(([x, q, r]) => [x, q, r]))}
      <p>从下往上读:${c(M.DIVS.map(d => d[2]).reverse().join(''))}。对 <i>n</i> 位来说,无符号数的最大值是 2${sup('n')} − 1:8 位是 ${M.SPAN - 1},16 位是 ${big(2 ** 16 - 1)},32 位是 ${big(2 ** 32 - 1)}。</p>`,
    cam: { target: [ST.place, 1.4, 0], az: 0, el: 8, dist: 45 }, lit: 'sum', look: {}, scene: 'place',
    fig: "把各位的权相加",
  },
  {
    kicker: '1.2', title: "十六进制", sub: "每个数字对应四位",
    body: `
      <p class="lede">很长的一串位难读,也容易抄错。十六进制(基数 16)每次写四位。</p>
      <p>四位(一个<b>半字节</b>)有 16 种模式,正好对应 16 个十六进制数字:0–9,再用 A、B、C、D、E、F 表示 10 到 15。所以每个十六进制数字代表一个半字节,一个字节总是两个十六进制数字。</p>
      <p>把 ${c(M.bin(M.PLACE))} 拆成 ${c(M.bitsOf(M.NIBBLES[0], 4).join(''))} 和 ${c(M.bitsOf(M.NIBBLES[1], 4).join(''))}:${M.NIBBLES[0]} 是 ${c(M.HEX_DIGIT(M.NIBBLES[0]))},${M.NIBBLES[1]} 是 ${c(M.HEX_DIGIT(M.NIBBLES[1]))},所以这个字节是 ${c(M.hex(M.PLACE))}。检验:${M.NIBBLES[0]} × 16 + ${M.NIBBLES[1]} = ${M.PLACE}。</p>
      <p>前缀 ${c('0x')} 在 C、Java、Python 和汇编中表示十六进制数。凡是需要把位展示给人看的地方,你都会遇到十六进制:内存地址(${c('0x7FFC0010')})、机器指令,以及网页颜色,其中 #3D63A8 是三个字节:红 ${M.RGB[0]}、绿 ${M.RGB[1]}、蓝 ${M.RGB[2]}。</p>
      ${tbl(['binary', 'hex', 'decimal'], [[c('1001'), '9', 9], [c('1010'), 'A', 10], [c('1100'), 'C', 12], [c('1111'), 'F', 15]])}`,
    cam: { target: [ST.hex, 0.6, 0], az: 0, el: 8, dist: 42 }, lit: 'hexdigits', look: {}, scene: 'hex',
    fig: "一个字节写成两个十六进制数字",
  },
  {
    kicker: '1.3', title: "二进制加法", sub: "进位向左传递",
    body: `
      <p class="lede">二进制加法就是你在学校学过的竖式加法,只不过只有两个数字。</p>
      <p>在每一列,把两个位和从低位送来的进位相加。四种情况:</p>
      ${tbl(["该列的和", 'write', "向高位进位"], [['0', '0', '0'], ['1', '1', '0'], ["2(二进制 10)", '0', '1'], ["3(二进制 11)", '1', '1']])}
      <p>图中从右边开始逐列计算 ${A.a} 加 ${A.b}。红色的进位每一步向左移动一列:</p>
      <p>${c(M.bin(A.a))} + ${c(M.bin(A.b))} = ${c(M.bin(A.sum))} = ${A.sum}</p>
      <p>这就是硬件中加法的全部。第 2 章用逻辑门来搭建它:每一列一个小电路,即<b>全加器</b>,每个进位接到下一列。因为进位可能穿过每一列,位数很宽的加法器需要时间才能稳定,这关系到处理器能跑多快。</p>`,
    cam: { target: [ST.add, 2.0, 0], az: 0, el: 8, dist: 42 }, lit: 'carries', look: {}, scene: 'add',
    fig: "带进位的加法",
  },
  {
    kicker: '1.4', title: "无符号溢出", sub: "超过 255 后,计数从 0 重新开始",
    body: `
      <p class="lede">寄存器保存的位数是固定的。当一个和需要多一位时,这一位无处可去。</p>
      <p>把每个 8 位模式排在一个轮盘上,0 在最上方,顺时针数到 ${M.SPAN - 1}。加法是顺时针移动。超过 ${M.SPAN - 1} 后,下一步又回到 0,就像汽车的里程表。</p>
      <p>${W.a} + ${W.b} = ${W.true} 需要 9 位(${c(W.true.toString(2))})。寄存器只保留低 8 位:${c(M.bin(W.kept))} = <b>${W.kept}</b>。丢掉的那一位就是<b>进位输出</b>。</p>
      <p>一般来说,<i>n</i> 位的和等于真实的和<b>对 2${sup('n')} 取模</b>:这里是 ${W.true} − ${M.SPAN} = ${W.kept}。无符号溢出恰好发生在最高位有进位输出的时候。</p>
      <p>C 和 C++ 规定无符号算术正是这样绕回的;在有标志位的处理器上,硬件用<b>进位标志</b>来报告它(x86 和 Arm 有,RISC-V 则交给一次比较来完成)。对电路来说,溢出不是错误:它就是固定位宽的含义。</p>`,
    cam: { target: [ST.wrap + 1.6, 1.0, 0], az: 0, el: 6, dist: 56 }, lit: 'pointer', look: {}, scene: 'wrap',
    fig: "无符号轮盘",
  },
  {
    kicker: '1.5', title: "补码", sub: "同一个轮盘上的负数",
    body: `
      <p class="lede">为了保存负数,所有现代处理器都使用<b>补码</b>(two’s complement):还是同一个轮盘,只是把它的左半边读成负数。</p>
      <p>从 0 逆时针数是递减:从 ${c('0000 0000')} 退一步是 ${c('1111 1111')},所以这个模式表示 −1。从 ${c('1000 0000')} 到 ${c('1111 1111')} 的模式是 −128 到 −1。8 位有符号数的范围是 <b>${minus(M.RANGE[0])} 到 ${M.RANGE[1]}</b>;对 <i>n</i> 位,范围是 −2${sup('n−1')} 到 2${sup('n−1')} − 1。</p>
      <p>两个结论。最高位恰好在数为负时是 1,所以它可以当作<b>符号位</b>。而且最高位的权是 −128 而不是 128:${c(M.bin(M.NEG_OUT))} = −128 + ${M.NEG_OUT - 128} = ${minus(M.signed(M.NEG_OUT))}。</p>
      <p><b>求相反数</b>时,把每一位取反再加 1:</p>
      ${tbl(['step', 'bits', 'value'], [['42', c(M.bin(M.NEG)), M.NEG], ['invert', c(M.bin(M.NEG_INV)), minus(M.signed(M.NEG_INV))], ["加 1", c(M.bin(M.NEG_OUT)), minus(M.signed(M.NEG_OUT))]])}
      <p>为什么可行:一个数与它的按位取反相加,结果全是 1,也就是 −1,所以取反得到的是 −<i>x</i> − 1,再加 1 就得到 −<i>x</i>。好处是加法器不需要任何改动:无符号加法和有符号加法是同一个电路,只是读法不同。</p>`,
    cam: { target: [ST.twos + 1.4, 1.0, 0], az: 0, el: 6, dist: 56 }, lit: 'negate', look: {}, scene: 'twos',
    fig: "求 42 的相反数",
  },
  {
    kicker: '1.6', title: "有符号溢出", sub: "两个正数相加得到负数时",
    body: `
      <p class="lede">在有符号轮盘上,危险的边界不在最上方,而在最下方,在 ${M.RANGE[1]} 和 ${minus(M.RANGE[0])} 之间。</p>
      <p>${O.a} + ${O.b} = ${O.true},超过了 ${M.RANGE[1]}。加法器给出 ${c(M.bin(O.kept))},与无符号 ${O.kept} 的位相同,但按有符号读是 <b>${minus(O.read)}</b>。两个正数得到了一个负数。</p>
      <p>规则:<b>只有当两个操作数符号相同、而结果的符号不同时,才发生有符号溢出。</b>一正一负相加永远不会溢出:结果落在两数之间。越过轮盘顶端,从 −1 到 0,是没问题的:${minus(M.SOK.a)} + ${M.SOK.b} = ${M.SOK.read},有进位输出但没有溢出。</p>
      ${tbl(['sum', "向高位进位", "有符号溢出"], [[`${O.a} + ${O.b}`, 'no', 'yes'], [`${minus(M.SOK.a)} + ${M.SOK.b}`, 'yes', 'no']])}
      <p>所以进位输出表示无符号溢出,符号规则表示有符号溢出;它们是不同的事件。在 C 中,有符号溢出是未定义行为,真实的程序错误就由此而来:一个增长超过其类型最大值的计数器会变成负数。</p>`,
    cam: { target: [ST.sovf + 0.6, 1.0, 0], az: 0, el: 6, dist: 52 }, lit: 'opointer', look: {}, scene: 'sovf',
    fig: "越过溢出线",
  },
  {
    kicker: '1.7', title: "移位", sub: "乘以和除以 2 的幂",
    body: `
      <p class="lede">把每一位向左移一位,数就翻倍,就像在十进制数后面添一个 0 就乘以 10。</p>
      <p><b>左移</b> <i>k</i> 位(${c('<<')})把各位向左移动 <i>k</i> 位,右边补入 0,相当于乘以 2${sup('k')}:${M.SHL.x} ${c('<<')} ${M.SHL.k} = ${M.SHL.out},即 ${M.SHL.x} × ${2 ** M.SHL.k}。被挤出左端的位会丢失,所以这也可能溢出。</p>
      <p><b>右移</b>有两种,因为要决定左边补入什么:</p>
      <ul><li><b>逻辑右移</b>补入 0:适用于无符号数。${c(M.bin(M.SRL.x))} 变成 ${c(M.bin(M.SRL.out))} = ${M.SRL.out}。</li>
      <li><b>算术右移</b>复制符号位:适用于有符号数。同样的 ${c(M.bin(M.SRA.x))}(−${M.NEG})变成 ${c(M.bin(M.SRA.out))} = ${minus(M.signed(M.SRA.out))}。</li></ul>
      <p>算术右移 <i>k</i> 位相当于除以 2${sup('k')},并向 −∞ 取整:−7 ${c('>>')} 1 得 −4,而不是 −3。RISC-V 两种都有:${c('srl')} 和 ${c('sra')}。</p>
      <p>编译器把乘以常数的运算变成移位和加法,因为移位是一个很廉价的操作:<i>x</i> × 10 = (<i>x</i> ${c('<<')} 3) + (<i>x</i> ${c('<<')} 1)。</p>`,
    cam: { target: [ST.shift, 1.4, 0], az: 0, el: 8, dist: 42 }, lit: 'sra', look: {}, scene: 'shift',
    fig: "向左和向右移位",
  },
  {
    kicker: '1.8', title: "浮点数", sub: "IEEE 754:二进制的科学记数法",
    body: `
      <p class="lede">对于小数以及很大或很小的数,处理器使用二进制科学记数法,其标准是 <b>IEEE 754</b>。</p>
      <p>一个数写成 ±1.<i>f</i> × 2${sup('e')},32 位<b>单精度</b>浮点数保存三个字段:</p>
      ${tbl(['field', 'bits', 'holds'], [['sign', M.F.sign, "0 表示正,1 表示负"], ['exponent', M.F.exp, `<i>e</i> + ${M.F.bias}(偏置),这样负指数不需要符号`], ['fraction', M.F.frac, "二进制小数点后的各位;前面的 1 是隐含的"]])}
      <p><b>编码 ${minus(M.FLT)}。</b>用二进制表示,6.25 是 ${c('110.01')} = ${c('1.1001')} × 2${sup(M.FLT_POW)}。于是:</p>
      <ul><li>符号 ${M.FLT_S}(负);</li><li>指数 ${M.FLT_POW} + ${M.F.bias} = ${M.FLT_E} = ${c(M.bin(M.FLT_E))};</li><li>尾数 ${c('1001')} 后面跟 19 个 0。</li></ul>
      <p>全部 32 位:${c(M.hex(M.FLT_BITS, 8))}。解码则反过来:(−1)${sup(M.FLT_S)} × ${M.FLT_SIG} × 2${sup(M.FLT_POW)} = ${minus(M.FLT)}。</p>
      <p>指数全为 0 和全为 1 的模式被保留:全 0 用于零和极小的<b>非规格化</b>数,全 1 用于 ±无穷大和 NaN(“不是数”,即 0 ÷ 0 的结果)。64 位<b>双精度</b>有 11 位指数(偏置 1023)和 52 位尾数。</p>`,
    cam: { target: [ST.float - 1.0, 1.6, 0], az: 0, el: 8, dist: 50 }, lit: 'decode', look: {}, scene: 'float',
    fig: "−6.25 的 32 位浮点表示",
  },
  {
    kicker: '1.9', title: "舍入与精度", sub: "浮点数之间的间隔会变大",
    body: `
      <p class="lede">浮点数的尾数位数是固定的,所以在每个 2 的幂与下一个之间,它只能表示这么多个值,且间隔均匀。</p>
      <p>图中是一个尾数为 ${M.TOY.frac} 位的玩具浮点数:从 2${sup('e')} 到 2${sup('e+1')} 的每一段有 ${2 ** M.TOY.frac} 个值。在 1 和 2 之间,它们相隔 ${M.GAP(0)};在 8 和 16 之间,相隔 ${M.GAP(3)}。间隔在每个 2 的幂处翻倍,所以<b>相对</b>精度保持不变。要求表示的值若落在两个值之间,就舍入到较近的那一个。</p>
      <p>单精度浮点数有 23 位尾数,所以有 24 位有效位。超过 2${sup(24)} = ${big(M.BIG)} 后,间隔是 2,${big(M.BIG + 1)} 被存成 ${big(M.BIG_NEXT)}。这大约是 7 位十进制有效数字的精度;双精度约有 16 位。</p>
      <p><b>小数并不精确。</b>二进制中的 0.1 会无限循环(${c('0.000110011001…')}),就像十进制中的 1/3。浮点数保存它能表示的最接近的值:${M.TENTH.toPrecision(12)}…。这就是为什么在双精度中 0.1 + 0.2 得到 ${M.SUM},为什么代码比较浮点数应该留有容差而绝不用 ${c('==')},也是为什么金额要用整数分来计算。</p>`,
    cam: { target: [ST.gaps - 0.4, 0.6, 0], az: 0, el: 8, dist: 46 }, lit: 'asked', look: {}, scene: 'gaps',
    fig: "浮点数能表示的值",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  byte0: { text: `一个字节:八位,${M.SPAN} 种模式。各位的权依次是 ${M.WEIGHTS.join(', ')}。`, facts: () => [['bits', M.bin(M.BYTE)], ['patterns', M.SPAN]] },
  readings: { text: "同样的位,三种读法。由使用它们的指令来决定用哪一种。", facts: () => M.READINGS.map(([a, b]) => [a, b]) },
  placebits: { text: "每个 1 贡献它所在位的权;每个 0 什么也不贡献。", facts: () => [['bits', M.bin(M.PLACE)], ["为 1 的位的权", M.PLACE_TERMS.join(' + ')]] },
  sum: { text: "累计总和,刻度从 0 到 256。", facts: s => [["到目前为止", M.placeAt(at(s, 'place')).sum], ["全部八位", M.PLACE]] },
  nibbles: { text: "四位有 16 种模式:正好是一个十六进制数字。", facts: () => M.NIBBLES.map((n, h) => [h ? "低半字节" : "高半字节", `${M.bitsOf(n, 4).join('')} = ${n}`]) },
  hexdigits: { text: "十六进制数字 0–9 和 A–F(10–15):每字节两个。", facts: () => [['byte', M.hex(M.PLACE)], ['decimal', `${M.NIBBLES[0]} × 16 + ${M.NIBBLES[1]} = ${M.PLACE}`]] },
  addends: { text: "要相加的两个数。", facts: () => [['A', `${M.bin(A.a)} = ${A.a}`], ['B', `${M.bin(A.b)} = ${A.b}`]] },
  carries: { text: "和为 2 或 3 的一列写下它的低位,并向下一列进位 1。", facts: s => [["已完成的列", Math.min(M.addAt(at(s, 'add')).k, M.N)], ["值为 1 的进位", M.ADD_C.slice(1).filter(Boolean).length]] },
  sumrow: { text: "和,从右边起逐列写出。", facts: () => [['sum', `${M.bin(A.sum)} = ${A.sum}`]] },
  wheel: { text: `8 位的全部 ${M.SPAN} 种模式。加法顺时针移动;${M.SPAN - 1} 之后又是 0。`, facts: () => [['range', `0 到 ${M.SPAN - 1}`]] },
  pointer: { text: `${W.a} + ${W.b}:指针越过 ${M.SPAN - 1},落在 ${W.kept}。`, facts: s => [['now', M.wrapAt(at(s, 'wrap')).v], ["真实的和", W.true], ['kept', `${W.true} 对 ${M.SPAN} 取模 = ${W.kept}`]] },
  word8: { text: "寄存器保留 8 位。第九位,即进位输出,会丢失(或保存在标志位中)。", facts: s => { const w = M.wrapAt(at(s, 'wrap')); return [['bits', M.bin(w.v)], ["向高位进位", w.passed ? 1 : 0]]; } },
  swheel: { text: `同样的模式按补码来读:${minus(M.RANGE[0])} 到 ${M.RANGE[1]}。每个负数的最高位都是 1。`, facts: () => [['range', `${minus(M.RANGE[0])} to ${M.RANGE[1]}`], ['−1', M.bin(255)]] },
  negate: { text: "求相反数:把每一位取反,再加 1。", facts: () => [['42', M.bin(M.NEG)], ['inverted', M.bin(M.NEG_INV)], ['−42', `${M.bin(M.NEG_OUT)} (${M.hex(M.NEG_OUT)})`]] },
  owheel: { text: `有符号溢出就是越过 ${M.RANGE[1]} 与 ${minus(M.RANGE[0])} 之间的界线。从 −1 到 0 则没有问题。`, facts: () => [["溢出的条件", "两个操作数符号相同,结果的符号相反"]] },
  opointer: { text: `${O.a} + ${O.b}:真实的和 ${O.true} 放不下,这些位读作 ${minus(O.read)}。`, facts: s => [['now', minus(M.signed(M.sovfAt(at(s, 'sovf')).v))], ['bits', M.bin(O.kept)]] },
  shl: { text: "左移 k 位:乘以 2ᵏ,右边补入 0。", facts: () => [['before', `${M.bin(M.SHL.x)} = ${M.SHL.x}`], ['after', `${M.bin(M.SHL.out)} = ${M.SHL.out}`]] },
  sra: { text: "算术右移:复制符号位,所以负数仍是负数。", facts: () => [['before', `${M.bin(M.SRA.x)} = −${M.NEG}`], ['after', `${M.bin(M.SRA.out)} = ${minus(M.signed(M.SRA.out))}`], ["改为逻辑右移", `${M.bin(M.SRL.out)} = ${M.SRL.out}`]] },
  fields: { text: "单精度:1 位符号,8 位指数,23 位尾数。", facts: () => [['bits', M.hex(M.FLT_BITS, 8)], ['value', minus(M.FLT)]] },
  decode: { text: `值 = (−1)^s × 1.f × 2^(指数 − ${M.F.bias})。`, facts: () => [['sign', M.FLT_S], ['exponent', `${M.FLT_E} − ${M.F.bias} = ${M.FLT_POW}`], ['significand', M.FLT_SIG]] },
  line: { text: `尾数为 ${M.TOY.frac} 位的玩具浮点数的所有值:间隔在每个 2 的幂处翻倍。`, facts: () => M.TOY.e.map(e => [`${2 ** e} to ${2 ** (e + 1)}`, `gap ${M.GAP(e)}`]) },
  asked: { text: "要求表示的值,以及格式中最接近它的值。", facts: s => { const x = M.gapsAt(at(s, 'gaps')).x; const r = M.TOY_VALS.reduce((b, c) => Math.abs(c - x) < Math.abs(b - x) ? c : b); return [['asked', x.toFixed(3)], ['stored', r], ['error', Math.abs(r - x).toFixed(3)]]; } },
};
