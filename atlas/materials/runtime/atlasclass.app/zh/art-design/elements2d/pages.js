// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const K = k => M.KEYS.find(x => x.key === k);
const rng = k => { const [a, b] = M.rangeOf(M.KEYS.findIndex(x => x.key === k)); return `${a}–${b}`; };

export const PAGES = [
  {
    kicker: "第1章", title: "2-D 设计的要素", sub: "每件平面作品的组成部分",
    body: `
      <p class="lede">2-D 作品存在于一个平整的表面上：一张纸、一块画布、一幅版画、一块屏幕、一张照片、一个页面版式。其中的一切，都由一份简短清单上的部分构成，这些部分就是<b>要素</b>。</p>
      <p>图形从无到有地搭起最先的几个要素。<b>点</b>标出一个位置。点移动，留下<b>线</b>。线闭合，围出<b>形状</b>。形状被填满，获得<b>明度</b>，也就是明暗的程度（这里是 ${M.STEPS} 级色阶中的第 ${M.INTRO.valueStep} 级）。其他要素也是这样展开的：平面和层、暗示的形体、肌理、空间、不透明度和透明度，以及时间。</p>
      <p>AP 2-D 艺术与设计的作品集没有笔试。阅卷人给你的图像评分，他们在每一张图里都会找的一样东西是<b>2-D 技能的视觉证据</b>：有控制、有目的地运用要素和原则。本章讲要素；第 2 章讲安排这些要素的原则；色彩单独占一章。</p>
      <p>本章的目标是掌握一套能用的词汇：能在作品中看出每个要素，准确地说出它的名称，并说明它在那里起什么作用，这也是你自己的文字说明和老师的评议会对你提出的要求。</p>`,
    cam: { target: [ST.intro, 3.4, 0], az: -6, el: 8, dist: 34 }, lit: 'line0', look: {}, scene: 'intro',
    fig: "点、线、形状、明度",
  },
  {
    kicker: '1.1', title: "阅卷人评什么", sub: "2-D 技能：要素、原则和四个等级",
    body: `
      <p class="lede">College Board 把 2-D 技能定义为 “the application of two-dimensional elements and principles.” 它的清单就是整门课的词汇。</p>
      <ul>
        <li><b>要素</b>（${M.ELEMENTS.length} 个）：${M.ELEMENTS.map(e => e.name).join(', ')}。</li>
        <li><b>原则</b>（${M.PRINCIPLES.length} 个）：统一、变化、节奏、动势、比例、尺度、平衡、强调、对比、重复、图底关系、联系、并置、层次。</li>
      </ul>
      <p>要素是部分；原则是部分如何被安排。一条对角线是要素；它带给整页的动势是正在起作用的原则。</p>
      <p>作品集的两个部分都给这些技能评分。在 Sustained Investigation（占总分的 ${pc(M.PORTFOLIO.si)}，${M.PORTFOLIO.siImages} 张图像）中，它们是评分标准的 D 行，按 1 到 3 分评；在 Selected Works（${pc(M.PORTFOLIO.sw)}，${M.PORTFOLIO.swWorks} 件作品）中，它们是一个 1 到 5 分的整体评分中的 B 项。评分标准用四个词描述技能，术语表给出了每个词的定义：</p>
      ${tbl(['level', 'means'], M.LEVELS.map(l => [l.name, l.means]))}
      <p>D 行的判分规则：如果没有作品显示出良好（熟练）的技能，得 1 分；如果有些作品显示出良好的技能，但没有一件达到高级，得 2 分；如果有些作品显示出高级技能，只有当整个部分的作品显示出从良好到高级的一系列技能时才得 3 分，否则得 2 分。技能只根据图像本身来判断：阅卷人找的是视觉证据，所以它必须在作品中看得见，而不能只靠文字描述。</p>`,
    cam: { target: [ST.vocab + 3.2, 3.6, 0], az: -4, el: 6, dist: 62 }, lit: 'now', look: {}, scene: 'vocab',
    fig: "2-D 技能的词汇",
  },
  {
    kicker: '1.2', title: "点电荷", sub: "一个位置；一排点；聚成色调的点",
    body: `
      <p class="lede"><b>点</b>是最简单的要素：画面平面上的一个位置，通常用一个小圆点或小标记让它可见。</p>
      <p>单独的点就是一个焦点。它放在哪里很重要：靠近画幅中心时显得稳定；靠近边缘或角落时会把视线拉到那里，并与边缘形成张力。图中的红点在画框里游走，说明点的本质是位置，而不是大小。</p>
      <p>点也可以成组地起作用：</p>
      <ul>
        <li><b>成排的点</b>暗示一条线。中间画格里的 ${M.ROW_N} 个点从不相碰，眼睛却把它们连成一条曲线。这就是暗示线（第 1.3 页）。</li>
        <li><b>聚集的点</b>形成色调。在<b>点刻法</b>中，明度来自圆点的密度：点靠得越近，这个区域就读得越深。右边的画格里布满 ${M.STIP.n} 个点，左边稀疏、右边稠密，没有一笔灰色，却出现了由浅到深的渐变。</li>
      </ul>
      <p>同样的道理贯穿印刷和屏幕。半色调印刷用大小不同的圆点构成图像，数字图像则是像素网格，每个像素是一个有一种明度的点。站得足够远，点就不再是点，而变成面积、明度和肌理。</p>`,
    cam: { target: [ST.point, 3.0, 0], az: -4, el: 6, dist: 46 }, lit: 'stipple', look: {}, scene: 'point',
    fig: "一个点、一排点、一个色调",
  },
  {
    kicker: '1.3', title: "直线", sub: "实际线、暗示线、轮廓线和动态线",
    body: `
      <p class="lede"><b>线</b>是运动中的点：一条有长度和方向的路径，长度远大于宽度。线描述边缘、引导视线，也传递情感。</p>
      <ul>
        <li><b>实际线</b>真的存在：铅笔、墨水、线绳的连续标记，矢量描边，切口的边缘。</li>
        <li><b>暗示线</b>不是画出来的，而是读出来的。带缺口的虚线、一排点、分开的形状上对齐的边缘，或者人物的视线方向和指向的手：眼睛会补上缺口，仍然沿着这条线走。图中先出现虚线，然后眼睛补全的那条线渐渐显现。</li>
        <li><b>轮廓线</b>缓慢而准确地沿着形体的边缘走，外缘和内缘都有。盲画轮廓是不看纸面画出来的；横截轮廓线则横跨表面，描述它的弯曲。</li>
        <li><b>动态线</b>又快又松。它捕捉运动、重量和姿势，而不是准确的边缘，常常只要几秒钟。</li>
      </ul>
      <p>这几类可以重叠：一条实际线也可以同时是轮廓线。对作品集来说，重要的是控制：线条的选择要服务于它们的作用，并在各件作品中始终如一地发挥作用。</p>`,
    cam: { target: [ST.lines, 3.0, 0], az: -4, el: 6, dist: 52 }, lit: 'implied', look: {}, scene: 'lines',
    fig: "四类线",
  },
  {
    kicker: '1.3', title: "线的粗细、品质和方向", sub: "粗与细，光滑与参差，平直与斜向",
    body: `
      <p class="lede">沿着同一条路径的两条线，可以说出不同的东西。区别由它们的粗细、品质和方向来承载。</p>
      <p><b>线的粗细</b>是线有多粗、多深。用铅笔、毛笔或压感笔时，它随压力变化：图中笔在两端轻按，中间用力，笔画的半宽从 ${M.W.min} 膨胀到 ${M.W.max}（图中的单位）。变化的粗细可以暗示光和影（光照到的边缘细一些，阴影一侧和形体重叠处粗一些），也可以把线条推前或推后。</p>
      <p><b>线的品质</b>是线的性格：光滑或参差，连续或断续，自信或犹疑，机械或手绘。参差的线显得紧张，光滑的线显得平静。</p>
      <p><b>方向</b>本身就带着一种感觉：</p>
      ${tbl(['direction', "往往被读成"], Object.entries(M.DIR))}
      <p>图中的红线转了半圈：水平，经过斜向，直立，再回来。斜线是倾斜形体的构图显得有动感的原因；第 2 章把这一点作为动势来讲。</p>`,
    cam: { target: [ST.weight, 2.4, 0], az: -4, el: 6, dist: 48 }, lit: 'stroke', look: {}, scene: 'weight',
    fig: "压力变成粗细",
  },
  {
    kicker: '1.4', title: "形状", sub: "几何形和有机形",
    body: `
      <p class="lede"><b>形状</b>是平坦的封闭区域：它有高度和宽度，没有深度。可以由线围出来，也可以由明度、色彩或肌理的变化界定。</p>
      <ul>
        <li><b>几何形</b>规则、可以测量：圆、正方形、三角形、矩形。它们读起来是人造的、有序的、精确的，遍布标志、标牌和建筑。</li>
        <li><b>有机形</b>不规则、自由流动，像树叶、云、水洼或身体。它们读起来是自然的、柔和的或有生命的。</li>
      </ul>
      <p>图形把一个正方形松开成自由的轮廓，再变回去。除了边缘什么都没变，形状的性格却完全改变。形状还可以是<b>抽象的</b>（从真实事物简化而来）或<b>非具象的</b>（不基于任何所见之物）。</p>
      <p>在一件作品里对比这两类形状是常见的策略：在有机形体外围一个利落的几何框，或在一片矩形网格里放一个有机形，那个格格不入的形状就成了视觉焦点。</p>`,
    cam: { target: [ST.shape, 3.2, 0], az: -4, el: 6, dist: 44 }, lit: 'morph', look: {}, scene: 'shape',
    fig: "从几何形到有机形",
  },
  {
    kicker: '1.4', title: "正形和负形", sub: "形状，以及形状周围的形状",
    body: `
      <p class="lede">画幅内的每个形状都造出两个形状：<b>正形</b>（图，即那个东西）和<b>负形</b>（它周围一直到边缘的区域）。</p>
      <p>图中红色的正形从画幅里升起。剩下的蓝色部分并不是空的：它是一个有自己边缘的形状，而这条边缘恰好就是正形的边缘。两者总是共用边界，所以改变一个就改变另一个。</p>
      <p>优秀的设计师会有意地塑造负形区域。让一个形体碰到或被画幅边缘裁切，负空间就裂成分开的形状；留出过于均匀的边距，负空间就变得呆板。修改时有一个有用的检查：眯起眼睛，或把作品倒过来，只看负形。它们是富有变化和趣味的，还是只是剩下的？</p>
      <p>当正形和负形平衡得如此均匀，以至于任何一个都能被看成图，结果就是模棱两可的图底关系，这是第 2 章中的原则之一。</p>`,
    cam: { target: [ST.posneg + 2.4, 3.4, 0], az: -14, el: 10, dist: 40 }, lit: 'negative', look: {}, scene: 'posneg',
    fig: "正形从负形中升起",
  },
  {
    kicker: '1.5', title: "平面和层", sub: "平整的表面，叠在一起",
    body: `
      <p class="lede"><b>平面</b>是平整的表面。最重要的是<b>画面平面</b>，即作品本身的表面；2-D 作品中其他所有平面，要么画在它上面，要么在它上面叠加而成。</p>
      <p><b>层</b>是叠在另一个平面上的平面。2-D 作品里到处都是层：</p>
      <ul>
        <li><b>拼贴</b>：纸张和照片一层压一层地粘贴。</li>
        <li><b>数字图层</b>：图像、文字和调整在编辑软件中叠放，各自修改而不碰其余部分。</li>
        <li><b>版画</b>：一种颜色或一块版印在另一块上面。</li>
        <li><b>绘画</b>：在底层画之上的罩染和淡彩。</li>
      </ul>
      <p>图形把 ${M.LAYERS.length} 个平面拉开，再把它们压平。顺序决定看见什么：前面的平面盖住它下面的一切，中间平面上挖出的洞让后面的平面透出来。压平以后，这一叠成了一幅画，但它的顺序仍然被读成近和远。</p>
      <p>你的 Sustained Investigation 可以这样展示过程：一件作品在加上某一层之前和之后的图像，就是练习和修改的视觉证据。</p>`,
    cam: { target: [ST.layers, 3.2, 1.6], az: -38, el: 14, dist: 38 }, lit: 'middle', look: {}, scene: 'layers',
    fig: "三个平面，被拉开",
  },
  {
    kicker: '1.6', title: "形体", sub: "在平整表面上暗示出的体积",
    body: `
      <p class="lede"><b>形体</b>有三个维度：高度、宽度和深度。2-D 作品不可能有真实的深度，所以要<b>暗示</b>形体，主要靠明度。</p>
      <p>图形把一个平的圆（一个形状）放在用六个明度塑造的同一个圆旁边。第二个被看成球体，其实和第一个一样是平的：拖动图形转一转，就能看到。</p>
      ${tbl(['part', 'step', "它落在哪里"], [
        ['highlight', M.SPHERE.highlight, "最亮的点，正对着光"],
        ['light', M.SPHERE.light, "朝向光的一侧"],
        ['halftone', M.SPHERE.halftone, "表面转开的地方"],
        ['core shadow', M.SPHERE['core shadow'], "形体上最暗的一带，在背离光的地方"],
        ['reflected light', M.SPHERE['reflected light'], "从地面反射回来的光，在阴影边缘"],
        ['cast shadow', M.SPHERE['cast shadow'], "在地面上，背离光的一侧"],
      ])}
      <p>这些级别在图中选定的 1 到 ${M.STEPS} 级明度色阶上（第 1.7 页）。有两个常见的失误：把反光画得和受光面一样亮（反光属于暗部：这里是第 ${M.SPHERE['reflected light']} 级，比明暗交界线的 ${M.SPHERE['core shadow']} 浅，但比亮部的 ${M.SPHERE.light} 深得多），以及沿着整个周边画一圈深色轮廓线，这会把形体重新压回成形状。</p>
      <p>随着光线摆动，每个明度都跟着移动：高光朝向光，投影背离光。整件作品中光线保持一致，就是技能的视觉证据。</p>`,
    cam: { target: [ST.form, 3.2, 0], az: -4, el: 6, dist: 40 }, lit: 'sphere', look: {}, scene: 'form',
    fig: "圆变成球",
  },
  {
    kicker: '1.7', title: "明度与明度对比", sub: "明度色阶；对比让东西看得见",
    body: `
      <p class="lede"><b>明度</b>是东西有多亮或多暗，从白到黑。每种颜色也有明度（第 3 章），这就是为什么转成灰度的照片仍然能读懂。</p>
      <p><b>明度色阶</b>把这个范围分成均匀的级别。图中的色阶有 ${M.STEPS}：第 1 级是白，第 ${M.STEPS} 级是黑，第 ${(M.STEPS + 1) / 2} 级是中灰。亲手做一个，让每一级看起来与下一级间隔均匀，是锻炼控制力的标准练习。</p>
      <p><b>明度对比</b>是相邻明度之间的差异。图形把一个方块固定在第 ${M.CONTRAST.fig} 级，并让它下面的底色从 1 扫到 ${M.STEPS}。在色阶的任何一端，方块都最清楚，有 ${M.CONTRAST.fig - 1} 级的对比；当底色接近第 ${M.CONTRAST.fig} 级时，边缘逐渐消退，两者相同时方块就消失了。</p>
      <ul>
        <li><b>高对比</b>（明度相距很远）使边缘锐利，吸引眼睛：作品中最强的对比往往就是它的视觉焦点。</li>
        <li><b>低对比</b>（明度彼此接近）使边缘柔和、安静、富有空气感，也让形状互相融合。</li>
      </ul>
      <p>对任何作品都可以做一个快速检查：把它拍成灰度照片。如果重要的部分不突出，不论颜色如何，都是明度太接近了。</p>`,
    cam: { target: [ST.value, 3.6, 0], az: -4, el: 6, dist: 42 }, lit: 'ground', look: {}, scene: 'value',
    fig: "一个图形，一片扫过的底色",
  },
  {
    kicker: '1.7', title: "高调、低调、明暗对比法", sub: "作品所用的明度范围",
    body: `
      <p class="lede">作品的<b>调子</b>是它所处的那一段明度色阶。同一个主体换一个调子，感觉就不同。</p>
      <ul>
        <li><b>高调</b>：大多是浅明度。图中只用第 ${rng('high')} 级。它读起来通透、明亮、柔和或平静。</li>
        <li><b>低调</b>：大多是深明度，这里是第 ${rng('low')} 级。它读起来沉重、神秘或亲密。</li>
        <li><b>明暗对比法</b>（chiaroscuro，意大利语意为“明—暗”）：强烈的光影对比，戏剧性地塑造形体，这里用的是整个范围，第 ${rng('chiaro')} 级，光从第 ${K('chiaro').tones.light} 级到 ${K('chiaro').tones['core shadow']} 级掠过形体，底色很深。它最极端的形式，即大部分是黑暗、只有少数受光区域，叫作暗调主义（tenebrism），与卡拉瓦乔联系在一起。</li>
      </ul>
      <p>图形保持球体的布局不变，只改变它的明度；红色括号标出每种调子用到的级别。</p>
      <p>选择调子是关于情绪的决定，也可以是一次探究的一部分：研究记忆的学生，可以让一个系列保持高调、淡而发白，再转入低调来表现那些更难面对的记忆。把这个选择写下来，就是技能服务于想法的证据。</p>`,
    cam: { target: [ST.key, 3.0, 0], az: -4, el: 6, dist: 38 }, lit: 'bracket', look: {}, scene: 'key',
    fig: "一个球体，三种调子",
  },
  {
    kicker: '1.8', title: "肌理", sub: "实际的、模拟的和创造的",
    body: `
      <p class="lede"><b>肌理</b>是表面的质感：粗糙、光滑、柔软、颗粒状、湿滑。在 2-D 作品中它有三种。</p>
      ${tbl(['kind', "它是什么", 'examples'], [
        ['actual', "真实存在：可以摸到", "厚涂颜料（impasto）、拼贴、掺沙的颜料、刺绣、压纹纸"],
        ['simulated', "画出来或拍出来，像一种真实的表面", "铅笔画的木纹、画出来的毛皮、一张锈迹的照片"],
        ['invented', "一组不模仿任何真实表面的标记", "排线、重复的符号、数字图案"],
      ])}
      <p>图形让指尖划过三块面板。在实际肌理上，指尖随着凸起上下起伏；在另外两块上，它保持水平，因为它们是平的。模拟肌理和创造肌理是<b>视觉上的</b>：看得见，摸不到。</p>
      <p>在作品集里，阅卷人只能看到数字图像，所以实际肌理必须拍出来才看得见：从低角度掠过表面的光，会让凸起的部分显出浮雕感，局部图可以近距离展示它。肌理也会改变明度：粗糙的区域会捕捉到细小的阴影，读起来比同样材料的光滑区域更深。</p>`,
    cam: { target: [ST.texture, 2.6, 0], az: -8, el: 26, dist: 46 }, lit: 'tactual', look: {}, scene: 'texture',
    fig: "摸得到与看得到",
  },
  {
    kicker: '1.9', title: "空间", sub: "正形和负形；浅空间和深空间；暗示的深度",
    body: `
      <p class="lede"><b>空间</b>是物体周围、物体之间和物体内部的区域。在2-D 作品中，空间有两层含义：画面表面的平面空间，以及深度的错觉。</p>
      <p><b>正空间与负空间</b>的作用和正形、负形相似（见第 1.4 页）：前者是物体占据的区域，后者是物体周围的区域。充足的负空间可以让主体突出、显眼；拥挤的空间则会显得杂乱或紧张。</p>
      <p><b>浅空间与深空间。</b>在浅空间里，所有物体都贴近画面，像墙上的形状；在深空间里，画面像一扇窗，向后打开。图中的三个形状可以在两种空间之间移动。平面状态：大小相同、基线相同、明度相同。深空间状态：这些形状用四种深度线索：</p>
      <ul>
        <li><b>遮挡</b>：一个形状盖住另一个，就显得在前面。</li>
        <li><b>大小</b>：同样的东西画得更小，就显得更远。</li>
        <li><b>位置</b>：在画面上越高（越靠近地平线），就显得越远。</li>
        <li><b>明度与细节</b>：远处的东西更浅、对比更弱、细节更少（空气透视）。</li>
      </ul>
      <p>这些都不是真正的深度；空间只是<b>暗示出来的</b>。最强的线索是线性透视，将在第 4 章专门讲。</p>
`,
    cam: { target: [ST.space, 3.2, 0], az: -4, el: 6, dist: 38 }, lit: 'snear', look: {}, scene: 'space',
    fig: "从浅到深",
  },
  {
    kicker: '1.10', title: "不透明度与透明度", sub: "平面挡住什么，又让什么透过",
    body: `
      <p class="lede"><b>不透明度</b>是一个平面挡住背后物体的程度；<b>透明度</b>是它让多少透过。两者是同一把尺子的两端：100% 不透明就是完全不透明。</p>
      <p>图中的红色平面从 ${pc(M.OP.max)} 不透明变到 ${pc(M.OP.min)}，再变回来。不透明时，它直接盖住蓝色平面，两者是两个形状，一个在前。透明时，重叠的部分会出现<b>第三个形状</b>，有自己的明度和颜色，两个平面好像互相穿过。</p>
      <p>透明层还会叠加。右边，每张同样的有色薄膜都让背后的光透过 ${pc(1 - M.FILM.a)}。一张薄膜让纸变暗 ${pc(M.cover(1))}；两张重叠处是 ${pc(M.cover(2))}（不是 ${pc(2 * M.FILM.a)}）；三张重叠处是 ${pc(M.cover(3))}。每张薄膜只让到达它的光透过 ${pc(1 - M.FILM.a)}，所以剩下的光是 ${(1 - M.FILM.a).toFixed(1)} × ${(1 - M.FILM.a).toFixed(1)} × …，变暗的程度就是 1 减去它。</p>
      <p>实际创作中有：水彩罩染、拷贝纸和薄棉纸、数字软件中的图层不透明度、摄影中的多重曝光、醋酸纤维片上的墨水。重叠的透明平面可以同时呈现两件事，或者透过一件事看另一件事，这常常很适合表现记忆、身份或时间。</p>
`,
    cam: { target: [ST.trans, 3.2, 0], az: -4, el: 6, dist: 42 }, lit: 'frontop', look: {}, scene: 'trans',
    fig: "从不透明到透明",
  },
  {
    kicker: '1.11', title: "时间", sub: "顺序、暗示的运动、系列",
    body: `
      <p class="lede">静止的图像只是一个瞬间，但2-D 作品仍然可以表现<b>时间</b>：变化、顺序和运动。</p>
      <ul>
        <li><b>顺序</b>：把分开的画格按先后顺序阅读，就像漫画、分镜和连续照片。时间在画格之间的空隙里流逝。图中视线从左到右读 ${M.FRAMES} 个画格，一个球在其中升起又落下。埃德沃德·迈布里奇（Eadweard Muybridge）拍摄的奔马照片（${M.MUYBRIDGE}）把一个动作拆成了一组连续画面。</li>
        <li><b>暗示的运动</b>：一个画格就能暗示运动，办法有重复、渐隐的影像（球后面的 ${M.GHOSTS} 个残影）、模糊、速度线、斜线，或者定格在迈步一半的人物。马塞尔·杜尚（Marcel Duchamp）的<i>《下楼梯的裸女，第 2 号》</i>（${M.DUCHAMP}）把同一个人物的许多位置叠在一起。</li>
        <li><b>系列</b>：几件为一起观看而创作的作品，每件都是一种变化，这样各件之间的变化也成了意义的一部分。克洛德·莫奈（Claude Monet）画过一组干草堆系列，描绘光线和季节的变化（1890–91）。</li>
      </ul>
      <p>时间也内置在作品集中。视频和动画的静帧是可以接受的，而“持续探究”本身就是一个随时间展开的序列：${M.PORTFOLIO.siImages} 张图像展示一项探究如何通过练习、实验和修改发展起来。你呈现它们的顺序，就是在讲这个故事。</p>
`,
    cam: { target: [ST.time, 3.0, 0], az: -4, el: 6, dist: 44 }, lit: 'playhead', look: {}, scene: 'time',
    fig: "一个序列和一个画格",
  },
];

