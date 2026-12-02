// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. The passage is Roosevelt's own words (source in model.js); the
// prompt, theses, paragraphs and the sample essay are written for Atlas and the pages say so. Rubric wording is the
// College Board's scoring rubric for Question 2 (effective Fall 2019) and the CED (effective Fall 2024).
import * as M from './model.js';
import { ST } from './world.js';

const { EXAM, ROWS, SENT, CHOICES, MOVES, BODIES, THESES, CHAIN, BANDS, ESSAY, SCORE, TRAPS } = M;
// a quotation set off like an equation, with its source
const q = (t, who) => `<blockquote style="border-left: 1px solid var(--mid); margin: 0 0 14px; padding-left: 14px; font: 17px/1.45 var(--serif); color: var(--strong)">${t}${who ? `<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span>` : ''}</blockquote>`;
// a student's (Atlas-written) writing, set as a draft
const draft = (t, who = "为 Atlas 编写") => `<div style="border: 1px dashed var(--faint); border-radius: 8px; padding: 10px 14px; margin: 0 0 14px; font: 16px/1.5 var(--serif); color: var(--strong)">${t}<br><span style="font: 11px var(--mono); color: var(--muted)">${who}</span></div>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const stable = M.PROMPT_STABLE.replace(/\[[^\]]+\]/g, m => `<i>${m}</i>`);
const tasks = `<ul>${M.PROMPT_TASKS.map(t => `<li>${t}</li>`).join('')}</ul>`;
const passage = `<ol class="passage">${SENT.map((s, i) => `<li${i && s.p !== SENT[i - 1].p ? ' class="pp"' : ''}>${s.text}</li>`).join('')}</ol>`;
const prompt = `${q(`${M.BACKGROUND} ${M.TASK}`, "为 Atlas 编写的第 2 题题目")}<p>In your response you should do the following:</p>${tasks}`;
const range = m => `${m.a}–${m.b}`;
const pts = n => `${n} ${n === 1 ? 'point' : 'points'}`;
const B = k => BANDS[k];
const pace = M.PACE.reduce((a, p) => a + p[1], 0);

export const PAGES = [
  {
    kicker: "第 6 章", title: "修辞分析论述文", sub: "第 2 题:作者做了什么,为什么",
    body: `
      <p class="lede">Question 2 hands you a passage of nonfiction, ${EXAM.words[0]} to ${EXAM.words[1]} words long, and asks what choices its writer made and why those choices work on the people the writer was addressing.</p>
      <p>The figure lays a whole passage on the table: the opening of Franklin D. Roosevelt’s first inaugural address, ${M.WORDS} words in ${SENT.length} sentences, one grey bar for each stretch of a line. A reader’s highlighter lights one choice at a time in red. Then two blue threads run from it, one to the writer’s purpose and one to the audience.</p>
      <p>A <b>rhetorical analysis</b> is an essay about those threads. Highlighting is only where it starts. The points come from explaining how each choice serves the writer’s purpose with that audience.</p>
      ${tbl(['row', 'scores', 'points'], ROWS.map(r => [r.key, r.name.toLowerCase(), `0–${r.max}`]))}
      <p>The essay is worth ${EXAM.points} points. The three essays of Section II share ${EXAM.section}, including a ${EXAM.reading}-minute reading period, and make up ${EXAM.weight}% of the exam score. About ${EXAM.minutes} minutes per essay is the recommended pace.</p>
      <p>This chapter follows the essay in the order you write it: the prompt, the situation, the choices, a thesis, a plan, evidence and commentary, each rubric row, and a full sample essay on the Roosevelt passage, scored row by row. It puts to work the skills of Chapters 1 to 4: the rhetorical situation, introductions and conclusions, claims and theses, the line of reasoning and commentary, and style.</p>`,
    cam: { target: [ST.strip + 3.2, 0.6, 0.4], az: -12, el: 44, dist: 64 }, lit: 'choice', look: {}, scene: 'strip',
    fig: "一个选择,以及它的用途",
  },
  {
    kicker: "第 2 题 · 题目", title: "题目", sub: "固定的措辞,以及它前面的那一行",
    body: `
      <p class="lede">第 2 题的每道题目都用同样的措辞。每年只有方括号里的部分会变。</p>
      ${q(`<i>[Background on the rhetorical situation].</i> ${stable}`, "固定的题目措辞,AP English Language CED")}
      <p>下面是五项任务,每年都一样:</p>
      ${tasks}
      <p>“Read the passage carefully” 之前的那一行是<b>背景</b>:用一两句话说明谁写了这篇文段、何时写的、写给谁、在什么场合。把它当作论据。它在你读文段的任何一个词之前,就把修辞情境交给了你,而且你应当利用它。下面是针对本章文段的一道题:</p>
      ${q(`${M.BACKGROUND} ${M.TASK}`, "为 Atlas 编写的第 2 题题目")}
      ${tbl(["来自背景", ''], M.FACTS.map(f => [f.name, f.val]))}
      <p>也要仔细读任务句的结尾。“To convey his message about the crisis” 告诉你每个选择都必须与什么相联系。有些题目会直接点明这条信息,就像 CED 的示例那样:“to convey her message that perseverance can make a difference.” 只是重复这个短语的论点,只是在重述题目。你的论点必须说明作者是如何做到的。</p>
      <p>花掉这 ${pace} 分钟的一种方式:</p>
      ${tbl(['step', 'minutes'], M.PACE.map(p => [p[0], p[1]]))}
      <p>图中用红色点亮背景那一行。它的四个事实一个接一个地从卡片上升起,落在修辞情境的板上。</p>`,
    cam: { target: [ST.prompt + 1.2, 0.4, 0.2], az: -6, el: 50, dist: 46 }, lit: 'background', look: {}, scene: 'prompt',
    fig: "把背景那一行当作论据来读",
  },
  {
    kicker: "第 2 题 · 修辞情境", title: "读出情境", sub: "缘起(exigence)、受众、目的、背景环境",
    body: `
      <p class="lede">在寻找选择之前,先通读一遍文段,弄清它的情境。选择只有放在情境中才能得到解释。</p>
      <p>一篇文本的<b>修辞情境</b>(rhetorical situation)是它的缘起、目的、受众、作者、背景环境和信息合在一起的整体。</p>
      <ul>
        <li><b>缘起</b>(exigence)是促使作者写作、并且在此时写作的原因。</li>
        <li><b>目的</b>(purpose)是作者希望达成的事。一篇文本可以有不止一个目的。</li>
        <li><b>受众</b>(audience)有共同的和各自的信念、价值观、需要和背景。</li>
        <li><b>背景环境</b>(context)是时间、地点和场合。</li>
      </ul>
      ${tbl(['', "罗斯福,1933 年"], [['writer', M.SITUATION.writer], ['audience', M.SITUATION.audience], ['exigence', M.SITUATION.exigence], ['purpose', M.SITUATION.purpose], ['context', M.SITUATION.context]])}
      <p>要在文段本身中找目的,而不只是在题目中找。罗斯福两次陈述了自己的目的。他 “convinced that you will again give that support to leadership”(第 7 句),并且最后说:“This Nation asks for action, and action now”(第 ${SENT.length} 句)。两者之间的一切,都可以看作是在为这个请求做准备。</p>
      <p>然后问:这个受众相信什么、害怕什么、需要什么。作者做选择时心里都有这样一幅图景。罗斯福的听众失去了积蓄和工作,不信任银行,而且以前听领导人许诺过复苏。他们需要先听到诚实的话,才能接受希望。关于受众的这一句话,几乎能解释文段中的每一个选择。</p>
      <p>图中,缘起以红色从背景环境的地面升起。作者用一条信息作答,当它到达受众时,目的就以蓝色出现在他们上方。</p>`,
    cam: { target: [ST.situation, 1.2, 0.2], az: -10, el: 26, dist: 44 }, lit: 'exigence', look: {}, scene: 'situation',
    fig: "谁、对谁、为什么是此时",
  },
  {
    kicker: "第 2 题 · 选择", title: "看选择,不是看手法", sub: "说出作者做了什么,以及为什么",
    body: `
      <p class="lede"><b>修辞选择</b>(rhetorical choice)是作者为了触达受众而做出的任何决定:包括什么内容、按什么顺序、用什么词、用什么样的句子。你的作文要说出作者做了什么,以及为什么这样做。</p>
      <ul>
        <li><b>论据和例子</b>:事实、轶事、一连串细节的列举、对受众熟悉的某个文本的暗引。</li>
        <li><b>比较</b>:明喻、隐喻、类比和轶事,只有当受众共有并理解它们时才起作用。</li>
        <li><b>措辞和句法</b>:用词和句子结构,它们塑造受众眼中的作者。</li>
        <li><b>展开方法</b>:叙述、因果、比较与对比、定义、描写。</li>
        <li><b>编排</b>:什么放在前面,什么留到后面,文段在哪里转折。</li>
      </ul>
      <p>常见的错误是一味找手法:“Roosevelt uses anaphora, metaphor and pathos.” 单单一个名称什么也解释不了。评分标准对 1 分作文的描述,是只提到 “rhetorical choices with little or no explanation”。如果你知道手法的名称,可以点出来,但要把句子建立在一个说明作者做了什么的动词上。</p>
      ${tbl(['sentence', 'Roosevelt…', "一个名称,如果你想要的话", "为什么有效"], CHOICES.map(c => [c.n, c.name, c.device, c.why]))}
      <p>描述选择的动词:concedes(让步)、catalogs(列举)、contrasts(对比)、redefines(重新界定)、blames(归咎)、alludes(暗引)、delays(推迟)、repeats(重复)、praises(称赞)、mocks(嘲讽)、warns(警告)、invites(邀请)。每一个都会直接引出一个“为什么”。</p>
      <p>图中依次展示这五个选择。每次高亮都会升起一个红色标签,写明罗斯福做了什么,蓝色细线则把它与他的目的和他的听众相连。</p>`,
    cam: { target: [ST.strip + 1.6, 0.4, -0.6], az: -6, el: 52, dist: 50 }, lit: 'choice', look: {}, scene: 'strip',
    fig: "五个选择,一次一个",
  },
  {
    kicker: "第 2 题 · 评分标准 A 行", title: "分析选择的论点", sub: "A 行:一分,以及怎样得到它",
    body: `
      <p class="lede">A 行值一分,给予 “responds to the prompt with a defensible thesis that analyzes the writer’s rhetorical choices” 的答卷。</p>
      <p>评分标准的判定规则说,论点如果有下列情形,就得不到这一分:</p>
      <ul>
        <li>只是重述题目;</li>
        <li>没有涉及作者做出的修辞选择;</li>
        <li>只是描述或重复文段,而不是提出一个需要辩护的主张。</li>
      </ul>
      <p>而对其他方面则相当宽松。论点可以不止一句,只要这几句靠得很近。它可以出现在作文的任何位置。它需要站得住脚:文段中必须至少有一些可以支持它的论据。它不必预告作文的结构或列出各个要点,而且即使作文的其余部分对它支持得不好,它也能得到这一分。</p>
      ${tbl(["论点(为 Atlas 编写)", "Row A"], [...THESES.map(t => [t.text, t.ok ? `1: ${t.why}` : `0: ${t.why}`]), ["Roosevelt uses ethos, pathos, and logos to convey his message.", "0 分:点出了类别,但没有说罗斯福做了什么或为什么"]])}
      <p>得到这一分的论点做三件事:点明作者做了什么(承认损失,然后转移责任),点明这些选择服务的目的(先是信任,然后是支持),并点明受众(一个惊恐的国家)。一个实用的句式:<i>By [doing what], [the writer] [achieves what] with [whom].</i></p>
      <p>图中,一个论点必须架在两根柱子上,一根是选择,一根是目的。重述题目哪根都没架上,掉了下去。概述只够到目的,翻倒了。分析性的论点跨在两者之上,站住了。</p>`,
    cam: { target: [ST.thesis, 2.8, 0], az: -6, el: 14, dist: 40 }, lit: 'thesisplank', look: {}, scene: 'thesis',
    fig: "论点架在一个选择和一个目的上",
  },
  {
    kicker: "第 2 题 · 组织结构", title: "组织这篇作文", sub: "按文段的推进,或按选择",
    body: `
      <p class="lede">有两种方案效果很好。在写第一个正文段落之前选定一种。</p>
      <p><b>按文段的推进。</b>按顺序跟随文段,每个阶段写一个正文段落,并解释每一步如何为下一步做准备。罗斯福的文段分五个阶段推进:</p>
      ${tbl(['sentences', "罗斯福"], MOVES.map(m => [range(m), m.name]))}
      <p>这个方案让推理思路清晰可见,因为作文的顺序与文段自身的顺序相呼应。过渡几乎是水到渠成:“Having admitted the losses, Roosevelt next explains who caused them.”</p>
      <p><b>按选择。</b>每个段落写一个选择,并把它在整篇文段中的各个例子汇集起来:${BODIES.choice.map(b => `${b.name}(第 ${b.s.join(', ')} 句)`).join('; ')}。评分标准允许这样做;答卷可以追踪 “multiple instances of the same rhetorical choice if each instance further contributes to the argument, purpose, or message”。风险在于变成一串手法的清单,彼此之间没有推理思路。每个段落结尾时,都要把它的选择与下一个选择联系起来。</p>
      <p>无论采用哪种方式,每个正文段落都要就一个选择提出主张(claim),用论据支持它,并用评析(commentary)加以解释。用过渡来表明一个主张如何引向下一个,而不只是表明它排在后面:用 “Having shown…”、“Only then…”、“That trust lets him…”,而不要用 “Secondly.”</p>
      <p>图中把三个正文段落与它们引用的句子相连。按推进来组织时,细线依次排列。按选择来组织时,细线向整篇文段扇形展开。</p>`,
    cam: { target: [ST.organize + 0.8, 0.6, 0], az: -4, el: 52, dist: 56 }, lit: 'bodies', look: {}, scene: 'organize',
    fig: "三个段落的两种方案",
  },
  {
    kicker: "第 2 题 · 论据", title: "论据:简短的、嵌入式的引文", sub: "一个主张,以及证明它的词语",
    body: `
      <p class="lede">在第 2 题中,你的论据就是文段自己的词句。引用要简短,并把每处引文融入你自己的句子。</p>
      <ul>
        <li><b>引用承载这个选择的词语</b>:几个词,一个短语,最多一个分句。过长的引文会挤掉评析,而得分点就在评析里。</li>
        <li><b>嵌入</b>引文,使它成为你句子语法的一部分,就像作者把素材融入自己的想法时那样。</li>
        <li><b>准确引用。</b>省略的词用省略号( … )标出,改动的词用方括号 [ ] 标出。</li>
        <li>如果对读者有帮助,就<b>说明位置</b>:“in sentence 10,” “in the second paragraph.”</li>
      </ul>
      ${draft("Roosevelt says this: “We are stricken by no plague of locusts.” This is a metaphor.", "一段直接丢出来的引文(为 Atlas 编写)")}
      ${draft("By insisting that the nation is “stricken by no plague of locusts,” Roosevelt rules out the idea that the Depression is a natural disaster, one his listeners could only wait out.", "一段嵌入式引文(为 Atlas 编写)")}
      <p>第一个句子停在引文处,又加了一个标签。第二个句子选了 ${M.EMBED_WORDS} 个词,保持句子仍是自己的,已经走了一半的评析之路。</p>
      <p>具体的论据,是措辞本身有分量的论据。评分标准中 3 分和 4 分的作文 “focus on the importance of specific words and details from the passage”。引用 “withered leaves” 或 “money changers”,而不是整个段落,然后说明为什么是这些词。</p>
      <p>图中,一段红色的短引文落入你句子里的空缺,词语在它周围合拢。一段长引文落在句子旁边,把句子挡住了。</p>`,
    cam: { target: [ST.evidence, 0.8, -0.6], az: -8, el: 34, dist: 36 }, lit: 'embed', look: {}, scene: 'evidence',
    fig: "句子之中的一段引文",
  },
  {
    kicker: "第 2 题 · 评析", title: "评述（commentary）", sub: "选择、效果、目的、受众",
    body: `
      <p class="lede"><b>评析</b>(commentary)是你的推理:它解释一条论据如何支持你的主张,以及它为什么对你的推理思路重要。在修辞分析中,这种推理沿着四个环节展开。</p>
      ${tbl(['link', 'ask', "罗斯福"], CHAIN.map(c => [c.name, c.ask, c.ex]))}
      <p>合在一起,这些环节构成一个分析句(为 Atlas 编写):</p>
      ${draft("When Roosevelt insists that the nation is “stricken by no plague of locusts,” he rules out a disaster sent by nature, so that the crisis becomes a human failure that human action can repair: a hope his frightened, angry listeners can act on.")}
      <p>薄弱的评析停在第一个环节:</p>
      <ul>
        <li>“This shows that things were bad.” 这只是把引文换个说法重复一遍。</li>
        <li>“This appeals to pathos.” 它给效果贴了个标签,却没有说是什么感受、对谁、为了什么。</li>
        <li>“This makes the reader want to keep reading.” 它适用于有史以来写下的任何文本。</li>
      </ul>
      <p>承载推理的词语:<i>so that, because, which lets him, by …ing, in order to, only after</i>。如果你的某个句子可以挪到另一篇文段的作文中去,那它还不是对这一篇的评析。</p>
      <p>图中,一条蓝色细线从选择画到它的效果,再到目的,再到听众。细线每到一站,那一站就提出它的问题。</p>`,
    cam: { target: [ST.chain, 1.4, 0], az: -4, el: 22, dist: 46 }, lit: 'cpurpose', look: {}, scene: 'chain',
    fig: "评析的四个环节",
  },
  {
    kicker: "第 2 题 · 评分标准 B 行", title: "B 行:论据与评析", sub: "四分,一个段落逐档改进",
    body: `
      <p class="lede">B 行最高 ${ROWS[1].max} 分,是评分标准中分值最高的一行。它给整篇作文打分;这里用一个段落来代表,并逐档改写(全部为 Atlas 编写)。</p>
      ${tbl(['', 'evidence', 'commentary'], [['0', "重述论点、重复已给信息，或与题无关", ''], ['1', "多为泛泛之谈", "概述论据;没有解释论据如何支持论证"], ['2', "有一些具体、相关的证据", "解释了一部分,但没有推理思路,或推理思路有缺陷"], ['3', "为思路中的所有论断提供具体证据", "解释了一部分;解释了至少一个选择如何服务于目的"], ['4', "为思路中的所有论断提供具体证据", "始终如一地加以解释;解释了多个选择如何服务于目的"]])}
      ${draft(B(0).text, `${pts(B(0).pts)}:没有论据,没有选择`)}
      ${draft(B(1).text, `${pts(B(1).pts)}:概述加一个标签;论据很笼统`)}
      ${draft(B(2).text, `${pts(B(2).pts)}:有具体的引文,但 “pathos” 和 “emotional” 解释得很少`)}
      ${draft(B(3).text, `${pts(B(3).pts)}:一个选择与目的相连,处于一条推理思路中`)}
      ${draft(B(4).text, `${pts(B(4).pts)}:通过细节和顺序解释这个选择,并与下一个主张相连`)}
      <p>评分标准的两点说明。语法或文字错误妨碍表达的作文,得不到第四分。而第四分需要多个选择,但它们可以是同一个选择的多个例子,只要每个例子都对目的有所贡献。</p>
      <p>图中一块一块地搭起这个段落:灰色的重述、概述、红色的引文、解释、与目的相连的蓝色连接、向后延伸的蓝色衔接。红色一栏统计得分。</p>`,
    cam: { target: [ST.bands - 0.4, 1.4, 0], az: -8, el: 26, dist: 40 }, lit: 'para', look: {}, scene: 'bands',
    fig: "一个段落,五个档次",
  },
  {
    kicker: "第 2 题 · 评分标准 C 行", title: "C 行:高级表达(sophistication)", sub: "复杂性、背景环境,以及生动的风格",
    body: `
      <p class="lede">C 行值一分,给予 “demonstrates sophistication of thought and/or a complex understanding of the rhetorical situation” 的答卷。</p>
      <p>评分标准列出三种得到它的方式:</p>
      <ol>
        <li>结合修辞情境,解释作者修辞选择的意义或相关性;</li>
        <li>解释文段中的复杂之处或张力的目的或作用;</li>
        <li>采用始终生动而有说服力的风格。</li>
      </ol>
      <p>只是点到为止的作文得不到这一分。夸大其词的开头(“Since the beginning of time…”)不算。对其他观点的暗示(“While some may argue…”)、孤立地逐个考察而不顾相互关系的选择、被简单化的复杂之处,或对分析没有帮助的复杂语言,也都不算。高级表达必须是论证的一部分,而不是一个短语或一处引用。</p>
      <p>罗斯福的文段里有一个真实的<b>张力</b>。他必须承认 “${M.TENSION.candor}”,同时不助长他称为国家真正敌人的恐惧。他用一个主张化解了它,即困境 “comes from ${M.TENSION.hinge}”:坏消息同时也是好消息,因为人造成的失败可以由人来修复。一篇作文如果解释了这些选择如何共同维持这种平衡,就已经做到了清单上的前两件事。</p>
      <p>更广的背景环境在能解释某个选择时才有帮助。这段节选为罗斯福在演说接近结尾时提出的请求做了铺垫,即请求 “${M.LATER.power}”。一个已经接受这场危机是人为造成的紧急状态的听众,就准备好授予这种权力了。</p>
      <p>风格是最难事先规划的一条路。精确的动词和承载分析的清晰句子,比借来的词汇更有价值。</p>
      <p>图中,坦诚与信心悬在同一根横梁上。它摇晃,然后在铰链上落定为水平,被红色点亮:“${M.TENSION.hinge}.”</p>`,
    cam: { target: [ST.tension, 2.4, 0], az: -6, el: 14, dist: 36 }, lit: 'fulcrum', look: {}, scene: 'tension',
    fig: "一个张力,被稳住",
  },
  {
    kicker: "第 2 题 · 引言与结论", title: "引言与结论", sub: "先搭起分析的框架,再向外拓展",
    body: `
      <p class="lede">引言把文段放在它的情境中,并陈述论点。结论说明这些选择为什么重要。</p>
      <p><b>引言</b>(introduction)向受众介绍主题和作者,可以提出论点,也可以用背景环境帮助读者定位。在第 2 题中,这意味着两三句话,而不是一段历史:</p>
      <ol>
        <li>情境,取自背景和文段:谁、何时、对谁、处在什么压力之下;</li>
        <li>是什么让这项任务变得困难(这里是:受众以前听过承诺);</li>
        <li>论点。</li>
      </ol>
      <p>不要用那种可以放在任何作文开头的开场白:词典定义、“Throughout history…”、“In this essay I will…”。</p>
      <p><b>结论</b>(conclusion)把论证带到一个统一的结尾。它可以在更广的背景中解释论证的意义,建立联系,或说明其含义。对正文段落的概述,不会给读者增添他们刚刚读过的内容之外的任何东西。用结论后退一步:这些选择合在一起达成了什么,这种情境为什么需要它们?C 行的想法往往在这里完成。</p>
      ${draft(ESSAY[0].text, "范文的引言(为 Atlas 编写)")}
      <p>范文的引言用两句话给出日期、受众的状态和困难所在,然后给出论点。它的结论在后面几页,解释这些选择所化解的张力。</p>
      <p>图中一次托起一个范文的段落。引言和结论为正文搭起框架,它们的细线同样回指到文段。</p>`,
    cam: { target: [ST.essay + 1.4, 0.4, 0], az: -8, el: 48, dist: 58 }, lit: 'frame', look: {}, scene: 'essay',
    fig: "围绕正文的框架",
  },
  {
    kicker: "第 2 题 · 文段", title: "选文", sub: "罗斯福,1933 年:一道题目,和文本",
    body: `
      <p class="lede">Here is a full Question 2 task for this chapter. The prompt is written for Atlas; the passage is the opening of Roosevelt’s first inaugural address, ${M.WORDS} words in ${M.PARAS} paragraphs, numbered by sentence.</p>
      ${prompt}
      ${passage}
      <p style="font: 12px var(--mono); color: var(--muted)">Franklin D. Roosevelt, First Inaugural Address, March 4, 1933, from Inaugural Addresses of the Presidents of the United States (Senate Document 101-10), via the Avalon Project, Yale Law School.</p>
      <p>Before you read the sample essay, try it yourself: read the passage twice, mark three choices, and write a thesis.</p>`,
    cam: { target: [ST.strip + 1.8, 0.2, 0], az: 0, el: 62, dist: 66 }, lit: 'choice', look: {}, scene: 'strip',
    fig: "逐行读文段",
  },
  {
    kicker: "第 2 题 · 范文", title: "一篇范文", sub: "对罗斯福文段的分析",
    body: `
      <p class="lede">A full response to the prompt on the previous page, written for Atlas: ${M.ESSAY_WORDS} words, an introduction, three body paragraphs that follow the passage’s movement, and a conclusion.</p>
      ${ESSAY.map(p => `<p style="font: 17px/1.5 var(--serif); color: var(--strong)">${p.text}</p>`).join('')}
      <p style="font: 11px var(--mono); color: var(--muted)">sample essay written for Atlas</p>
      <p>Notice what each body paragraph does first: it states a claim about what Roosevelt does (“begins by promising candor,” “turns to its cause,” “widens the blame into a moral lesson”). The quotations are short and inside the essay’s own sentences. Every paragraph ends by saying what the choice does for his purpose with his audience.</p>
      <p>In the figure each paragraph in turn lifts off the stack, and its threads run back to the sentences it quotes.</p>`,
    cam: { target: [ST.essay + 0.2, 0.4, 0], az: -4, el: 52, dist: 60 }, lit: 'body', look: {}, scene: 'essay',
    fig: "每处引文都有一条细线",
  },
  {
    kicker: "第 2 题 · 给范文打分", title: "给范文打分", sub: `逐行:${SCORE.map(r => r.pts).join(' + ')} = ${M.TOTAL}`,
    body: `
      <p class="lede">这篇范文得 ${M.TOTAL} 分(满分 ${EXAM.points} 分)。下面按评分标准的术语,逐行说明原因。</p>
      ${tbl(['row', 'points', 'why'], SCORE.map(r => [r.row, `${r.pts} of ${ROWS.find(x => x.key === r.row).max}`, r.why]))}
      <p><b>A 行。</b>引言的最后一句点出了两个选择(承认损失,把原因从自然转移到银行家)、它们的目的(一场受众 “can correct” 的危机)以及它寻求的回应(对 “action, and action now” 的支持)。它能从文段中站住脚,也没有重述题目。</p>
      <p><b>B 行。</b>每个主张都有具体的论据:由 ${M.LOSSES} 个分句构成的损失清单、“plague of locusts”、“money changers”。评析始终如一:每处引文之后都说明它做了什么(“rules out” 自然灾害,“separates himself from the optimists”),以及这对这个受众为什么重要。正文段落构成一条推理思路,因为每一段都从上一段引出(“Having admitted the damage…”,“Roosevelt then widens the blame…”)。多个选择都得到了解释,所以第四分成立。</p>
      <p><b>C 行。</b>结论解释了文段中的一个张力,即诚实与安抚之间的张力,以及这些选择如何化解它。这个想法不是收尾时的点缀:正文段落从坦诚到责任再到重建,一步步构建了它。</p>
      <p>什么会拉低分数?把评析换成标签(“This is a metaphor”),B 行就降到 1 分或 2 分。去掉结论里的张力,C 行很可能失分,不过 A 行和 B 行仍然得分。</p>
      <p>图中把六个点投入各自的行里。</p>`,
    cam: { target: [ST.score + 0.4, 0.4, 0], az: -6, el: 46, dist: 42 }, lit: 'rowB', look: {}, scene: 'score',
    fig: "六分,逐行",
  },
  {
    kicker: "第 2 题 · 陷阱", title: "常见的陷阱", sub: "以及每个陷阱的补救办法",
    body: `
      <p class="lede">第 2 题的多数低分都源于少数几种习惯。每一种看上去像分析,其实不是。</p>
      ${tbl(['trap', 'fix'], TRAPS.map(t => [t.name, t.fix]))}
      <ul>
        <li><b>滑向概述</b>:一个段落按顺序复述文段(“Then he says…”),却没有说被复述的那一部分起什么作用。每个正文段落都用一个表示作者选择的动词开头。</li>
        <li><b>一味找手法</b>:三个段落讲三个术语。阅卷人奖励的是选择的作用,而不是它的名称。</li>
        <li><b>泛泛的效果</b>:“makes the reader think,” “grabs attention,” “creates an emotional appeal.” 要点明受众,以及这个选择使他们相信或去做什么。</li>
        <li><b>直接丢出来的引文</b>:文段里的一个句子摆在那里,周围没有你自己的任何话。要嵌入几个词。</li>
        <li><b>诉诸手段的作文</b>:ethos、pathos、logos 各写一段。诉诸手段是选择产生的效果,不是作文的写作计划。</li>
        <li>另外:争论作者是否正确(第 2 题问的是文段如何起作用,而不是你是否同意);忽略背景那一行;以及在最后一个段落前就用完了时间。一篇完成的、有三个简短正文段落的作文,胜过一篇第一段很长却没写完的作文。</li>
      </ul>
      <p>图中把推理思路铺成从文段通向论点的踏脚石。陷阱石一次一块地变红并沉下去。</p>`,
    cam: { target: [ST.traps, 0.6, 0], az: -6, el: 26, dist: 42 }, lit: 'trap', look: {}, scene: 'traps',
    fig: "看似台阶的石头",
  },
];

// live state for plates: the beat each scene is on
const ch = s => CHOICES[M.beat(s, 'strip', CHOICES.length).k];
const band = s => BANDS[M.beat(s, 'bands', BANDS.length).k];
const th = s => THESES[M.beat(s, 'thesis', 3).k];
const ep = s => ESSAY[M.beat(s, 'essay', ESSAY.length).k];
const tr = s => TRAPS[M.beat(s, 'traps', TRAPS.length).k];

export const PLATES = {
  passage: { text: `罗斯福第一次就职演说的开头:${SENT.length} 个句子、${M.PARAS} 个段落,共 ${M.WORDS} 个词,逐行排开。每根灰色的条对应一行文字中的一段。`, facts: () => [['delivered', "1933 年 3 月 4 日"], ['length', `${M.WORDS} words`], ["第 2 题的文段", `${EXAM.words[0]}–${EXAM.words[1]} 个词`]] },
  choice: { text: "当前高亮的选择:罗斯福做了什么,以及实现它的词语。", facts: s => { const c = ch(s); return [['sentence', `${c.n}`], ["罗斯福", c.name], ["这些词", `“${c.quote}”`], ['why', c.why]]; } },
  purpose: { text: "目的:作者希望达成的事。你作文中的每个选择都与它相联系。", facts: () => [['Roosevelt’s', M.SITUATION.purpose]] },
  audience: { text: "受众:作者心中所想的那些听众,他们的信念、恐惧和需要。", facts: () => [['Roosevelt’s', M.SITUATION.audience]] },
  promptcard: { text: "题目卡片。任务句和五个要点每年都相同;方括号里的空位,即作者和信息,会变化。", facts: () => [['task', "分析修辞选择"], ['changes', "背景、作者、信息"]] },
  background: { text: "背景那一行:谁、何时、对谁、在什么场合。它就是修辞情境,在文段之前交到你手里。", facts: s => { const k = Math.min(M.FACTS.length - 1, Math.floor((M.U(s, 'prompt') - 0.06) / 0.16)); return M.FACTS.map((f, i) => [f.name, i <= k ? f.val : '…']); } },
  situationboard: { text: "修辞情境,在你读文段之前,根据背景填写。", facts: () => M.FACTS.map(f => [f.name, f.val]) },
  context: { text: "背景环境:文本写作或发表时的时间、地点和场合。", facts: () => [["罗斯福", M.SITUATION.context]] },
  writer: { text: "作者:谁在说话,处在什么位置。罗斯福以新总统的身份发言,就在他就职的当天。", facts: () => [["罗斯福", M.SITUATION.writer]] },
  exigence: { text: "缘起:促使作者写作、并且在此时写作的原因。", facts: () => [["罗斯福", M.SITUATION.exigence]] },
  crowd: { text: "受众:共同的和各自的信念、价值观、需要和背景,作者的选择正是对它们的回应。", facts: () => [["罗斯福", M.SITUATION.audience]] },
  message: { text: "信息:文本对其受众所说的话。", facts: () => [["罗斯福", "危机是真实的,是人为造成的,并且可以靠行动化解"]] },
  aim: { text: "目的:作者希望文本达成的事。一篇文本可以有不止一个目的。", facts: () => [["罗斯福", M.SITUATION.purpose]] },
  posts: { text: "A 行论点所依托的东西:作者做出的至少一个修辞选择,以及它所服务的目的或效果。", facts: () => [["得分", "一个站得住脚的论点,分析作者的修辞选择"]] },
  thesisplank: { text: "正在对照评分标准检验的论点。", facts: s => { const t = th(s); return [['thesis', t.text], ["Row A", t.ok ? "1 分" : "0 分"], ["因为它", t.why]]; } },
  movements: { text: "文段的推进:五个阶段,依次排列。作文可以跟着它们走,每个阶段一个段落。", facts: () => MOVES.map(m => [`sentences ${range(m)}`, m.name]) },
  bodies: { text: "三个正文段落,以及每段所引用的句子。", facts: s => { const w = M.orgW(M.U(s, 'organize')), o = w < 0.5 ? BODIES.movement : BODIES.choice; return [['organized', w < 0.5 ? "按推进" : "按选择"], ...o.map((b, i) => [`paragraph ${i + 1}`, `${b.name}:第 ${b.s.join(', ')} 句`])]; } },
  sentence: { text: "你的句子。你的话提出主张并作评析;引文位于其中。", facts: () => [["你的话", "主张和评析"], ["作者的", "几个词,准确引用"]] },
  embed: { text: "嵌入你句子的一段简短引文:只引用你要解释其选择的那几个词。", facts: () => [['quoted', `“${M.EMBED.quote}”`], ['from', `sentence ${M.EMBED.n}`], ['length', `${M.EMBED_WORDS} words`]] },
  blockquote: { text: "一段直接丢出来的引文:文段中的一长段,周围没有你自己的任何话。它占去了评析所需要的空间。", facts: () => [['instead', "引几个词,并加以解释"]] },
  cchoice: { text: `${CHAIN[0].name}: ${CHAIN[0].ask}`, facts: () => [["罗斯福", CHAIN[0].ex]] },
  ceffect: { text: `${CHAIN[1].name}: ${CHAIN[1].ask}`, facts: () => [["罗斯福", CHAIN[1].ex]] },
  cpurpose: { text: `${CHAIN[2].name}: ${CHAIN[2].ask}`, facts: () => [["罗斯福", CHAIN[2].ex]] },
  caudience: { text: `${CHAIN[3].name}: ${CHAIN[3].ask}`, facts: () => [["罗斯福", CHAIN[3].ex]] },
  gauge: { text: "B 行:论据与评析,对整篇作文评 0 到 4 分。", facts: s => [["这一段", pts(band(s).pts)]] },
  para: { text: "当前所示档次的段落,由它所包含的内容搭成。", facts: s => { const b = band(s); return [['band', pts(b.pts)], ['text', b.text]]; } },
  fulcrum: { text: `文段的枢纽:困境 “${M.TENSION.hinge}.” 人造成的危机可以由人来化解。`, facts: () => [['sentence', '13'], ['resolves', "坦诚对信心"]] },
  beam: { text: "罗斯福必须维持的张力:对危机诚实,又不助长恐惧。", facts: () => [["Row C", "解释文段中的复杂之处或张力的目的或作用"]] },
  candor: { text: `坦诚:“Only a foolish optimist can deny ${M.TENSION.candor}.”`, facts: () => [['sentence', '12'], ['also', "损失清单,第 10 句"]] },
  confidence: { text: `信心:“${M.TENSION.hope}.”`, facts: () => [['sentence', '5'], ['also', "“This great Nation will endure,” 第 4 句"]] },
  essaystrip: { text: "缩小的文段:作文中的每条细线都终止于它所引用的一个句子。", facts: s => [["当前被引用", `sentences ${ep(s).s.join(', ')}`]] },
  frame: { text: "引言和结论:一端是情境和论点,另一端是意义。", facts: () => [['introduction', "情境、困难、论点"], ['conclusion', "这些选择所化解的张力"]] },
  body: { text: "正文段落:每段就文段的一个阶段提出一个主张,并配以论据和评析。", facts: s => { const p = ep(s); return [['paragraph', p.key], ["引用的句子", p.s.join(', ')]]; } },
  rowA: { text: "A 行,论点:0 或 1 分。", facts: () => [["范文", `${SCORE[0].pts}: ${SCORE[0].why}`]] },
  rowB: { text: "B 行,论据与评析:0 到 4 分。", facts: () => [["范文", `${SCORE[1].pts}: ${SCORE[1].why}`]] },
  rowC: { text: "C 行,高级表达:0 或 1 分。", facts: () => [["范文", `${SCORE[2].pts}: ${SCORE[2].why}`]] },
  path: { text: "推理思路:一个接一个的主张,从文段引向论点。", facts: () => [["每一步", "一个主张、它的论据、它的评析"]] },
  trap: { text: "陷阱:看似分析、其实不是的一步。", facts: s => { const t = tr(s); return [['trap', t.name], ['fix', t.fix]]; } },
};
