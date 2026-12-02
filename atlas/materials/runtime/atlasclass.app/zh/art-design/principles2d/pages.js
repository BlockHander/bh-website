// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const F = k => M.FORMATS.find(f => f.key === k);
const lvl = (s, key) => M.PORTS[M.cycle(s, key, M.PORTS.length).k];

export const PAGES = [
  {
    kicker: "第 2 章", title: "2-D 设计的原则", sub: "各元素如何安排，以及观者如何解读它们",
    body: `
      <p class="lede">Point, line, shape, value and color are what a design is made of. The principles are how they are put together: what the eye sees first, what holds the parts together, where the eye travels next.</p>
      <p>The figure takes six shapes and arranges them. Scattered, they are only elements: nothing leads, nothing groups. Arranged, one red disc becomes the <b>focal point</b>, three small squares make a <b>rhythm</b>, and the blocks fall into a <b>hierarchy</b> of sizes. Nothing new was added. Only the arrangement changed.</p>
      <p>The CED lists the principles a 2-D portfolio is judged on: unity, variety, rhythm, movement, proportion, scale, balance, emphasis, contrast, repetition, figure/ground relationship, connection, juxtaposition and hierarchy. This chapter takes them in turn, and ends with how the Gestalt grouping rules explain why viewers read a design the way they do.</p>
      <p>The portfolio has no written exam. Readers look for <b>visual evidence</b> of these skills in your images. The 2-D skills row (row D) is ${M.SI_WEIGHT.D}% of the Sustained Investigation score, and skills are one of the three things the Selected Works score weighs. Naming a principle in your writing earns nothing if the image doesn’t show it.</p>`,
    cam: { target: [ST.open, 0.4, 0], az: -8, el: 8, dist: 34 }, lit: 'focalO', look: {}, scene: 'open',
    fig: "六个形状，被安排好",
  },
  {
    kicker: '2.1', title: "统一与变化", sub: "是什么把设计联结在一起，又是什么让它保持生机",
    body: `
      <p class="lede">统一是指每个部分都属于同一个整体。变化是指能抓住视线的差异。好的设计两者都需要。</p>
      <p>图中一开始有 ${M.UNI_N} 块完全相同的方块：高度统一，却很单调。让其中 ${M.UNI_FEW} 块在大小、角度和明度上变化，整个网格就活了起来，看上去仍是一组。让全部 ${M.UNI_N} 块都变化，网格就散了。（从一种状态变成另一种状态的界线靠判断，不是一个数字；图中的标注只是示意。）</p>
      <p>营造<b>统一</b>的方法：</p>
      <ul>
        <li><b>重复</b>某种形状、颜色、明度、线条或肌理。</li>
        <li><b>接近</b>：把各部分靠近摆放，它们就会成组。</li>
        <li><b>连续</b>：一条线或一道边缘从一个部分延伸到下一个部分。</li>
        <li><b>有限的色彩</b>、共同的材料或一致的笔触。</li>
        <li><b>对齐</b>：各部分共用一条边或一条轴线。</li>
      </ul>
      <p>增加<b>变化</b>的方法：改变大小、形状、明度、颜色、肌理、方向或间距，可大可小。常见做法是用一个强有力的统一体系，再加上少数受控的例外。</p>
      <p>统一也适用于整套作品集。在 Sustained Investigation 中，这 ${M.SI_IMAGES} 张图像应当读起来像同一项探究。共同的方法或反复出现的母题把它们联系起来，而每件新作品仍要改变你正在探究的某个因素。</p>`,
    cam: { target: [ST.unity, 0, 0], az: -6, el: 8, dist: 36 }, lit: 'tilesU', look: {}, scene: 'unity',
    fig: "像方块一样，少数有变化",
  },
  {
    kicker: '2.2', title: "对称平衡与放射平衡", sub: "沿轴线镜像；绕中心重复",
    body: `
      <p class="lede">平衡是指设计的视觉重量分布均匀，所以看起来稳定，不会倾倒。</p>
      <p><b>对称平衡</b>（正式平衡）：一半与另一半沿中轴线互为镜像（左图）。每个形状在轴线另一侧、距离相同的位置都有一个对应的形状。它给人平静、稳定、正式、有序的感觉，也可能显得呆板。<b>近似对称</b>保留镜像的结构，但允许两侧在细节上不同，这样就缓和了僵硬感。</p>
      <p><b>放射平衡</b>：各部分绕一个中心点重复（右图，${M.RADIAL.n} 次重复，每次相隔 ${M.RAD_STEP}°），就像车轮的辐条、花瓣或玫瑰花窗。中心成为强烈的视觉焦点，旋转的重复形成绕中心的动势。</p>
      <p>两者都容易做，也容易读懂，这同时也是它们的弱点：如果作品集里全是居中、镜像的构图，会显得表现范围有限。当稳定或庄重正是作品的主旨时，再使用对称。</p>`,
    cam: { target: [ST.sym, 0, 0], az: -6, el: 8, dist: 46 }, lit: 'radialS', look: {}, scene: 'sym',
    fig: "镜像，并绕中心旋转",
  },
  {
    kicker: '2.2', title: "不对称平衡", sub: "不等的部分，彼此权衡",
    body: `
      <p class="lede">不对称的设计平衡的是不相同的东西：一侧是大而安静的区域，另一侧是小而强烈的区域。可以把画面的中线想成横梁的支点。</p>
      <p>图中，灰色大方块的面积为 ${M.BAL_BIG}，位于中线左侧 ${M.BAL.bd} 个单位处。红色小方块的面积为 ${M.BAL_SMALL}。当它向右滑动时，横梁随之反应。靠近中线时它太轻，横梁向左倾。到了 ${M.BAL_D} 个单位处，${M.BAL_SMALL} × ${M.BAL_D} 等于 ${M.BAL_BIG} × ${M.BAL.bd}，横梁水平。再往外，横梁就向右倾。就像跷跷板一样，远离中心的小重量可以平衡靠近中心的大重量。</p>
      <p>图中只用面积来计算重量。在真实的设计里，许多因素都会增加<b>视觉重量</b>：</p>
      <ul>
        <li><b>大小</b>：越大越重。</li>
        <li><b>明度和颜色</b>：深的、饱和的或暖的区域比浅的、灰暗的或冷的区域更重。</li>
        <li><b>孤立</b>：空白中独自存在的形状比人群中的形状更重。</li>
        <li><b>肌理和细节</b>：繁复的区域比平整的区域更重。</li>
        <li><b>位置</b>：远离中心或位于画面上方的形状更重。</li>
        <li><b>趣味点</b>：人脸、文字或任何能吸引注意力的东西。</li>
      </ul>
      <p>所以红色方块比它的面积所显示的更重。实际创作中，平衡靠眼睛判断。不对称平衡是非正式的、有动感的，通常比对称更能长久地抓住注意力。</p>`,
    cam: { target: [ST.beam, 1.4, 0], az: -6, el: 8, dist: 38 }, lit: 'beamB', look: {}, scene: 'beam',
    fig: "横梁随移动的重量而变化",
  },
  {
    kicker: '2.3', title: "强调与视觉焦点", sub: "眼睛最先看到什么，以及如何做到",
    body: `
      <p class="lede">强调让某一部分占主导，使观者知道该看哪里。<b>视觉焦点</b>就是那一部分。没有焦点，视线就会游移，没有什么显得重要。</p>
      <p>图中有一片 ${M.EMPH.cols * M.EMPH.rows} 个相似的圆点，并用四种方式让同一个点成为焦点：</p>
      <ul>
        <li><b>对比</b>：唯一不同的那个：${M.METHODS[0].how}。明度、大小、形状、肌理或方向的对比，作用相同。</li>
        <li><b>大小</b>：${M.METHODS[1].how}。</li>
        <li><b>孤立</b>：与群体分开，即使看上去一样，它也会显得突出。</li>
        <li><b>汇聚</b>：指向它的线条、边缘或视线，会把眼睛引到那里。</li>
      </ul>
      <p>位置也有影响：略微偏离中心的焦点通常比正中心的更有力。设计中可以有<b>次要</b>的强调点，但它们必须保持从属。几个同等的焦点会互相争夺，结果看上去就像没有焦点。</p>
      <p>强调也可以通过弱化来实现：想让一样东西更响亮，就让其余的更安静。降低它们的对比，简化它们，把它们往后推。</p>`,
    cam: { target: [ST.emph, 0, 0], az: -6, el: 8, dist: 36 }, lit: 'focalE', look: {}, scene: 'emph',
    fig: "一个点，被突出出来",
  },
  {
    kicker: '2.4', title: "对比", sub: "差异，以及差异有多大",
    body: `
      <p class="lede">对比是各部分之间差异的程度。高对比使事物分离、突出，在远处也能看清。低对比使它们融合、后退，显得安静。</p>
      <p>图中把两块方块并排放置，展示四种差异，从低到高：</p>
      ${tbl(["对比的", 'low', 'high'], M.CONTRASTS.map(c => [c.name, c.low, c.high]))}
      <p>其他对比的道理相同：肌理（光滑对粗糙）、方向（垂直对斜向）、边缘（硬对软）、色温（暖对冷）和密度（拥挤对稀疏）。</p>
      <p>对比的作用：</p>
      <ul>
        <li><b>形成强调</b>：对比最强的部分成为焦点。</li>
        <li><b>决定易读性</b>：文字和图形的明度与底色形成对比时才看得清。</li>
        <li><b>决定气氛</b>：强烈的明度对比显得戏剧化；相近的明度则平静、朦胧、柔和。</li>
      </ul>
      <p>对比需要一个基准。如果一切都与一切形成对比，就没有什么能突出。选择一两种主要的对比，让设计的其余部分保持一致。</p>`,
    cam: { target: [ST.contrast, 0, 0], az: -6, el: 8, dist: 34 }, lit: 'pairC', look: {}, scene: 'contrast',
    fig: "一对方块，四种差异",
  },
  {
    kicker: '2.5', title: "重复与图案", sub: "母题的再次使用，以及按体系重复",
    body: `
      <p class="lede">重复就是再次使用同一个元素：一种形状、一种颜色、一条线、一个笔触。图案是按可预测的体系组织起来的重复。</p>
      <p>图中先有一个<b>母题</b>：一个浅色方块，角上有一个深色圆点。沿一行重复，就是<b>重复</b>。按行和列重复，${M.PAT.cols} × ${M.PAT.rows} = ${M.PAT_N} 个单元，就成了<b>图案</b>：观者可以预测下一个单元落在哪里。然后一个单元转了方向，圆点变红。这个<b>图案的打破</b>立刻成为焦点，因为图案已经教会眼睛该期待什么。</p>
      <p>重复的作用：</p>
      <ul>
        <li><b>统一</b>：重复的部分看起来属于一体，即使分布在不同的作品里。</li>
        <li><b>形成节奏与动势</b>：视线从一个重复单元走到下一个（见下一页）。</li>
        <li><b>为强调做铺垫</b>：中断、省略或变化在它的衬托下显得突出。</li>
      </ul>
      <p>图案可以建立在网格上（直排重复），也可以每行错开半个单元（半错位或砖砌式），还可以镜像或旋转。连续不断的重复太多会单调，所以大多数设计会改变图案的比例、颜色或间距。</p>`,
    cam: { target: [ST.pattern, 0, 0], az: -6, el: 8, dist: 34 }, lit: 'breakP', look: {}, scene: 'pattern',
    fig: "一个母题、一个图案、一处打破",
  },
  {
    kicker: '2.5', title: "节奏", sub: "规则的、交替的和渐变的",
    body: `
      <p class="lede">节奏是带有节拍的重复：重复元素出现的时间点和它们之间的间隔，眼睛在画面上移动时能感受到它。</p>
      <p>图中的三行，每行 ${M.RHY.n} 根条，展示了课程中提到的三种节奏。红线是沿着它们前进的节拍。</p>
      <ul>
        <li><b>规则节奏</b>：${M.RHYTHMS[0].how}。平稳，像行军或栅栏，可以预测。</li>
        <li><b>交替节奏</b>：${M.RHYTHMS[1].how}。两个或更多母题按重复的顺序出现（A B A B），像两种颜色的条纹或砖墙。</li>
        <li><b>渐变节奏</b>：${M.RHYTHMS[2].how}。从一个重复到下一个，大小、明度、颜色或间距按规律变化，像台阶或水面扩散的涟漪。它会形成方向感，常带来生长、逼近或纵深的感觉。</li>
      </ul>
      <p>有些教材还提到其他节奏：<b>流动节奏</b>（重复的曲线，像波浪）和<b>随机节奏</b>（间隔不规则的重复，像地上的落叶）。</p>
      <p>节奏也出现在整套作品集中。你的 Sustained Investigation 图像的顺序可以重复、交替或渐变：一个母题越来越醒目，一套色彩一步步变化。</p>`,
    cam: { target: [ST.rhythm, -0.1, 0], az: -6, el: 8, dist: 38 }, lit: 'progressive', look: {}, scene: 'rhythm',
    fig: "三种节奏，一个节拍",
  },
  {
    kicker: '2.6', title: "动势", sub: "引导视线，以及运动的错觉",
    body: `
      <p class="lede">动势是观者视线在作品中走过的路径，也是作品里运动的错觉。</p>
      <p>图中跟随一条路径。视线${M.STOPS[0].say}、${M.STOPS[1].say}、${M.STOPS[2].say}、${M.STOPS[3].say}、${M.STOPS[4].say}、${M.STOPS[5].say}。好的路径让视线留在画框内，并把它带回重要的地方。如果路径通向画面边缘，比如一条斜线指向角落外，注意力就会流失。</p>
      <p>引导视线的因素：</p>
      <ul>
        <li><b>线条和边缘</b>，实际的或暗示的：一条斜线、一排形状、一道目光、一只指向的手。</li>
        <li><b>对比与强调</b>：视线先到最强的对比处，再到次强的。</li>
        <li><b>重复与节奏</b>：视线从一个重复单元走到下一个。</li>
        <li><b>斜线</b>显得有活力；水平线和垂直线显得稳定。</li>
        <li><b>阅读习惯</b>：习惯从左往右阅读文字的观者，常常从左侧进入画面。</li>
      </ul>
      <p>运动的错觉来自模糊、同一形象在连续位置上的重复、斜向的姿态、形状后方拖出的线条，或一连串画面。当<b>时间</b>成为作品的一部分时（动画、一组连续图像），运动就是真实的，而不是暗示的。</p>`,
    cam: { target: [ST.move, 0.4, 0], az: -6, el: 8, dist: 36 }, lit: 'pathM', look: {}, scene: 'move',
    fig: "视线的路径",
  },
  {
    kicker: '2.7', title: "比例与尺度", sub: "局部与局部相比，大小与身体相比",
    body: `
      <p class="lede"><b>比例</b>是各部分之间以及部分与整体相比的大小。<b>尺度</b>是与某个标准相比的大小，通常是与人体或事物预期大小相比。</p>
      <p>比例：左边的人物保持同样的高度，但改变了身高是几个头长。画成约 ${M.PROP.adult} 个头高时，看上去是成年人；约 ${M.PROP.child} 个头高时，则是幼儿。高度没有变，变的只是头与身体的比。设计师也用同样的方式运用比例：页边距与内容块的比、亮区与暗区的比、一个形状的宽与高的比。夸张的比例是漫画、时装插画和表现性变形的手段。</p>
      <p>尺度：同一幅图像可以是 ${F('postcard').h} × ${F('postcard').w} 英寸的明信片、${F('poster').h} × ${F('poster').w} 英寸的海报，或 ${F('mural').h} × ${F('mural').w} 英寸的壁画。站在一位 ${M.VIEWER} 英寸高的观者旁边，明信片可以拿在手里，海报与人面对面，壁画则把身体包围起来。尺度也在画面内部起作用。一件普通物品被放得很大，或者一个人物在广阔空间里变得很小，都会改变作品的含义。</p>
      <p>在屏幕上，作品集里的每张图像看起来大小差不多，所以评阅者依靠你填写的信息。CED 要求填写每件作品的尺寸，按高 × 宽 × 深，单位为英寸。数字或虚拟作品，填写预期展示的尺寸。过程图或细节图，填写“N/A”。</p>`,
    cam: { target: [ST.scale + 3, 2.6, 0], az: -6, el: 8, dist: 64 }, lit: 'figureP', look: {}, scene: 'scale',
    fig: "几个头高；观者身旁的各种画幅",
  },
  {
    kicker: '2.8', title: "图底关系", sub: "稳定的、可逆的和模糊的",
    body: `
      <p class="lede">眼睛把画面分成<b>图</b>（正形，即那个物体）和<b>底</b>（负形、负空间，即它所在的背景）。丹麦心理学家埃德加·鲁宾在 1915 年描述了这种区分。设计把这种区分处理得多清楚，是一种选择。</p>
      ${tbl(['kind', "发生了什么"], M.FG_KINDS.map(f => [f.name, f.how]))}
      <ul>
        <li><b>稳定</b>（左）：大片浅色背景上一个小的、深色的、封闭的形状，每次都会被看成图。大多数清晰的图形传达都是这样做的。</li>
        <li><b>可逆</b>（中）：两块大小相等的区域共用一条边。眼睛先把一块看成图，再把另一块看成图，来回翻转。图中两半轮流浮到前面。许多标志就是这样在负形里藏了第二个形状。</li>
        <li><b>模糊</b>（右）：图与底纠缠在一起，无法确定。这里的圆盘在深色上是浅的，在浅色上是深的，所以它同时属于两个底。</li>
      </ul>
      <p>往往被看成图的有：较小的区域、封闭的形状、凸出的形状、下方或前方的区域、对比更强或细节更多的区域，以及熟悉的形状。有意识地设计负空间（而不是把它当作剩余的部分），是评阅者能看出的功力标志。</p>`,
    cam: { target: [ST.fg, 0, 0], az: -6, el: 8, dist: 48 }, lit: 'reversF', look: {}, scene: 'fg',
    fig: "稳定、可逆、模糊",
  },
  {
    kicker: '2.9', title: "联系与并置", sub: "什么把各部分连在一起，以及把它们放在一起意味着什么",
    body: `
      <p class="lede"><b>联系</b>指在视觉上把各部分或各件作品连在一起的任何东西：共同的线条、颜色、形状、母题、材料，或从一个延伸到下一个的边缘。<b>并置</b>是把事物并排放置，通常是形成对比的事物，让这种搭配本身产生意义。</p>
      <p>图中把两件作品并排放置。左边是 ${M.JUX.n * M.JUX.n} 个方块，排成严格的网格。右边是同样的 ${M.JUX.n * M.JUX.n} 个方块，翻落散乱。单独看，各自只是一种图案。<b>并置</b>之后，它们形成了单独任何一件都没有的对比：秩序与无序，之前与之后，控制与失控。贯穿两者的红线就是<b>联系</b>。即使两件作品之间有空隙，它也告诉观者它们属于一体。</p>
      <p>并置可以搭配：</p>
      <ul>
        <li>形成对比的<b>形态</b>：几何形对有机形，尖锐对柔和，大对小。</li>
        <li>形成对比的<b>形象或观念</b>：自然与人造，旧与新，公共与私人。</li>
        <li>意想不到的<b>材料或尺度</b>：把东西放在不该出现的地方，如拼贴和超现实主义的形象。</li>
      </ul>
      <p>在作品集中，两者都跨越多张图像起作用。联系让评阅者看出 Sustained Investigation 中各作品之间的关系。一次刻意的并置，如双联画或前后对照的一对图像，可以传达每张图像只是暗示的想法。</p>`,
    cam: { target: [ST.juxt, 0.2, 0], az: -6, el: 8, dist: 40 }, lit: 'lineJ', look: {}, scene: 'juxt',
    fig: "秩序与无序并排，一条线贯穿两者",
  },
  {
    kicker: '2.10', title: "层次", sub: "第一、第二和最后",
    body: `
      <p class="lede">层次按重要性给设计的各部分排序，使观者按预期的顺序阅读。它是分成若干级别的强调。</p>
      <p>图中一开始是九个相同的方块：没有哪个居先，眼睛无处下手。然后它们被分出等级：</p>
      ${tbl(['level', "由此形成："], M.LEVELS.map((l, i) => [`${i + 1} · ${l.name}`, l.by]))}
      <p>每一级依次用红色点亮，顺序就是眼睛看的顺序。</p>
      <p>层次的手段就是其他的设计原理：<b>尺度</b>（越大越先被看到）、<b>明度对比</b>（浅底上的深色先被看到）、<b>颜色</b>（饱和的强调色会跳到前面）、<b>位置</b>（对从左往右阅读的观者来说，上方和左侧优先）、<b>孤立</b>（周围留出空间会提升一个部分）和<b>成组</b>（同一级别的部分外观一致）。</p>
      <p>一个有用的测试：眯起眼睛看你的设计。模糊之后还留得下来的级别，才是真正起主导作用的。如果全都留下来，或者一个也没留下，就还没有层次。层次在平面设计、版面和信息设计里最重要，但在绘画里同样存在：主体、辅助的形象和背景。</p>`,
    cam: { target: [ST.hier, 0.2, 0], az: -6, el: 8, dist: 32 }, lit: 'blocksH', look: {}, scene: 'hier',
    fig: "九个方块，分出等级",
  },
  {
    kicker: '2.11', title: "格式塔分组：接近性与相似性", sub: "为什么眼睛看到的是组，而不是零散的部分",
    body: `
      <p class="lede">观者看设计时，看到的不是一个个孤立的标记，而是整体。1900 年代初的德国格式塔心理学家（马克斯·韦特海默是其中之一）描述了眼睛进行分组的规律。它们解释了设计原理为什么有效。</p>
      <p>图中是 ${M.GRP.n} × ${M.GRP.n} 个相同的圆点，间距均匀。它看起来是一个网格，没有偏向行或列。接着：</p>
      <ul>
        <li><b>接近性</b>：靠得近的事物被看成一组。把各列两两拉近，同样的 ${M.GRP.n * M.GRP.n} 个点就读成 ${M.GRP.n / 2} 个双列。空间是一种分组的工具：组内收紧，组间拉开。</li>
        <li><b>相似性</b>：看上去相像的事物（颜色、明度、形状、大小、肌理）被看成一组。把隔行的点变红，网格就读成行，尽管间距从未改变。</li>
      </ul>
      <p>这些规律可以结合使用，也可以互相对抗。当接近性与相似性不一致时，哪个占上风取决于各自线索的强弱。设计师用它们让各部分属于一体（统一），让某一部分脱离它的组（通过孤立或与众不同来强调），并让版面读成清晰的块（层次）。</p>`,
    cam: { target: [ST.group, 0, 0], az: -6, el: 8, dist: 34 }, lit: 'redG', look: {}, scene: 'group',
    fig: "同样的点，两种分组方式",
  },
  {
    kicker: '2.11', title: "格式塔分组：闭合与连续", sub: "眼睛会补全，眼睛会跟随",
    body: `
      <p class="lede">眼睛还会补上缺失的部分，并跟随流动的走向。另外两条格式塔规律描述了这一点。</p>
      <ul>
        <li><b>闭合</b>（左）：眼睛根据不完整的信息补全熟悉的形状。由 ${M.CLO.n} 段短划组成的圆，即使短划只覆盖了它的 ${Math.round(100 * M.CLO.min)}%，仍然读成一个圆。设计师会有意留出缺口：只是暗示的轮廓能让观者参与进来，由周围边缘暗示出的形状可以比画出来的更有力。</li>
        <li><b>连续</b>（右）：眼睛沿着线或曲线前进的方向跟随它，即使被别的东西打断。红色曲线从一个形状后面穿过，但眼睛看到的是一条线，不是两段。两条交叉的线被读成两条连续的线，而不是四段在一点相接。</li>
      </ul>
      <p>连续是构图引导视线的方式。一道与另一道对齐的边缘、一道目光，或一排指向某处的形状，都会带着观者的注意力前进（动势，见 2.6）。闭合让设计以少表达多，裁切和暗示形状的力量很大一部分就来自它。</p>
      <p>与这些经常一起讲授的其他格式塔概念有：<b>共同区域</b>（同一边界内的事物成组）、<b>图底关系</b>（2.8）和<b>共同命运</b>（一起运动的事物成组）。</p>`,
    cam: { target: [ST.closure, 0, 0], az: -6, el: 8, dist: 46 }, lit: 'dashesC', look: {}, scene: 'closure',
    fig: "补全与延续",
  },
  {
    kicker: '2.12', title: "作品集中的设计原理", sub: "2-D 技能的视觉证据，以及如何评分",
    body: `
      <p class="lede">在作品集中，设计原理按 <b>2-D 技能</b>来评分：即评阅者能在你的图像中看到的对设计要素和原理的运用。</p>
      <p><b>Sustained Investigation</b>（占作品集总分的 ${M.SI_SHARE}%）：D 行，即 2-D 技能，按 1–3 分，依据全部 ${M.SI_IMAGES} 张图像来评，占该部分的 ${M.SI_WEIGHT.D}%（A、B、C、D 四行的权重分别为 ${M.SI_WEIGHT.A}%、${M.SI_WEIGHT.B}%、${M.SI_WEIGHT.C}%、${M.SI_WEIGHT.D}%）。评分指南依次提出三个问题：</p>
      <ol>
        <li>视觉证据中是否有一些作品展现了<b>良好</b>（熟练）的技能？如果没有：1 分。</li>
        <li>是否有一些作品展现了<b>高超</b>（高度成熟）的技能？如果没有：2 分。</li>
        <li><b>所有</b>作品的视觉证据是否体现了从良好到高超的一系列技能？如果没有：2 分。如果有：3 分。</li>
      </ol>
      <p>图中给四份假想的作品集评分。作品集 C 有高超的作品，但也有较弱的，所以停在 2 分。只有 D 全程从良好到高超，才得 3 分。每一张图像都算，包括过程图。</p>
      <p><b>Selected Works</b>（${M.SW_SHARE}%）：对书面证据、技能和综合运用给出一个 1–5 分的整体评分。其中技能分别描述为初级（2）、中等（3）、良好（4）和高超（5）。</p>
      <p>关于设计原理的文字写在<b>过程</b>（Processes）一栏（Selected Works 为 ${M.FIELDS.processesSW} 个字符，Sustained Investigation 为 ${M.FIELDS.processesSI}）。要写明具体的选择：“裁切了人物，使负空间形成第二个形状”展示了一项技能；“用了平衡和对比”只是贴了个标签。</p>`,
    cam: { target: [ST.rowd + 0.4, 0.3, 0], az: -6, el: 8, dist: 52 }, lit: 'rulesD', look: {}, scene: 'rowd',
    fig: "D 行，已定",
  },
];