const tones = s => { const c = M.cycle(s, 'key', M.KEYS.length); return M.KEYS[c.k]; };
export const PLATES = {
  point0: { text: "点：在画面上的一个位置。移动它，就画出一条线。", facts: () => [['dimensions', "没有：只有位置"]] },
  line0: { text: "移动的点留下的线。封闭起来，就围成一个形状。", facts: s => [['now', M.introStage(M.U(s, 'intro'))]] },
  shape0: { text: "由封闭的线围成的形状，再填上一个明度。", facts: () => [['value', `第 ${M.INTRO.valueStep} 步，共 ${M.STEPS} 步`]] },
  elements: { text: "CED 2-D 技能中的十三个元素：构成2-D 作品的各个部分。", facts: () => [['count', `${M.ELEMENTS.length}`], ['color', "有专门的一章，第 3 章"]] },
  principles: { text: "原则：元素如何安排。第 2 章。", facts: () => [['count', `${M.PRINCIPLES.length}`]] },
  now: { text: "一次一个元素，以及它是什么。", facts: s => { const e = M.ELEMENTS[M.cycle(s, 'vocab', M.ELEMENTS.length).k]; return [[e.name, e.is]]; } },
  levels: { text: "评分标准中的四个词，说明视觉证据所显示的技能水平，按其术语定义。", facts: () => M.LEVELS.map(l => [l.name, l.means]) },
  lone: { text: "单独的一个点：它的位置，靠近中心还是靠近边缘，决定了它与画幅之间的张力。", facts: s => { const [x, y] = M.pointAt(M.U(s, 'point')); return [["离中心", `${Math.hypot(x, y).toFixed(1)} units`]]; } },
  row: { text: "排成一行的点：它们从不相碰，但眼睛会把它们连成一条暗示的线。", facts: s => [['shown', `${M.rowShown(M.U(s, 'point'))} of ${M.ROW_N}`]] },
  stipple: { text: "点彩：把点聚集起来，用密度形成明度。点越多，色调越深。", facts: s => [['dots', `${M.stipShown(M.U(s, 'point'))} of ${M.STIP.n}`], ['density', "从左到右上升"]] },
  actual: { text: "实线：一条连续的、真正画出来的笔迹。", facts: () => [['examples', "铅笔、墨水、线、矢量描边"]] },
  implied: { text: "暗示的线：有间隔的短划。眼睛把它们接起来，读成一条线。", facts: () => [['also', "对齐的边缘、一排点、一道视线"]] },
  contour: { text: "轮廓线：沿着形体的边缘，缓慢而准确地描出。", facts: () => [['variants', "盲画轮廓、横截轮廓"]] },
  gesture: { text: "动态线：快速而放松，用来表现运动、重量和姿势。", facts: () => [['speed', "几秒钟，而不是几分钟"]] },
  stroke: { text: "一笔，粗细随笔的压力变化。", facts: s => { const x = M.penAt(M.U(s, 'weight')); return [['pressure', pc(M.pressure(x))], ['half-width', M.weightAt(x).toFixed(2)]]; } },
  pressure: { text: "沿笔画的压力（图中自带的数值）：两端轻，中间饱满。", facts: () => [["半宽范围", `${M.W.min} to ${M.W.max}`]] },
  quality: { text: "线条品质：线条本身的性格，与它的路径无关。", facts: () => M.QUALITY.map((q, i) => [q, ["平静、流畅", "紧张、不安", "犹豫、暗示"][i]]) },
  dir: { text: "转了半圈的线，以及每个方向通常暗示的感觉。", facts: s => { const a = M.angleAt(M.U(s, 'weight')); return [['angle', `${Math.round(a)}°`], [M.dirOf(a), M.DIR[M.dirOf(a)]]]; } },
  morph: { text: "一个形状，从正方形（几何形）到自由轮廓（有机形）。只有边缘在变。", facts: s => [['organic', pc(M.organicAt(M.U(s, 'shape')))]] },
  geo: { text: "几何形：规则、可以测量、人造的。", facts: () => [['shapes', "圆形、三角形、正方形"]] },
  org: { text: "有机形：不规则、自由，像生物一样。", facts: () => [["读作", "自然、柔和、有生命"]] },
  format: { text: "画幅：作品的边缘。在边缘之内，一切不是正形就是负形。", facts: () => [["此处大小", `${M.FORMAT.w} × ${M.FORMAT.h}`]] },
  positive: { text: "正形：主体，眼睛认作主角的那个东西。", facts: s => [['now', M.liftAt(M.U(s, 'posneg')) > 0.5 ? "被提出来" : "就位"]] },
  negative: { text: "负形：正形周围的区域。它与正形共用每一条边缘。", facts: () => [["修改方法", "单独看它：它有意思吗？"]] },
  back: { text: "后层平面：其他图层所在的底。", facts: () => [['order', "3 层中的第 1 层，最远"]] },
  middle: { text: "中层平面：带一个洞的条带，后层平面从洞里透出来。", facts: () => [['order', "3 层中的第 2 层"]] },
  front: { text: "前层平面：最近，并盖住它下面的东西。", facts: () => [['order', "3 层中的第 3 层，最近"]] },
  flat: { text: "一个圆：一个形状，单一的平涂明度，没有体积。", facts: () => [['values', '1']] },
  sphere: { text: "同一个圆，用六个明度塑造：它读起来像一个球体，尽管它是平的。", facts: () => M.PARTS.map(p => [p, `step ${M.SPHERE[p]}`]) },
  light: { text: "光：它的方向决定每个明度落在哪里。", facts: s => [['from', `${Math.round(M.lightAt(M.U(s, 'form')))}°（90° 为正上方）`]] },
  legend: { text: "用来塑造球体的六个明度，取自 1 到 9 的明度等级。", facts: () => M.PARTS.map(p => [p, `${M.SPHERE[p]}`]) },
  scale: { text: `一个 ${M.STEPS} 等分的明度等级，从白到黑。`, facts: () => [["步骤 1", 'white'], [`step ${(M.STEPS + 1) / 2}`, "中灰"], [`step ${M.STEPS}`, 'black']] },
  ground: { text: "图形下面的底，扫过整个明度等级。", facts: s => [['step', `${Math.round(M.groundAt(M.U(s, 'value')))}`]] },
  figure: { text: `图形固定在第 ${M.CONTRAST.fig} 级。它是否看得清，只取决于与底的对比。`, facts: s => [['contrast', `${Math.abs(Math.round(M.groundAt(M.U(s, 'value'))) - M.CONTRAST.fig)} steps`]] },
  marker: { text: "现在底在明度等级上的位置。", facts: s => [['step', `${Math.round(M.groundAt(M.U(s, 'value')))}`]] },
  keyground: { text: "底：背景的明度，由调性决定。", facts: s => [['step', `${tones(s).tones.ground}`]] },
  keysphere: { text: "每种调性下同一个塑造出来的球体：只有明度在变。", facts: s => [['key', tones(s).name]] },
  keyscale: { text: "这种调性取用的明度等级。", facts: () => [['steps', `1 到 ${M.STEPS}`]] },
  bracket: { text: "这种调性用到的等级范围。", facts: s => { const k = M.cycle(s, 'key', M.KEYS.length).k, [a, b] = M.rangeOf(k); return [['key', M.KEYS[k].name], ['steps', `${a}–${b}`]]; } },
  tactual: { text: "实际肌理：凸起的纹路，真实存在。指尖能摸到。", facts: () => [['ridges', `${M.RIDGES}`], ['felt', 'yes']] },
  tsimulated: { text: "模拟肌理：木纹，画出来的。看起来像一个表面，其实是平的。", facts: () => [['felt', "不能：只是视觉上的"]] },
  tinvented: { text: "虚构肌理：一种不模仿任何真实事物的笔迹图案。", facts: () => [['felt', "不能：只是视觉上的"]] },
  tip: { text: "指尖划过三块面板：只有在实际肌理上才会升起。", facts: s => { const t = M.tipAt(M.U(s, 'texture')), k = Math.min(Math.floor(t * 3), 2); return [['over', M.TEXTURE[k].name]]; } },
  spaceplane: { text: "画面。形状周围的区域是负空间。", facts: () => [["深度线索", M.CUES.join(', ')]] },
  snear: { text: "近处的形状：在深空间里，最大、最低、最暗，并且与中间的形状重叠。", facts: s => [['depth', pc(M.deepAt(M.U(s, 'space')))]] },
  smid: { text: "中间的形状：被近处的形状盖住，所以读起来在它后面。", facts: s => [['depth', pc(M.deepAt(M.U(s, 'space')))]] },
  sfar: { text: "远处的形状：最小、最高、最浅。", facts: s => [['depth', pc(M.deepAt(M.U(s, 'space')))]] },
  horizon: { text: "地平线：靠近它的形状读起来更远。", facts: () => [['cue', 'placement']] },
  behind: { text: "后面的平面：始终不透明。", facts: () => [['opacity', '100%']] },
  frontop: { text: "前面的平面：它的不透明度在变化。不透明时，它遮住重叠部分；透明时，重叠部分变成第三个形状。", facts: s => [['opacity', pc(M.opAt(M.U(s, 'trans')))]] },
  film: { text: `同样的有色薄膜。每张都让背后的光透过 ${pc(1 - M.FILM.a)}，所以重叠处变暗 1 − ${(1 - M.FILM.a).toFixed(1)}ⁿ。`, facts: () => [1, 2, 3].map(k => [`${k} sheet${k > 1 ? 's' : ''}`, pc(M.cover(k))]) },
  frames: { text: `由 ${M.FRAMES} 个画格组成的序列：每格一个瞬间，按顺序阅读。`, facts: () => [["时间流逝", "在画格之间"]] },
  playhead: { text: "现在正在读的画格。", facts: s => [['frame', `${M.cycle(s, 'time', M.FRAMES).k + 1} of ${M.FRAMES}`]] },
  motion: { text: "单个画格中暗示的运动：球和它刚才所在的位置。", facts: () => [['devices', "重复的影像、模糊、速度线"]] },
  ghosts: { text: "球重复的、渐隐的影像：眼睛把它们读成球的轨迹。", facts: () => [['ghosts', `${M.GHOSTS}`]] },
};
