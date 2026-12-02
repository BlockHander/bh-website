// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const neg = v => v < 0 ? `−${-v}` : `${v}`;
const G = k => M.ANAT.find(a => a.key === k);
const LV = k => M.LEVELS.find(l => l.key === k);
const SK = k => M.STAGES.find(s => s.key === k);
const rat = s => { const k = M.strokes(s.ratio, s.stress); return (k.thick / k.thin).toFixed(1); };
const f = j => `f/${M.F_MARK[j]}`, t = k => `${M.T_MARK[k]} s`;
const m1 = x => (x / 1000).toFixed(2);
const DZ = (fl, N) => M.dof(fl, N);
const [w300, h300] = M.printIn(300), [w150, h150] = M.printIn(150);
const loc = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "第 5 章", title: "文字与图像", sub: "字形、版面、摄影、数字图像、版画",
    body: `
      <p class="lede">一张海报、一本书的封面、一张照片、一幅丝网印刷：2-D 设计的大部分都由两样东西构成，文字和图像，以及把它们一起放到平面上的种种决定。</p>
      <p>图中是一张建立在网格上的海报。标题（红色）是最大、最粗的文字，所以读者的视线（蓝色）首先落在那里；然后跳到图像，再到副标题，再到正文。每一次停留是一次<b>注视</b>，每一次跳动是一次<b>扫视</b>。大小、粗细和位置决定顺序：这个顺序就是<b>层次</b>，是 AP 评分标准中提到的 2-D 技能之一。</p>
      <p>本章讲的是这类作品背后的材料和工艺：字母怎样构成和度量，字体怎样分类、定大小、定间距和对齐，什么使它清晰易辨、便于阅读，以及它怎样与图像结合；相机的光圈、快门速度和 ISO 怎样决定曝光，什么决定景深；栅格图像和矢量图像、分辨率、图层和蒙版；以及版画和拼贴。</p>
      <p>College Board 的课程说明在 2-D 作品集可选的范围里列出了“graphic design, digital imaging, photography, collage, fabric design, weaving, fashion design, fashion illustration, painting, and printmaking”。你提交的每张图像，还要写明它的材料（${M.FIELDS.materials} 个字符）、过程和数字工具（${M.FIELDS.digital} 个字符），所以准确知道自己所用东西的名称很重要。</p>`,
    cam: { target: [ST.poster + 1.4, 8, 0], az: -8, el: 2, dist: 48 }, lit: 'pHead', look: {}, scene: 'poster',
    fig: "网格上的文字与图像",
  },
  {
    kicker: '5.1', title: "字母的结构", sub: "基线、x 高度、大写字母高度、上伸部、下伸部、字怀、衬线",
    body: `
      <p class="lede">字体是画在一组水平参考线上的，它的字母共用一些有名称的部分。设计师用这些名称来比较字体，你也可以用它们准确说明自己改了什么。</p>
      <ul>
        <li><b>基线</b>：字母所在的那条线。</li>
        <li><b>x 高度</b>：没有上伸部的小写字母的高度，以 x 来量。</li>
        <li><b>大写字母高度</b>：平顶大写字母（如 H）的高度。</li>
        <li><b>上伸部</b>：b、d、f、h、k、l 超出 x 高度的部分，常常略高于大写字母高度。</li>
        <li><b>下伸部</b>：g、j、p、q、y 垂到基线以下的部分。</li>
        <li><b>字怀</b>：字母完全或部分围住的空间，如 o、d 和 p 的内部。</li>
        <li><b>衬线</b>：主笔画末端的短收笔。主要的竖笔画叫<b>竖干</b>；H 的横笔画叫<b>横杠</b>；d 和 p 的圆形部分叫<b>字碗</b>。</li>
      </ul>
      <p>字体用<b>em</b>（字身的高度）的分数来度量一切。在图中这套虚构的字体里，每个 em 有 ${loc(M.EM)} 个单位，大写字母高度是 ${M.MET.cap}，x 高度是 ${M.MET.xh}，上伸部是 ${M.MET.asc}，下伸部是 ${neg(M.MET.desc)}。像 o 这样的圆形字母会略微超出基线和 x 高度（这里超出 ${M.MET.over} 个单位），这种<b>溢出</b>使它们看起来不比平头的字母小。</p>
      <p>文字的磅数度量的是 em，而不是某一个字母。所以同样字号的两种字体，看起来大小可能不同：x 高度大（这里是大写字母高度的 ${pc(M.XRATIO)}）的字体看起来更大，字号更小时也依然易辨，不像 x 高度只有大写字母高度一半的字体。</p>`,
    cam: { target: [ST.anatomy + 0.6, 2.8, 0], az: -4, el: 4, dist: 86 }, lit: 'measure', look: {}, scene: 'anatomy',
    fig: "字母与它们的参考线",
  },
  {
    kicker: '5.1', title: "笔画对比与重心", sub: "粗与细，以及圆形字母的轴线",
    body: `
      <p class="lede">仔细看一个 o。在许多字体里，它的两侧粗，顶部和底部细，像用宽头笔写出来的。笔画变化的程度是它的<b>对比</b>；穿过最细处的轴线是它的<b>重心</b>。</p>
      <p>图中的 o 和 l 经过四个阶段：粗笔画（蓝色）保持不变，细笔画（红色）在变化：</p>
      ${tbl(['stage', "粗 : 细", 'stress', 'example'], M.STAGES.map(s => [s.name, `约 ${rat(s)} : 1`, s.stress ? `偏离垂直线 ${s.stress}°` : 'upright', s.eg]))}
      <ul>
        <li><b>等线体</b>：笔画粗细一致，没有对比。大多数无衬线体接近这种。</li>
        <li><b>旧式体</b>以文艺复兴时期的钢笔字为蓝本，对比适中，重心<b>倾斜</b>，向左偏，这是倾斜握持宽头笔留下的角度。</li>
        <li>18 世纪的<b>过渡体</b>加大了对比，重心几乎竖直。</li>
        <li><b>现代体</b>（Didone）出现在 1800 年前后，走到极端：发丝般的细笔画、粗重的粗笔画、垂直的重心、细而平的衬线。</li>
      </ul>
      <p>对比影响用途。高对比的字体在大字号时光彩夺目，但发丝线在字号小或在屏幕上时会变细、断开；低对比的字体在小字号和远处依然稳固。衬线随细笔画而变：在 Didone 体里与细笔画一样纤细，在无衬线体里则没有。</p>`,
    cam: { target: [ST.contrast - 0.2, 5.2, 0], az: -6, el: 4, dist: 40 }, lit: 'stress', look: {}, scene: 'contrast',
    fig: "粗、细与重心",
  },
  {
    kicker: '5.2', title: "字体分类", sub: "衬线体、无衬线体、粗衬线体、手写体、展示体；字体家族与字重",
    body: `
      <p class="lede">字体按笔画的形状分成几个大类。说出类别，就能在没人读出一个字之前，告诉读者、客户或 AP 评阅者这套字体是什么“声音”。</p>
      ${tbl(['class', "特征", "例如", "常用于"], M.CLASSES.map(c => [c.name, c.text, c.eg, c.use]))}
      <p>图中每一类各排了一个小写 n。注意差别大多集中在几个地方：笔画的末端（有弧度的衬线、粗衬线、没有衬线）、竖干与拱形之间的对比，以及手写体的角度和连接。</p>
      <p><b>字体</b>（typeface）是设计本身；<b>字体家族</b>汇集它的各种版本：字重如 ${M.WEIGHTS.map(([n, w]) => `${n.toLowerCase()} (${w})`).join(', ')}，字宽（窄体、宽体）和斜体。在同一个家族里工作，或搭配两种对比鲜明的字体（比如正文用衬线体、标题用无衬线体），能使版面既有<b>统一</b>又有足够的<b>变化</b>。两种几乎相像的字体看上去像是失误，而不是选择。</p>
      <p>严格说，<b>字型</b>（font）是一种字体的一个样式（Garamond 粗斜体）；如今这两个词常常通用。</p>`,
    cam: { target: [ST.classes, 3.4, 0], az: -3, el: 6, dist: 78 }, lit: 'pick', look: {}, scene: 'classes',
    fig: "同一个 n，五种类别",
  },
  {
    kicker: '5.3', title: "大小、字重与层次", sub: "磅和派卡；读者能看出的层次",
    body: `
      <p class="lede">读者按一定顺序读完一页，这个顺序由设计师设定。最有力的工具是大小和字重：又大又粗的先读，又小又细的最后读。</p>
      <p>文字用<b>磅</b>度量：每英寸 ${M.PT_IN} 磅，每<b>派卡</b> ${M.PT_PICA} 磅（所以 6 派卡为 1 英寸）。印刷的正文通常是 9 到 12 磅；标题可以更大。</p>
      <p>图中的页面一开始每一级都一样：${M.FLAT.pt} pt，常规字重。没有什么告诉读者从哪里开始。然后各个层次分开：</p>
      ${tbl(['level', 'size', 'weight'], M.LEVELS.map(l => [l.name, `${l.pt} pt`, `${l.wt}${l.wt === 700 ? ' (bold)' : ' (regular)'}`]))}
      <p>标题是正文大小的 ${LV('head').pt / LV('body').pt} 倍，副标题是 ${LV('sub').pt / LV('body').pt} 倍：级差大到让人看出是有意为之。级差太接近（12 和 13 pt）会被当作错误。大小、字重、颜色、位置和元素周围的空间都会增加它的等级，而且可能互相抵消：灰色页面上一个小的红字，可以比一个大的灰字更靠前。</p>
      <p><b>层次</b>是 AP 评分标准中的 2-D 技能之一，不只适用于文字。任何构图都有观看的顺序；在有文字的设计里，文字的层次是你最能刻意建立这一顺序的地方。</p>`,
    cam: { target: [ST.hier, 6.2, 0], az: -6, el: 2, dist: 44 }, lit: 'head', look: {}, scene: 'hier',
    fig: "从平淡到三个层次",
  },
  {
    kicker: '5.4', title: "字距调整、字间距和行距", sub: "字母之间、词语之间、行与行之间的空间",
    body: `
      <p class="lede">文字既是字母，也是字母周围的空间。有三种控制方式，各自解决不同的问题。</p>
      <ul>
        <li><b>字距调整</b>（kerning）调整某一对特定字母之间的空间。有些字母对，如 ${M.KERN.pair}、To 和 LT，由于形状，在默认间距下会留出空洞。图中 V 向 A 的空间移进 ${neg(M.KERN.kern)} 个单位（千分之一 em），它的身体与 A 重叠。</li>
        <li><b>字间距调整</b>（tracking，字母间距）对一段文字中每两个字母之间都加上或去掉相同的空间。图中把单词 ${M.TRACK.word} 的字间距从 ${neg(M.TRACK.lo)} 调到 +${M.TRACK.hi}。大号展示文字通常略微收紧更好看；小型大写字母和全大写的行通常需要正的字间距。</li>
        <li><b>行距</b>（leading，与“bedding”押韵）是一条基线到下一条基线的距离，得名于排铅字时放在金属字行之间的铅条。写法是字号/行距：${M.LEAD.size}/${M.LEAD.steps[1]} 表示 ${M.LEAD.size} 磅的字，基线到基线 ${M.LEAD.steps[1]} 磅。许多排版软件默认取字号的 ${pc(M.LEAD.auto)}。${M.LEAD.size}/${M.LEAD.steps[0]} 是密排；${M.LEAD.size}/${M.LEAD.steps[2]} 是松排。</li>
      </ul>
      <p>行距太小，行会挤在一起，上伸部和下伸部相撞；行距太大，行会散开变成条纹。行越长，需要的行距越大，眼睛才能找到下一行的开头。</p>
      <p>这些都是关于<b>空间</b>和<b>节奏</b>的选择。在书面回答中，“I tightened the tracking of the title so it reads as one shape”（我收紧了标题的字间距，使它读成一个整体形状）描述的是一种过程；“I changed the font”（我换了字体）则不是。</p>`,
    cam: { target: [ST.spacing + 0.6, 3.4, 0], az: -4, el: 4, dist: 80 }, lit: 'kernAmt', look: {}, scene: 'spacing',
    fig: "字距调整、字间距、行距",
  },
  {
    kicker: '5.5', title: "对齐与版面网格", sub: "页边距、栏与栏间距；左对齐、居中、两端对齐",
    body: `
      <p class="lede">网格是一组看不见的线，页面上的每个元素都对齐到它们上面。这就是为什么设计良好的杂志即使没有两页相同，也让人感觉有条理。</p>
      <p>图中的页面是美国信纸尺寸，${M.PAGE.w} × ${M.PAGE.h} 点，页边距 ${M.PAGE.margin} 点，分为 ${M.PAGE.cols} 栏，栏间以 ${M.PAGE.gutter} 点的<b>栏间距</b>隔开。每栏宽 (${M.PAGE.w} − 2 × ${M.PAGE.margin} − ${M.PAGE.cols - 1} × ${M.PAGE.gutter}) ÷ ${M.PAGE.cols} = ${M.COL} 点。一个元素可以跨任意整数栏：图像跨四栏（${M.span(4)} 点，包含其中的栏间距），文字块跨两栏或三栏。</p>
      <p>因为所有东西共用同样的边缘，所以即使相隔很远，各部分也彼此相关：网格通过<b>重复</b>和<b>联系</b>带来<b>统一</b>，又在每个元素占几栏上留出<b>变化</b>的余地。有意识地打破一次网格，是制造<b>强调</b>的一种方法。</p>
      <p>每个文字块里的文字按四种方式之一对齐，依次演示：</p>
      ${tbl(['alignment', "作用"], M.ALIGN.map(a => [a.name, a.text]))}`,
    cam: { target: [ST.grid, 8.4, 0], az: -5, el: 2, dist: 54 }, lit: 'gText', look: {}, scene: 'grid',
    fig: "六栏，四种对齐",
  },
  {
    kicker: '5.6', title: "易辨性与易读性", sub: "分辨字母；轻松读完一段文字",
    body: `
      <p class="lede">这两个词常常混用，但它们指的是不同的东西，取决于不同的方面。</p>
      <ul>
        <li><b>易辨性</b>（legibility）是区分一个字符与另一个字符的难易程度。它取决于字体的设计：宽大的 x 高度、开阔的字怀、容易混淆的字符（如大写 I、小写 l 和数字 1，或 rn 与 m）有清楚的区别。展示字体可以很醒目，却仍然难辨。</li>
        <li><b>易读性</b>（readability）是整段文字逐行读下去的难易程度。它取决于文字怎样排：大小、行长、行距、对齐，以及文字与底色之间的明度对比。</li>
      </ul>
      <p>图中把一段 ${M.WORDS.length} 个词的虚构段落重新排列，行长，即<b>行宽</b>（measure），从 ${M.MEASURE.min} 扫到 ${M.MEASURE.max} 个字符。在 ${M.MEASURE.min} 时，它断成 ${M.flow(M.MEASURE.min).length} 个短行，眼睛不停地跳；在 ${M.MEASURE.max} 时，它是 ${M.flow(M.MEASURE.max).length} 个长行，眼睛回行时会迷失位置。罗伯特·布林赫斯特（Robert Bringhurst）的 <i>The Elements of Typographic Style</i>（1992）认为单栏的舒适行长是 ${M.MEASURE.lo} 到 ${M.MEASURE.hi} 个字符（蓝色），${M.MEASURE.ideal} 个字符最理想。</p>
      <p>明度对比同样重要：浅色底上的深色文字最容易读；深色底上的浅色文字（<b>反白</b>）需要稍大或稍粗；文字压在繁杂的照片上会失去<b>图底</b>关系，可能无法阅读。排得不好的易辨字体可能读不下去，排得好的不太易辨的字体反而可以轻松阅读。</p>`,
    cam: { target: [ST.read - 0.2, 4.4, 0], az: -5, el: 2, dist: 50 }, lit: 'mMark', look: {}, scene: 'read',
    fig: "一段文字，多种行长",
  },
  {
    kicker: '5.7', title: "文字与图像在一起", sub: "图注、叠加、绕排、文字作为图像；并置",
    body: `
      <p class="lede">当文字和图片共用一个平面时，每一方都会改变另一方的含义。设计师决定谁主导、它们如何接触，以及它们是否一致。</p>
      ${tbl(['relationship', "发生了什么"], M.MODES.map(m => [m.name, m.text]))}
      <p>图中让同一个标题、图注、文字块和一张虚构的照片依次呈现这四种方式。在叠加中，文字放在深色的山丘上；<b>衬底</b>，一条半透明的深色带，放在文字后面，保持它的明度对比。在绕排中，行在图像旁边缩短，所以文字和图像构成一个形状。在最后一种中，两个字母占满海报，照片缩小，放进 o 的字怀里：文字变成了图像。</p>
      <p>文字还可以<b>锚定</b>一幅图片，缩小它可能表达的意思（符号学家罗兰·巴特的术语，出自《图像的修辞》，1964）：一张空街的照片，配上“周日早晨”和配上“宵禁”的图注，意思不同。把一个词放在与它矛盾的图像旁边，意义就来自这场碰撞：这就是<b>并置</b>，AP 评分标准中的一项 2-D 技能。</p>
      <p>如果图像或文字不是你自己的，就要遵守课程的艺术诚信规定：任何已有的照片、图像或作品都必须注明出处，并通过你自己的实践、试验和修改，做出明显可见的转化。</p>`,
    cam: { target: [ST.textimg, 7.6, 0], az: -6, el: 2, dist: 50 }, lit: 'tHead', look: {}, scene: 'textimg',
    fig: "文字与图片相遇的四种方式",
  },
  {
    kicker: '5.8', title: "曝光：光圈、快门速度、ISO", sub: "光圈值与档；等效曝光",
    body: `
      <p class="lede">照片是记录在平面上的光。传感器（或胶片）收集了多少光就是<b>曝光</b>，由三项设置控制。</p>
      <ul>
        <li><b>光圈</b>：镜头里的开口。它的<b>光圈值</b> <i>N</i> 是焦距除以开口直径：50 mm 的镜头在 f/2 时，开口为 25 mm。光圈值越大，开口越小。进光量与开口面积成正比，所以与 1/<i>N</i>² 成正比。</li>
        <li><b>快门速度</b>：快门开着的时间，以秒计。快速度能定住运动；慢速度把运动记录成模糊，这是在静止图像中表现<b>时间</b>的一种方法。</li>
        <li><b>ISO</b>：传感器信号被放大的程度。ISO 加倍，同样的光下亮度加倍，同时增加<b>噪点</b>，即颗粒状的斑点。</li>
      </ul>
      <p>一<b>档</b>（stop）是光量加倍或减半。整档的光圈值每次乘以 √2，因为这样面积减半：${[3, 4, 5, 6, 7, 8].map(f).join(', ')}。整档的快门速度每次减半：${[9, 8, 7, 6, 5].map(t).join(', ')}（标出的数字是取整的：${M.T_MARK[7]} 代表 1/128）。</p>
      <p>光圈缩小一档，同时快门多开一档，光量不变。图中依次展示等量的曝光，光画成一个红色的块，它的高度是光圈的面积，长度是时间，深度是 ISO，所以它的体积从不改变：</p>
      ${tbl(['aperture', 'shutter', 'ISO'], M.EXPSEQ.map(([j, k, iso]) => [f(j), t(k), iso]))}
      <p>每一组在 ISO 100 时的曝光值都是 ${M.EV(...M.EQUIV[0].slice(0, 2))}（EV = log₂(<i>N</i>²/<i>t</i>)；用标出的数字，${f(6)} 在 ${t(7)} 时得到 ${M.evOf(8, 1 / 125).toFixed(2)}）。选哪一组取决于你还想要什么：快门快，可以定住舞者；光圈小，可以得到景深；ISO 低，可以得到干净的图像。“Sunny 16”（晴天 16）法则：在强烈阳光下，用 f/16，快门速度为 1/ISO。</p>`,
    cam: { target: [ST.exposure + 0.4, 4.0, 0], az: -16, el: 12, dist: 70 }, lit: 'prism', look: {}, scene: 'exposure',
    fig: "等量曝光",
  },
  {
    kicker: '5.8', title: "景深与焦距", sub: "什么是清晰的，以及镜头看得多宽",
    body: `
      <p class="lede">镜头只在一个距离上对焦清晰。更近或更远的点在传感器上散成小的模糊圈；只要这些圈足够小，它们看起来仍然清晰。看起来清晰的距离范围就是<b>景深</b>。</p>
      <p>决定景深的有三点：光圈（光圈值越大，景深越大）、焦距（镜头越长，景深越小）和对焦距离（越近，景深越小）。图中对焦在 ${M.LENS.s / 1000} m 处的主体（红色）上，立柱在 ${M.POSTS.map(p => p / 1000).join(', ')} m 处，并在每一个上方画出它的模糊圈。用全画幅传感器，并以 ${M.LENS.c} mm 作为“清晰”的界限：</p>
      ${tbl(['lens', "清晰范围从", 'to'], M.DOFSEQ.filter((x, i, a) => a.findIndex(y => y[0] === x[0] && y[1] === x[1]) === i).map(([fl, N]) => { const z = DZ(fl, N); return [`${fl} mm，f/${N}`, `${m1(z.near)} m`, z.far === Infinity ? 'infinity' : `${m1(z.far)} m`]; }))}
      <p>浅景深把主体从柔和的背景中分离出来：这是营造<b>强调</b>和清晰的<b>图底</b>关系的一种方法。深景深使整个场景从近到远都清晰可读。</p>
      <p><b>焦距</b>还决定<b>视角</b>。在 36 mm 宽的画幅上，24 mm 的广角镜头视角为 ${M.aov(24).toFixed(1)}°，50 mm 的“标准”镜头为 ${M.aov(50).toFixed(1)}°，200 mm 的长焦镜头为 ${M.aov(200).toFixed(1)}°。长镜头似乎把距离压平，把近处和远处叠在一起；广角镜头夸大距离，非常近拍摄时还会使人脸变形。</p>`,
    cam: { target: [ST.dof + 1.4, 2.8, 0], az: -12, el: 22, dist: 66 }, lit: 'zone', look: {}, scene: 'dof',
    fig: "景深",
  },
  {
    kicker: '5.9', title: "栅格图像与矢量图像", sub: "像素与路径；放大时会发生什么",
    body: `
      <p class="lede">数字图像有两种存储方式，两者的差别决定你能用它做什么。</p>
      <ul>
        <li><b>栅格</b>（位图）图像是由<b>像素</b>组成的网格，每个像素存一种颜色。照片、扫描件和数字绘画都是栅格：JPEG、PNG、TIFF，以及 Photoshop 文件里的图层。图中的圆盘是 ${M.PX.n} × ${M.PX.n} = ${M.PX.n ** 2} 个像素。</li>
        <li><b>矢量</b>图像以几何形式存储：用直线或曲线连接的<b>锚点</b>，每条曲线由<b>手柄</b>塑形，再用颜色填充或描边。标志、图标、插图以及文字本身（字体的字母是轮廓）都是矢量：SVG、Illustrator 文件和字体。</li>
      </ul>
      <p>把两者都放大到 ${pc(M.ZOOM)}。栅格图像的像素并没有比以前多，所以每个像素变大，边缘变成台阶状。矢量圆则根据它的四个锚点，按新的大小重新绘制，依然锐利。（当每个手柄的长度约为半径的 ${M.BEZ_K.toFixed(3)} 时，四段三次曲线就能构成近乎完美的圆。）</p>
      <p>所以，要以多种尺寸印刷的作品，如标志或手写字，最好画成矢量；连续的色调、肌理和照片般的细节则需要栅格。许多作品把两者结合：矢量文字叠在栅格照片上。</p>`,
    cam: { target: [ST.raster, 4.0, 0], az: -4, el: 4, dist: 64 }, lit: 'vectorG', look: {}, scene: 'raster',
    fig: "栅格与矢量，放大后",
  },
  {
    kicker: '5.9', title: "解决", sub: "像素、每英寸像素数，以及印刷尺寸",
    body: `
      <p class="lede">栅格图像的像素数是固定的。它能印多大，取决于你把像素排得多密。</p>
      <p><b>像素尺寸</b>是图像以像素计的宽和高：图中的文件是 ${loc(M.IMG.w)} × ${loc(M.IMG.h)}，${M.MP} 百万像素。印刷用的<b>分辨率</b>是<b>每英寸像素数（ppi）</b>，并且</p>
      <p style="text-align:center">印刷尺寸 = 像素 ÷ ppi。</p>
      ${tbl(['ppi', "印刷尺寸（英寸）"], M.PPI.map(p => [p, M.printIn(p).join(' × ')]))}
      <p>同一个文件，在 300 ppi（近距离观看的印刷品的常用标准）下可印出 ${w300} × ${h300} 英寸，在 150 ppi 下可印出 ${w150} × ${h150} 英寸，每个像素宽一倍。ppi 减半，每边加倍，面积变成四倍。图中的网格标出 ${M.CELL} × ${M.CELL} 像素的方块；看其中一个（红色）如何变大。</p>
      <p>只改变 ppi，印刷尺寸会改变，而像素一个也不变。<b>重新取样</b>（升采样）根据相邻像素凭空生成新像素；它不会增加细节，所以这样放大的小图看起来很软。一开始就要有足够的像素：以你能做到的最高质量拍摄你的作品。课程说明警告说，“out of focus, lacking in contrast and detail, distorted, too light or dark”的图像无助于成功，并建议在“in the high-resolution file”里完成编辑，再存一份符合提交规格的副本。</p>
      <p>（<b>dpi</b>，每英寸点数，严格来说描述的是打印机的墨点，但常被用来指 ppi。）</p>`,
    cam: { target: [ST.res - 0.4, 6.0, 0], az: -5, el: 4, dist: 56 }, lit: 'pxgrid', look: {}, scene: 'res',
    fig: "一个文件，四种印刷尺寸",
  },
  {
    kicker: '5.9', title: "图层与蒙版", sub: "叠放顺序、不透明度、透明；隐藏而不擦除",
    body: `
      <p class="lede">数字图像软件把一幅画面建成一叠<b>图层</b>，就像一张张透明胶片。较高的层盖住较低的层，透明的地方除外。</p>
      <p>图中把一幅三层的图像拆开：最下面是背景，然后是照片图层，最上面是文字图层。每个图层有一个<b>不透明度</b>，从 100%（实心）到 0%（不可见），它的空白区域是<b>透明</b>的，所以下面的图层能透出来。<b>图层</b>、<b>不透明度</b>和<b>透明度</b>都是 AP 评分标准中的 2-D 技能。</p>
      <p><b>图层蒙版</b>是与图层配对的灰度图像：<b>白色显示</b>图层，<b>黑色隐藏</b>图层，灰色部分显示（50% 的灰色以一半的强度显示）。图中蒙版的边缘滑过，照片在蒙版变黑的地方消失，随后又回来。这条边缘是<b>羽化</b>的，是柔和的渐变，而不是切断。</p>
      <p>蒙版是<b>非破坏性</b>的：被隐藏的像素仍然在那里，所以你可以重新涂蒙版，把它们找回来。擦除则会把它们删掉。这样工作使修改变得容易：保留各个版本，在单独的图层上试一个想法，然后比较。</p>
      <p>你的作品集里的每张图像都有一个数字工具（Digital Tools）栏（${M.FIELDS.digital} 个字符）：“Photoshop: layer masks to blend two scans; curves adjustment”比“edited digitally”能告诉评阅者更多。课程说明还指出，在最终提交的作品中使用生成式 AI 工具，可能导致成绩被取消。</p>`,
    cam: { target: [ST.layers + 1.2, 4.2, 0], az: -34, el: 14, dist: 42 }, lit: 'maskL', look: {}, scene: 'layers',
    fig: "一叠图层和一个蒙版",
  },
  {
    kicker: '5.10', title: "版画、拼贴与综合材料", sub: "凸版、凹版、丝网印刷；剪下的纸粘贴固定",
    body: `
      <p class="lede">版画先在<b>版</b>（木块、金属版或丝网）上制作图像，再转印到纸上，所以同一图像可以印很多次，成为一个<b>版次</b>。不同的工艺，区别在于油墨所在的位置。</p>
      ${tbl(['process', "例如", "油墨所在之处"], M.PROC.map(p => [p.name, p.ex, p.ink]))}
      <ul>
        <li><b>凸版</b>：把应该留白的部分刻掉；用滚筒（brayer）给剩下的凸起表面上墨。</li>
        <li><b>凹版</b>：线条用手刻进金属版（雕刻、干刻），或由酸腐蚀出来（蚀刻）。把油墨压进线条里，擦净版面，再用压印机把湿润的纸压进线条中。</li>
        <li><b>丝网印刷</b>：细网上的模板挡住油墨；刮板把油墨从开放的区域推过去。每种颜色通常用一块单独的网，对准套印。</li>
      </ul>
      <p>图中同时进行这三种工艺。看下面的印品：凸版和凹版的印品与版互为<b>镜像</b>，因为纸是正面朝下放在版上再翻过来的，所以文字必须反着刻。丝网印刷不反向：纸放在网的下面，正面朝上。（石版画是第四类，用平整的石头或版，靠油脂与水互相排斥的特性来印刷。）</p>
      <p><b>拼贴</b>把剪下或撕下的材料（纸、照片、织物）粘到底上；乔治·布拉克（Georges Braque）和巴勃罗·毕加索（Pablo Picasso）在 1912 年做出了最早的 <i>papiers collés</i>。<b>综合材料</b>把多种工艺结合在一件作品里：在丝网印刷上再画，在拼贴上再涂。拼贴建立在<b>图层</b>、<b>不透明度</b>和<b>并置</b>之上；其中用到的现成图像必须像任何已有作品一样注明出处并加以转化。</p>`,
    cam: { target: [ST.print, 0.8, 0], az: -3, el: 20, dist: 82 }, lit: 'prints', look: {}, scene: 'print',
    fig: "油墨所在的位置",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const anat = s => M.ANAT[M.cycle(s, 'anatomy', M.ANAT.length).k];
const stage = s => M.contrastAt(M.U(s, 'contrast'));
const cls = s => M.CLASSES[M.cycle(s, 'classes', M.CLASSES.length).k];
const lvl = (s, k) => M.levelNow(LV(k), M.hierAt(M.U(s, 'hier')));
const sp = s => { const u = M.U(s, 'spacing'); return { kern: Math.round(M.kernAt(u)), track: Math.round(M.trackAt(u)), lead: +M.leadAt(u).toFixed(1) }; };
const algn = s => { const st = M.stepper(M.U(s, 'grid'), M.ALIGN.length, 0.72); return M.ALIGN[st.t < 0.5 ? st.k : st.next]; };
const meas = s => M.measureAt(M.U(s, 'read'));
const mode = s => { const st = M.stepper(M.U(s, 'textimg'), M.MODES.length, 0.7); return M.MODES[st.t < 0.5 ? st.k : st.next]; };
const ex = s => M.EXPSEQ[M.expAt(M.U(s, 'exposure')).k];
const dq = s => M.DOFSEQ[M.dofAt(M.U(s, 'dof')).k];
const ppi = s => M.PPI[M.resAt(M.U(s, 'res')).k];
const shown = s => { const e = M.edgeAt(M.U(s, 'layers')); let a = 0; for (let i = 0; i < M.STRIPS; i++) a += M.maskAt((i + 0.5) / M.STRIPS, e); return a / M.STRIPS; };
const letterP = (ch, text) => ({ text, facts: s => [["现在说的是", anat(s).name.toLowerCase()]] });
export const PLATES = {
  pGrid: { text: "海报的网格：页边距内的六栏。每个元素都从栏边开始，到栏边结束。", facts: () => [['columns', '6']] },
  pImage: { text: "图像：一张虚构的照片（天空、太阳、山丘），铺满整个宽度。", facts: () => [['rank', "第二，紧随标题之后"]] },
  pHead: { text: "标题：最大、最粗的文字，使用唯一的强烈颜色，所以最先被读到。", facts: () => [['rank', 'first']] },
  pBody: { text: "副标题和正文：层次中较低的级别，最后读。", facts: () => [['rank', "第三和第四"]] },
  eye: { text: "读者的视线停留（注视）的地方，然后跳（扫视）向下一处。", facts: s => [['path', "标题 → 图像 → 副标题 → 正文"], ['stop', `5 个中的 ${M.stepper(M.U(s, 'poster'), 5, 0.55).k + 1} 个`]] },
  H: letterP('H', "大写字母 H：两根竖干到大写字母高度，一道横杠，四个有弧度的衬线。"),
  o: letterP('o', "小写字母 o：字碗围着字怀。它略微超出基线和 x 高度，所以看起来与平头字母一样高。"),
  d: letterP('d', "小写字母 d：一个字碗和一根竖干，竖干的上伸部高出 x 高度。"),
  p: letterP('p', "小写字母 p：一个字碗和一根竖干，竖干的下伸部垂到基线以下。"),
  guides: { text: "字体绘制所依据的参考线，单位为千分之一 em。", facts: () => M.GUIDES.map(g => [g.name, neg(g.y)]) },
  measure: { text: "被命名的部分，从基线量起，或在所在位置点亮。", facts: s => [['part', anat(s).name], ["它是什么", anat(s).text]] },
  oC: { text: "o：两侧粗，顶部和底部较细。细多少，就是它的对比。", facts: s => { const c = stage(s), k = M.strokes(c.ratio, c.stress); return [["粗 : 细", `${(k.thick / k.thin).toFixed(1)} : 1`], ['stage', M.STAGES[c.k].name]]; } },
  stemC: { text: "一个 l：一根竖干，衬线与 o 的细笔画一样纤细（等线无衬线体里没有衬线）。", facts: s => [['serifs', stage(s).serif > 0.5 ? 'yes' : 'none']] },
  stress: { text: "重心轴：穿过 o 最细处的线。旧式体中倾斜，现代体中垂直。", facts: s => [['stress', `偏离垂直线 ${Math.round(stage(s).stress)}°`]] },
  serif: { text: "衬线体 n：有弧度的衬线（向竖干扩展过渡）和适中的对比。", facts: () => [['examples', M.CLASSES[0].eg]] },
  sans: { text: "无衬线体 n：没有衬线，笔画粗细几乎一致。", facts: () => [['examples', M.CLASSES[1].eg]] },
  slab: { text: "粗衬线体 n：方形的衬线，几乎和竖干一样粗。", facts: () => [['examples', M.CLASSES[2].eg]] },
  script: { text: "手写体 n：一笔倾斜相连的笔画，像手写的一样。", facts: () => [['examples', M.CLASSES[3].eg]] },
  display: { text: "展示体 n：粗体展示字，巨大的竖干对着发丝般的细线和衬线。为大尺寸观看而设计。", facts: () => [['examples', M.CLASSES[4].eg]] },
  pick: { text: "正在描述的类别。", facts: s => [['class', cls(s).name], ["用于", cls(s).use]] },
  page: { text: "一张美国信纸页面，8½ × 11 英寸，虚构的文字用灰条代替。", facts: () => [['inch', `${M.PT_IN} points`], ['pica', `${M.PT_PICA} points`]] },
  head: { text: "标题：层次中的第一级。", facts: s => [['size', `${Math.round(lvl(s, 'head').pt)} pt`], ['weight', `${Math.round(lvl(s, 'head').wt)}`]] },
  sub: { text: "副标题：第二级。", facts: s => [['size', `${Math.round(lvl(s, 'sub').pt)} pt`]] },
  body: { text: "正文：阅读的层级，字号舒适。", facts: () => [['size', `${LV('body').pt} pt`]] },
  cap: { text: "图注：最小的层级。", facts: s => [['size', `${Math.round(lvl(s, 'cap').pt)} pt`]] },
  kernRow: { text: `字母对 ${M.KERN.pair}：它们的斜笔画在默认间距下留出一个楔形空隙。`, facts: s => [["当前字距", `${neg(sp(s).kern)} / 1,000 em`]] },
  sorts: { text: "每个字母的字身：它的宽度加上两侧内置的空间（字侧距）。字距调整让字身可以重叠。", facts: () => [['em', `${loc(M.EM)} units`]] },
  kernAmt: { text: "字距调整量：只在这一对字母之间去掉的空间。", facts: () => [["这一对", `${neg(M.KERN.kern)} units`]] },
  trackRow: { text: `单词 ${M.TRACK.word}，调整了字间距：每个字母后面都加上相同的空间。`, facts: s => [["当前字间距", `${neg(sp(s).track)}`]] },
  trackGap: { text: "字间距：每两个字母之间的空间相等。", facts: () => [["所示音域", `${neg(M.TRACK.lo)} 到 +${M.TRACK.hi}`]] },
  leadRow: { text: `四行 ${M.LEAD.size} 磅的文字。`, facts: s => [['set', `${M.LEAD.size}/${sp(s).lead}`]] },
  leadDim: { text: "行距：基线到基线，以磅计。", facts: s => [['now', `${sp(s).lead} pt`], ['auto', `字号的 ${pc(M.LEAD.auto)}`]] },
  gPage: { text: `一张美国信纸页面，${M.PAGE.w} × ${M.PAGE.h} 点，页边距 ${M.PAGE.margin} 点。`, facts: () => [["有效区域", `${M.PAGE.w - 2 * M.PAGE.margin} × ${M.PAGE.h - 2 * M.PAGE.margin} pt`]] },
  cols: { text: "栏（蓝色）和它们之间的栏间距。", facts: () => [['column', `${M.COL} pt`], ['gutter', `${M.PAGE.gutter} pt`], ["4 栏", `${M.span(4)} pt`]] },
  gImage: { text: "跨四栏的图像：它的边缘与旁边和下面的文字对齐。", facts: () => [['width', `${M.span(4)} pt`]] },
  gHead: { text: "横跨全部六栏的标题。", facts: () => [['width', `${M.span(6)} pt`]] },
  gText: { text: "跨两栏和三栏的文字块，依次对齐。", facts: s => [['alignment', algn(s).name]] },
  rText: { text: `一段 ${M.WORDS.length} 个词的虚构段落，按行宽重新排列。`, facts: s => [['lines', `${M.flow(meas(s)).length}`]] },
  ruler: { text: `每行的字符数。蓝色：${M.MEASURE.lo} 到 ${M.MEASURE.hi}，一栏的舒适范围；${M.MEASURE.ideal} 最理想（Bringhurst，1992）。`, facts: () => [['comfortable', `${M.MEASURE.lo}–${M.MEASURE.hi}`]] },
  mMark: { text: "行宽：一行的长度。", facts: s => [['now', `${meas(s)} characters`], ['comfortable?', M.inBand(meas(s)) ? 'yes' : 'no']] },
  tFrame: { text: "一张海报，12 × 16 个单位：一幅图像和三类文字，有四种排法。", facts: s => [['now', mode(s).name]] },
  tImage: { text: "一张虚构的照片：天空、太阳、两座山丘（近处的那座是深色的）。", facts: s => [['now', mode(s).name]] },
  tHead: { text: "标题，三个词。", facts: s => [['relationship', mode(s).name], ["发生了什么", mode(s).text]] },
  tCaption: { text: "图注：与图像相连的两短行。", facts: () => [['job', "锚定意义"]] },
  tBody: { text: "正文：在绕排中，它绕着图像排列。", facts: s => [['now', mode(s).name]] },
  scrim: { text: "衬底：一条半透明的深色带，使文字在繁杂的图像上依然可读。", facts: () => [['restores', "明度对比、图底关系"]] },
  tGlyphs: { text: "文字作为图像：H 和 o 大到成为主要的视觉形式；照片位于 o 的字怀中。", facts: () => [['dominant', "字形"]] },
  aperture: { text: "光圈：一个红色的开口，直径等于焦距 ÷ 光圈值。", facts: s => [['f-number', f(ex(s)[0])], ['area', "与 1/N² 成正比"]] },
  prism: { text: "收集到的光，画成一个块：高度是光圈的面积，长度是快门时间，深度是 ISO。", facts: s => [['settings', `${f(ex(s)[0])}，${t(ex(s)[1])}，ISO ${ex(s)[2]}`], ['exposure', `ISO 100 时 EV ${M.EV(ex(s)[0], ex(s)[1]) - Math.log2(ex(s)[2] / 100)}`]] },
  tile: { text: "照片的一小块：在所示的每一组设置下亮度相同。", facts: () => [['exposure', 'unchanged']] },
  noise: { text: "噪点：随信号被放大而增多的随机斑点。", facts: s => [['ISO', `${ex(s)[2]}`]] },
  lensD: { text: "一台全画幅（36 × 24 mm）传感器的相机，对焦在 3 m。", facts: s => [['lens', `${dq(s)[0]} mm，f/${dq(s)[1]}`]] },
  ground: { text: "地面，标有离相机的米数。", facts: () => [['axis', `0 到 ${M.DEPTH / 1000} m`]] },
  postsD: { text: "立柱在 1.5、6 和 10 m 处，在主体的前面和后面。", facts: s => { const [fl, N] = dq(s); return M.POSTS.filter(p => p !== M.LENS.s).map(p => [`${p / 1000} m`, M.blur(fl, N, p) <= M.LENS.c ? "看起来清晰" : 'blurred']); } },
  subject: { text: "主体，镜头对焦的地方：它的模糊圈是一个点。", facts: () => [['distance', `${M.LENS.s / 1000} m`]] },
  zone: { text: `景深：模糊圈保持在 ${M.LENS.c} mm 以下的那些距离。`, facts: s => { const [fl, N] = dq(s), z = DZ(fl, N); return [['near', `${m1(z.near)} m`], ['far', z.far === Infinity ? 'infinity' : `${m1(z.far)} m`]]; } },
  discs: { text: "模糊圈：每个距离上的一个点在传感器上扩散的范围（放大绘制）。", facts: s => { const [fl, N] = dq(s); return M.POSTS.map(p => [`${p / 1000} m`, `${M.blur(fl, N, p).toFixed(3)} mm`]); } },
  fan: { text: "跨过画幅 36 mm 宽度的视角。", facts: s => [['lens', `${dq(s)[0]} mm`], ['angle', `${M.aov(dq(s)[0]).toFixed(1)}°`]] },
  rasterG: { text: `栅格圆盘：${M.PX.n} × ${M.PX.n} 个像素，每个像素一种颜色。放大后，像素只是变大。`, facts: s => [['zoom', pc(M.zoomAt(M.U(s, 'raster')))], ['pixels', `${M.PX.n ** 2}`]] },
  vectorG: { text: "矢量圆盘：一条闭合路径，已填色。放大后，它按新的大小重新绘制。", facts: s => [['zoom', pc(M.zoomAt(M.U(s, 'raster')))], ['edge', "依然平滑"]] },
  anchors: { text: "四个锚点，每个有两个手柄，决定曲线穿过该点的方向。", facts: () => [["手柄长度", `${M.BEZ_K.toFixed(3)} × 半径`]] },
  printR: { text: `一个 ${loc(M.IMG.w)} × ${loc(M.IMG.h)} 像素的文件的印刷品（虚构的图像）。`, facts: s => [['ppi', `${ppi(s)}`], ['print', `${M.printIn(ppi(s)).join(' × ')} in`]] },
  pxgrid: { text: `像素网格，每个方格为 ${M.CELL} × ${M.CELL} 像素。红色：一个方块，随 ppi 降低而变大。`, facts: s => [["一个方块", `${(M.CELL / ppi(s)).toFixed(2)} 英寸宽`]] },
  ruler2: { text: "以英寸为单位的尺子，按印刷品的实际尺寸。", facts: () => [['marks', "每 5 英寸"]] },
  typeL: { text: "文字图层，在最上面：标题，周围是透明的空间。", facts: () => [['opacity', '100%']] },
  photoL: { text: "照片图层，透过它的蒙版显示。", facts: s => [['revealed', pc(shown(s))]] },
  bgL: { text: "背景图层，在叠放的最底层。", facts: () => [['opacity', '100%']] },
  maskL: { text: "图层蒙版：白色显示照片，黑色隐藏照片，灰色部分显示。被隐藏的像素保留着，没有被擦除。", facts: s => [["显示出来的照片", pc(shown(s))]] },
  prints: { text: "三件印品。凸版和凹版与它们的版互为镜像；丝网印刷与它的模板读起来方向一致。", facts: () => [['mirrored', "凸版、凹版"], ["不反向", "丝网印刷"]] },
  relief: { text: "凸版：凸起的表面吃墨；被刻掉的部分印出来是纸的白色。", facts: s => [['now', M.printStep(M.U(s, 'print'))]] },
  intaglio: { text: "凹版：油墨留在刻出的沟槽里；擦净的表面印出来是白色。", facts: s => [['now', M.printStep(M.U(s, 'print'))]] },
  screen: { text: "丝网：框中网眼上的一块模板（蓝色）；刮板把油墨推过开放的网眼，落到下面的纸上。", facts: s => [['now', M.printStep(M.U(s, 'print'))]] },
  collage: { text: "拼贴：剪下的纸，一张半透明的薄纸，重叠粘在底上。", facts: () => [["始建于", "图层、不透明度、并置"]] },
};