const uniU = s => M.U(s, 'unity'), balDs = s => M.balD(M.U(s, 'beam')), em = s => M.METHODS[M.cycle(s, 'emph', M.METHODS.length).k];
const ct = s => M.CONTRASTS[M.cycle(s, 'contrast', M.CONTRASTS.length).k];
export const PLATES = {
  frameO: { text: "画面：设计所在的平面。它的边缘也是设计的一部分：每个形状都是相对于边缘来安排的。", facts: () => [['format', `${M.FRAME_O.w} × ${M.FRAME_O.h}（竖向）`]] },
  shapesO: { text: "五个灰色形状：一个大块、一个中块、三个小方块。同样的形状，散乱放置或有序排列。", facts: s => [['now', M.openW(M.U(s, 'open')) > 0.5 ? 'arranged' : 'scattered']] },
  focalO: { text: "红色圆盘：设计中对比最强的部分。排列之后，它成为其他形状所指向的焦点。", facts: () => [["强调靠", "颜色、大小和孤立"]] },
  frameU: { text: "一张画面上按网格排列的二十个方块。", facts: () => [['grid', `${M.UNI.cols} × ${M.UNI.rows}`]] },
  tilesU: { text: "像网格中的方块：重复和对齐使它们统一；有变化的那些（大小、角度、明度）增加了变化。", facts: s => [['varied', `${M.uniK(uniU(s))} of ${M.UNI_N}`], ["读起来是", M.uniZone(M.uniK(uniU(s)))]] },
  scaleU: { text: "从单调（全都一样）到混乱（全都不同）的标尺。多数优秀的设计偏向统一的一端，并带有受控的变化。", facts: s => [['now', M.uniZone(M.uniK(uniU(s)))]] },
  symS: { text: "对称（正式）平衡：左半边沿一条垂直轴线与右半边互为镜像。", facts: () => [['feels', "稳定、正式、平静"]] },
  pairs: { text: "镜像成对：每个形状都有一个与轴线距离相同的对应形状。一起移动时，它们保持平衡。", facts: () => [['pairs', "3，另有一个形状在轴线上"]] },
  radialS: { text: "放射平衡：一个单元绕中心重复并旋转。", facts: () => [['repeats', `${M.RADIAL.n}`], ["重复之间", `${M.RAD_STEP}°`]] },
  centre: { text: "放射设计的中心：每个重复单元都指向它，所以它成为焦点。", facts: () => [["强调靠", 'convergence']] },
  frameB: { text: "画面。它的垂直中线起支点的作用：中线左侧的重量会让设计向左倾。", facts: () => [['fulcrum', "中线"]] },
  bigB: { text: "灰色大方块：靠近中心的一个大而安静的重量。", facts: () => [['area', `${M.BAL_BIG}`], ['distance', `${M.BAL.bd}`], ['moment', `${M.BAL_ML}`]] },
  smallB: { text: "红色小方块：一个小重量，向外滑动，直到与大方块平衡。", facts: s => [['area', `${M.BAL_SMALL}`], ['distance', balDs(s).toFixed(1)], ['moment', M.balMR(balDs(s)).toFixed(1)]] },
  beamB: { text: "横梁：每一侧的视觉重量 × 到中心的距离。两侧相等时，横梁水平（这里的重量只按面积计算）。", facts: s => [['left', `${M.BAL_ML}`], ['right', M.balMR(balDs(s)).toFixed(1)], ['beam', M.balSay(balDs(s))]] },
  frameE: { text: "画面上的一片相似的圆点。", facts: () => [['dots', `${M.EMPH.cols * M.EMPH.rows}`]] },
  fieldE: { text: "这片点阵：保持相似的点，是衬托某一个点突出的背景。", facts: s => [["被弱化，靠", em(s).key === 'isolation' ? "挤在一起" : "保持不变"]] },
  focalE: { text: "焦点：被做成占主导的那一个点。", facts: s => [["强调靠", em(s).name], ['how', em(s).how]] },
  leadsE: { text: "汇聚的线：实际的或暗示的线都指向同一处，就把视线引到那里。", facts: () => [['lines', "4，来自四个角"]] },
  frameC: { text: "画面上并排的两个形状。", facts: () => [["所示的种类", `${M.CONTRASTS.length}`]] },
  pairC: { text: "一对方块：对比就是它们之间差异的大小。", facts: s => [["对比的", ct(s).name], ['low', ct(s).low], ['high', ct(s).high]] },
  frameP: { text: "画面，一个单元一个单元地铺满。", facts: () => [['units', `${M.PAT_N}`]] },
  motifP: { text: "母题：重复的那个单元。圆点偏离方块中心，赋予它方向，所以转过的单元一眼可见。", facts: () => [['parts', "一个浅色方块，一个深色圆点"]] },
  patternP: { text: "图案：母题按可预测的行列体系重复。", facts: s => [['now', M.patSay(M.U(s, 'pattern'))]] },
  breakP: { text: "打破：一个单元转了 90° 并上了色。在规则的图案中，它就是焦点。", facts: () => [['at', `列 ${M.PAT.brk[0] + 1}，行 ${M.PAT.brk[1] + 1}`]] },
  frameR: { text: "画面上的三行条。", facts: () => [["每行的条数", `${M.RHY.n}`]] },
  regular: { text: "规则节奏：同一个元素按同一个间隔，一次又一次。", facts: () => [['height', `${M.RHY.reg}`]] },
  alternating: { text: "交替节奏：两个元素按固定顺序轮流出现。", facts: () => [['heights', `${M.RHY.alt[0]}, ${M.RHY.alt[1]}, ${M.RHY.alt[0]}, ${M.RHY.alt[1]} …`]] },
  progressive: { text: "渐变节奏：每次重复都按相同的步幅变化，形成一个方向。", facts: () => [['from', `${M.rhyH(2, 0)}`], ['to', `${M.rhyH(2, M.RHY.n - 1).toFixed(2)}`], ['step', `${M.RHY.dp}`]] },
  beatR: { text: "节拍：视线从一根条走到下一根。重复之间的间隔就是节奏的速度。", facts: () => [["每个循环经过的次数", `${M.BEATS}`]] },
  frameM: { text: "一个为引导视线而设计的竖向构图。", facts: () => [['format', `${M.MOVE.w} × ${M.MOVE.h}`]] },
  layoutM: { text: "斜线从左下方把视线引入；两个次要形状带着视线转一圈再回来。", facts: () => [['diagonal', "有活力，把视线引入"]] },
  focalM: { text: "焦点：路径的落点，也是路径回来的地方。", facts: () => [['visited', "每个循环两次"]] },
  pathM: { text: "视线在版面中的路径：入口、焦点、次要形状，再回到焦点。", facts: s => [['now', `视线${M.STOPS[M.moveLeg(M.U(s, 'move')) + 1].say}`]] },
  figureP: { text: "一个高度固定的人物，其比例随头与身体大小之比而变化。", facts: s => [["头高", M.headsAt(M.U(s, 'scale')).toFixed(1)], ['adult', `about ${M.PROP.adult}`], ['toddler', `about ${M.PROP.child}`]] },
  headsP: { text: "沿侧边标出的头长：以头作为单位来量整个身体。", facts: s => [['heads', M.headsAt(M.U(s, 'scale')).toFixed(1)]] },
  formatsS: { text: "同一幅图像的三种大小。尺度改变观者与作品相遇的方式：拿在手里、面对面，或四面环绕。", facts: () => M.FORMATS.map(f => [f.name, `${f.h} × ${f.w} in`]) },
  viewerS: { text: "一位观者：标准尺度就是以此为衡量依据。", facts: () => [['height', `${M.VIEWER} in`]] },
  stableF: { text: "稳定：浅色大背景上一个小的、深色的、封闭的形状。每次都会被看成图。", facts: () => [['figure', "圆盘"], ['ground', "纸面"]] },
  reversF: { text: "可逆：面积相等的两半共用一条边。每一半都可以依次被看成图，但不能同时被看成图。", facts: s => [["当前的图", `${M.fgSide(M.U(s, 'fg'))}半`]] },
  ambigF: { text: "模糊：圆盘在深色底上是浅的，在浅色底上是深的，所以它同时属于两者，图与底无法确定。", facts: () => [['figure', 'unsettled']] },
  orderJ: { text: "第一件作品：严格的方块网格。", facts: () => [['squares', `${M.JUX.n * M.JUX.n}`]] },
  chaosJ: { text: "第二件作品：同样的方块，翻落散乱。放在网格旁边，它读成无序。", facts: s => [['scattered', `${Math.round(100 * M.juxW(M.U(s, 'juxt')))}%`]] },
  lineJ: { text: "连接线：一个贯穿两件作品的元素，使它们读成一对或一个系列。", facts: () => [["联系靠", "共同的线条和颜色"]] },
  frameH: { text: "一页上有九个方块。", facts: () => [['blocks', `${M.BLOCKS.length}`]] },
  blocksH: { text: "这些方块，按大小、明度和位置排成不同级别。", facts: s => { const l = M.hierLevel(M.U(s, 'hier')); return l < 0 ? [['levels', `${M.LEVELS.length}`]] : [['reading', `第 ${l + 1} 级：${M.LEVELS[l].name}`], ['because', M.LEVELS[l].by]]; } },
  frameG: { text: "一片间距均匀、完全相同的圆点。", facts: () => [['dots', `${M.GRP.n * M.GRP.n}`]] },
  dotsG: { text: "这些圆点。把各列两两拉近后，它们按接近性成组。", facts: s => [["分组依据", M.grpPhase(M.U(s, 'group'))]] },
  redG: { text: "隔行的红点：颜色相同，所以按相似性成组。", facts: () => [["红色的行", `${M.GRP.n / 2} of ${M.GRP.n}`]] },
  dashesC: { text: "闭合：由短划组成的圆，眼睛把它补全。淡淡的线是眼睛补上的部分。", facts: s => [['dashes', `${M.CLO.n}`], ['covered', `${Math.round(100 * M.cloCover(M.U(s, 'closure')))}%`]] },
  curveC: { text: "连续：一条平滑的线，眼睛会穿过遮住它一部分的形状继续跟随。", facts: () => [["被看成", "一条线"]] },
  blockC: { text: "遮挡的形状。无论它滑到哪里，后面的线仍然读成连续的。", facts: () => [['hides', "线的一部分"]] },
  worksD: { text: "十五张图像，每根条表示评阅者在其中看到的技能（假设的）。灰色：初级或中等。蓝色：良好。红色：高超。", facts: s => [4, 3, 2, 1].map(l => [M.SKILL[l], `${M.count(lvl(s, 'rowd').levels, l)}`]) },
  rulesD: { text: "D 行的判定规则：依次提出三个问题，遇到第一个“否”就停止。", facts: s => [['portfolio', lvl(s, 'rowd').key], ['score', `${M.rowD(lvl(s, 'rowd').levels)} / 3`]] },
  scoreD: { text: "问题在哪里停止，以及它们给出的分数。", facts: s => [['score', `${M.rowD(lvl(s, 'rowd').levels)}`]] },
};
