// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every fact and date comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WORK;
const wave = { text: "浪：这幅版画构图的纸模型，经过简化。", facts: () => [['color', "普鲁士蓝"], ['shape', "卷曲的浪头，带着爪子一样的泡沫"]] };
const boats = { text: `${M.BOATS} 条又长又窄的船，在浪中奋力划行。`, facts: () => [['boats', `${M.BOATS}`]] };
const fuji = { text: "富士山：整个系列的主题，却是画面中最小的东西。", facts: () => [["在画面中的大小", 'small'], ['place', "中央，在浪卷之下"]] };

export const PAGES = [
  {
    kicker: "第 4 章", title: "跨文化、跨时代的艺术", sub: "怎样观看、谈论和评判任何一件艺术作品",
    body: `
      <p class="lede">每一种文化、每一个时代的人都创作过艺术。仔细观看，并把所见用语言表达出来，是一项可以学会的技能。</p>
      <p>艺术批评者通常分四步进行，顺序始终不变：</p>
      ${tbl(['step', "问题", "你要做的事"], M.STEPS.map(([k, q, d], i) => [`${i + 1}. ${k}`, q, d]))}
      <p>顺序很重要。如果先下判断（“我不喜欢它”），你就不再看了。先描述、先分析，能给你证据，让你的判断不止是一种感觉。</p>
      <p>本章用日本的一幅著名版画走完这四步，然后把它与其他地方、其他时代的艺术放在一起比较。</p>
    `,
    cam: cam('steps', 46, { dy: 4, el: 8 }), lit: 'step_describe', look: {}, scene: 'steps',
    fig: "四个步骤",
  },
  {
    kicker: '4.1', title: "描述", sub: "画面上有什么，仅此而已",
    body: `
      <p class="lede">作品：<b>${W.title}</b>，常被称为<b>${W.nick}</b>，作者${W.artist}，${W.date}。</p>
      <p>要<b>描述</b>，就只列出任何人都能看到的东西。还不要发表意见。</p>
      ${tbl(["你看到的", 'details'], M.SEE)}
      <p>注意尺寸：约 ${W.cm[0]} 乘 ${W.cm[1]} cm，比一张笔记本纸大。它是为了多次印刷、低价出售而作，而不是为了单独挂在博物馆里。</p>
      <p>这张图是这幅版画构图的简化纸模型，不是版画本身。</p>
    `,
    cam: cam('wave', 40, { dy: 3, el: 6 }), lit: 'wave1', look: {}, scene: 'wave',
    fig: "《神奈川冲浪里》的纸模型",
  },
  {
    kicker: '4.2', title: "分析", sub: "要素和原则是怎样被运用的",
    body: `
      <p class="lede">要<b>分析</b>，就用第 1 章的词语来解释作品是怎样组织的。</p>
      <ul class="rules"><li><b>运动感：</b>视线沿着浪向上，绕过爪子一样的浪卷，落到富士山。</li><li><b>比例和对比：</b>巨大的浪与小小的船和小小的山形成对照。</li><li><b>强调：</b>富士山虽小，却靠近中心，被框在浪卷下的空隙里。</li><li><b>重复：</b>前面的小浪有一个形状像富士山的峰，这个呼应把两者联系在一起。</li><li><b>色彩：</b>有限的蓝色调，让整幅画统一起来。</li></ul>
      <p>每一点都说出一个要素或原则，并指出它在哪里。这才是分析，而不只是喜欢或不喜欢。</p>
    `,
    cam: cam('path', 40, { dy: 3, el: 6 }), lit: 'eyepath', look: {}, scene: 'path',
    fig: "视线走过的路径",
  },
  {
    kicker: '4.3', title: "诠释", sub: "意义，以及解释它的背景",
    body: `
      <p class="lede">要<b>解读</b>，就说出作品的含义或给人的感受，并用前两步得到的证据来支持。</p>
      <p>一种解读：大海巨大而危险，船上的人渺小而挣扎，而富士山在这一切之外，平静而不动。是自然的力量，对着某种长久不变的东西。</p>
      <p><b>背景</b>，也就是它在何时、何地、为何而作的事实，可以加强一种解读。但只有一部分事实是<b>相关的</b>：</p>
      ${tbl(['fact', "有助于解释它吗？"], M.CONTEXT.map(([t, r]) => [t, r ? 'yes' : 'no']))}
      <p>北斋创作它时大约 ${M.AGE[0]} 岁，住在${W.place}。</p>
    `,
    cam: cam('context', 48, { dy: 3, el: 10 }), lit: 'cards', look: {}, scene: 'context',
    fig: "给相关背景分类",
  },
  {
    kicker: '4.4', title: "评判", sub: "以标准为依据的判断",
    body: `
      <p class="lede">要<b>评判</b>，就判断作品是否成功，并说明理由。好的判断要用<b>标准</b>：你用来衡量的尺度。</p>
      ${tbl(['criterion', "问题"], [['composition', "各个部分是否配合起来引导视线？"], ['craftsmanship', "它制作得是否熟练、用心？"], ['expression', "它是否让你有所感受或有所思考？"], ['originality', "它是新的想法，还是表现想法的新方式？"]])}
      <p>这些条形显示的是一位观者的评分（满分 ${M.MAXR}），只是一个例子；另一位观者可能有不同的看法。判断有力，不在于分数，而在于每个评分都能指回证据。</p>
      <p>你也可以用同样的方法评判自己的作品，艺术家就是这样修改作品的。</p>
    `,
    cam: cam('judge', 36, { dy: 2.6 }), lit: 'ratings', look: {}, scene: 'judge',
    fig: "四条标准，已评分",
  },
  {
    kicker: '4.5', title: "跨文化、跨时代", sub: "艺术告诉我们创作它的人是怎样的",
    body: `
      <p class="lede">艺术展现人们怎样生活、看重什么。同样的四个步骤适用于任何地方、任何时代的艺术。</p>
      ${tbl(['work', 'where', 'when'], M.TIMELINE.map(([, n, p, d]) => [n, p, d]))}
      <p>时间线按顺序排列，最老的在前。它不按比例：仅仅从拉斯科到金字塔的间隔就超过 12,000 年。</p>
      <p>每件作品满足的需求不同：为统治者建的陵墓，为女神建的神庙，人人买得起的版画。问“这是谁做的，为谁做的？”也是解读的一部分。艺术还会远行：1800 年代后期，像${W.nick}这样的日本版画被欧洲画家收藏，文森特·梵高还临摹了其中一些。</p>
    `,
    cam: cam('time', 70, { dy: 2.6, el: 8 }), lit: 'works', look: {}, scene: 'time',
    fig: "作品的时间线",
  },
];

export const PLATES = {
  ...Object.fromEntries(M.STEPS.map(([k, q, d], i) => [`step_${k}`, { text: `第 ${i + 1} 步，${k}：${q}`, facts: () => [['you', d]] }])),
  wave1: wave, wave2: wave, boats1: boats, boats2: boats, fuji1: fuji, fuji2: fuji,
  eyepath: { text: "视线走过的路径，由浪的曲线决定。", facts: () => [['from', "浪的左脚"], ['to', "富士山"]] },
  frame: { text: "浪卷下的空隙像一个框，把富士山框了起来。", facts: () => [['frames', "富士山"]] },
  trays: { text: "两个托盘：有助于解释意义的背景，和无助于解释的背景。", facts: () => [['relevant', `${M.CONTEXT.filter(x => x[1]).length}`], ["无关", `${M.CONTEXT.filter(x => !x[1]).length}`]] },
  cards: { text: "关于作品的事实，一次分一条。", facts: s => { const [t, r] = M.CONTEXT[M.contextAt(s).k]; return [['fact', t], ['relevant', r ? 'yes' : 'no']]; } },
  criteria: { text: `四条标准，每条是一把满分 ${M.MAXR} 的尺。`, facts: () => M.CRITERIA.map(([n]) => [n, `满分 ${M.MAXR}`]) },
  ratings: { text: "一位观者的评分，作为依据标准做判断的例子。", facts: () => M.CRITERIA.map(([n, v]) => [n, `${v}`]) },
  timeline: { text: "一条从大约 17,000 年前到 1889 年的时间线，按顺序排列，但不按比例。", facts: () => [['works', `${M.TIMELINE.length}`]] },
  works: { text: "来自六种文化的六件作品。", facts: s => { const [, n, p, d] = M.TIMELINE[M.timeAt(s).k]; return [['work', n], ['where', p], ['when', d]]; } },
};
