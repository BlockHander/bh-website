// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the story, the guide, the audio scripts) is written for
// Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "听") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;
const red = t => `<b style="color:var(--red)">${t}</b>`;

export const PAGES = [
  {
    kicker: "第 5 章", title: "当代生活", sub: "日常生活，以及在不同社区之间比较它",
    body: `
      <p class="lede">第 5 单元讲的是人们现在怎么生活：学校和工作、食品与健康、体育、媒体、旅行。它也是这门课要求你做比较的地方。</p>
      <p>CED 为本单元提出的核心问题：</p>
      <ul>${M.ESSENTIAL.map(([g, e]) => `<li>${de(g)} (${e})</li>`).join('')}</ul>
      <p>图中把巴伐利亚小镇的两天并排放在一起。在 ${de("ein Werktag")}（蓝色），商店可以从 ${M.clock(M.DAYS.work.shops[0])} 营业到 ${M.clock(M.DAYS.work.shops[1])}；人们下班后迎来 ${de("Feierabend")}，即属于你自己的傍晚，许多家庭吃 ${de("Abendbrot")}，一顿由面包、奶酪和冷切肉组成的冷晚餐。在 ${de("ein Sonntag")}（红色），商店整天关门：面包店也许上午开几个小时，下午则用于 ${de("Kaffee und Kuchen")} 和散步。</p>
      <p>自 2006 年起，德国每个州（${de("陆地")}）自行规定商店营业时间：柏林允许商店在工作日全天候营业，而巴伐利亚的法律（自 2025 年 8 月起）仍规定 20:00 到 6:00 关门。星期日则不同：《基本法》把它保留为“休息、不工作、精神提升的日子”（${de("der Arbeitsruhe und der seelischen Erhebung")}），全国几乎所有商店都关门。</p>
      <p>推荐的情境包括 ${M.CONTEXTS.join(', ')}。本章需要的语法：动词在句尾的从句、情态动词、两可介词和将来时。</p>
    `,
    cam: { target: [ST.day, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'sonntag', look: {}, scene: 'day',
    fig: "一个工作日和一个星期日",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "读出字里行间的意思", sub: "故事所展示却从未说出的",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely name feelings; they show them.</p>
      <p>A story written for Atlas:</p>
      ${passage(M.STORY.lines)}
      <p>Nowhere does it say that Mia and her father have made peace. But sentence 1 (lit red) shows Mia choosing, on her own, to put the phone away, and sentence 3 tells you why that matters: months of arguments at supper. Then the clues (blue) confirm it: the last piece of cheese pushed across without a word, and a song he hasn’t hummed in years.</p>
      <p>How to answer an inference question (${de("Was kann man aus dem Text schließen?")}, ${de("Was deutet … an?")}):</p>
      <ul>
        <li>Find the line the question points to, then read the lines around it.</li>
        <li>The right choice is never stated word for word, but every part of it is supported.</li>
        <li>Reject choices that go further than the text (${de("Mia gibt ihr Handy für immer ab")}) or that contradict it.</li>
      </ul>`,
    cam: { target: [ST.infer + 0.6, 2.8, 0], az: -6, el: 8, dist: 28 }, lit: 'story', look: {}, scene: 'infer',
    fig: "暗示的那一行，以及证实的几行",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "从两份资料得出结论", sub: "图表说明是什么；音频说明为什么",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the best conclusions need both sources.</p>
      <p>The chart (${M.BIKE.place}): ${de(M.BIKE.title)}.</p>
      ${rows(M.BIKE.rows, ([y, v]) => `<tr><td>${y}</td><td>${v}%</td></tr>`)}
      <p>The report, with a reporter and a student from Graz (written for Atlas; Austrian voices):</p>
      ${say(M.REPORT, "听报道", 'report', M.REPORT_LANG)}
      <p>The chart alone supports one conclusion: the share has risen every time, from ${M.BIKE.rows[0][1]}% to ${M.BIKE.rows.at(-1)[1]}% (the red line). The audio adds the cause the chart cannot give, ${de("der neue Radweg am Fluss")}, and the next step, more bike lanes to schools. Together they support a stronger conclusion: safe routes bring more students onto bikes.</p>
      <p>Listen for how numbers are spoken: ${de("nicht einmal jeder Fünfte")} (not even one in five: under 20%), ${de("fast jeder Dritte")} (almost one in three). And notice the student’s speech: ${de("fahr ich")} for ${de("fahre ich")}, the final <i>-e</i> dropped, as it often is in spoken German.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 40 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "穿过柱子的趋势",
  },
  {
    kicker: '5.3 · instructional guidance', title: "指示说明", sub: "步骤，以及某一步所省略的原因",
    body: `
      <p class="lede">指导说明是一种听力任务类型：有人解释如何做某件事。题目问做什么、按什么顺序，以及为什么。</p>
      <p>任何搬进德国公寓的人都必须登记新地址。这是一份为 Atlas 撰写的指南，依据的是真实的规定（《联邦户籍法》（Bundesmeldegesetz）：两周内登记，并附房东的确认）：</p>
      ${rows(M.STEPS, (st, i) => `<tr><td>${i + 1}</td><td lang="de">${st.de}</td><td>${st.en}</td></tr>`)}
      ${say(M.STEPS.map(st => ['A', st.de]), "听指南", 'announcement')}
      <p>这些说明是带 ${de("Sie")} 的正式命令式：动词在前，然后是 ${de("Sie")}（${de("Buchen Sie …")}、${de("Bringen Sie … mit")}）。注意可分动词：${de('mitbringen')} 和 ${de('mitnehmen')} 被拆开，它们的前缀 ${de('mit')} 落到句尾。</p>
      <p>第 ${M.STEP_INFER + 1} 步（红色）没有给出理由。你需要自己推断：${de("Meldebescheinigung")} 是地址证明，银行、雇主或学校都会要求出示。像 ${de("Warum soll man die Meldebescheinigung aufbewahren?")} 这样的题目考的正是这一点。</p>
    `,
    cam: { target: [ST.guide + 3.2, 0.6, 0], az: -6, el: 50, dist: 60 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "五个步骤，其中一个需要推断",
  },
  {
    kicker: '5.4 · word order with weil and denn', title: "动词放在句尾", sub: "weil、dass、ob 把动词送到那里；denn 不会",
    body: `
      <p class="lede">德语按规则安放动词。主句中变位动词在第二位；从句中它放到最末尾。</p>
      <p>看图。两个分句共用同样的词；只有连接词（蓝色）变了，动词（红色）的位置也随之变化：</p>
      ${rows(M.JOIN, j => `<tr><td lang="de">${M.MAIN} ${j.w} ${j.end ? `${M.CLAUSE[0]} ${M.CLAUSE[2]} ${red(M.CLAUSE[1])}` : `${M.CLAUSE[0]} ${red(M.CLAUSE[1])} ${M.CLAUSE[2]}`}.</td><td>${j.kind}</td></tr>`)}
      <p>从属连词把动词送到句尾：${M.SUBORD.map(([a, b]) => `${de(a)} (${b})`).join(', ')}。并列连词不改变语序：${M.COORD.map(([a, b]) => `${de(a)} (${b})`).join(', ')}。</p>
      <ul>
        <li>${de("Ich glaube, dass sie morgen kommt.")}（我想她明天会来。）</li>
        <li>${de("Weißt du, ob der Laden heute offen ist?")}（你知道这家店今天是否开门吗？）</li>
        <li>有两个动词时，变位动词排在最后：${de("…, weil ich heute arbeiten muss.")}</li>
        <li>从句放在前面算作一个位置，所以主句动词紧随其后：${de("Weil ich müde bin, bleibe ich zu Hause.")}</li>
      </ul>
      <p>在日常口语中，你会听到 ${de('weil')} 后面动词放第二位（${de("weil ich bin müde")}）；在考试中，要把动词写在句尾。</p>
    `,
    cam: { target: [ST.clause, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'clause', look: {}, scene: 'clause',
    fig: "在 weil 之后，动词滑到句尾",
  },
  {
    kicker: '5.5 · modal verbs', title: "能、必须、可以", sub: "情态动词第二，不定式最后",
    body: `
      <p class="lede">情态动词表达许可、义务和能力，是规则和计划的语言。它们自带一个框架：情态动词在第二位，不定式在句尾。</p>
      <p>图中的板一次一个人称，变位其中三个。单数形式变换元音，在 ${de('ich')} 和 ${de("er, sie, es")} 时没有词尾：</p>
      <table class="data"><tr><th></th>${M.MODALS.map(m => `<th lang="de">${m.v}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="de">${p}</td>${M.MODALS.map(m => `<td lang="de">${m.f[r]}</td>`).join('')}</tr>`).join('')}</table>
      <p>其他的：${[...M.MODALS, ...M.MORE_MODALS].map(m => `${de(m.v)} (${m.en})`).join(', ')}。</p>
      <p>图下面是一条德国星期日的规矩：${de(M.RULE.words.join(' ') + '.')}（${M.RULE.en}）联邦噪音条例规定，在星期日和节假日全天，以及工作日 20:00 到 7:00，居民区禁止使用割草机。情态动词（红色）在第二位；不定式（蓝色）在句尾等着。</p>
      <p>两个陷阱：${de("müssen nicht")} 的意思是<i>不必</i>（${de("Am Sonntag muss man nicht arbeiten")}），而<i>不许</i>是 ${de("nicht dürfen")}。还有 ${de('möchten')}（想要，较委婉）是礼貌的表达愿望的方式：${de("Ich möchte einen Termin machen.")}</p>
    `,
    cam: { target: [ST.modal, 0, 1.2], az: 0, el: 56, dist: 34 }, lit: 'rule', look: {}, scene: 'modal',
    fig: "情态动词，逐个人称",
  },
  {
    kicker: '5.6 · two-way prepositions', title: "去哪里，还是在哪里", sub: "同一个介词，两个格",
    body: `
      <p class="lede">有九个介词既可接第四格（宾格）也可接第三格（与格）：${M.WECHSEL.map(de).join(', ')}。由问句决定。${de('Wohin?')}（去哪里：朝一个地方的运动）接第四格（宾格）；${de('Wo?')}（在哪里：所处的位置）接第三格（与格）。</p>
      <p>图中书飞进包里，冠词瓷砖（红色）写着 ${de('die')}：第四格（宾格）。书躺在那里之后，瓷砖变成蓝色，写着 ${de('der')}：第三格（与格）。</p>
      ${rows(M.PUT, p => `<tr><td lang="de">${p.q}</td><td lang="de">${p.words.map((w, i) => i === M.ART ? red(w) : w).join(' ')}</td><td>${p.kase}</td><td>${p.en}</td></tr>`)}
      <p>这些动词成对出现，一个表示放置（第四格，宾格），一个表示在那里（第三格，与格）：</p>
      ${rows(M.PAIRS, ([a, b, e]) => `<tr><td lang="de">${a}</td><td lang="de">${b}</td><td>${e}</td></tr>`)}
      <p>缩合形式隐藏了格：${de("in dem")} → ${de('im')}（第三格，与格），${de("in das")} → ${de('ins')}（第四格，宾格），${de("an dem")} → ${de('am')}。所以是 ${de("Ich gehe ins Kino")}，但 ${de("Ich bin im Kino")}。</p>
    `,
    cam: { target: [ST.wechsel, 1.2, 1.8], az: -6, el: 34, dist: 44 }, lit: 'book', look: {}, scene: 'wechsel',
    fig: "先放进包里，再在包里",
  },
  {
    kicker: '5.7 · the future', title: "计划", sub: "现在时加时间词，或者 werden",
    body: `
      <p class="lede">德语谈将来大多用现在时：由时间词来承担。${de("Werden")} + 不定式用于预测、意图和更遥远的将来。</p>
      <p>图中把三个计划放在时间条上；前两个（蓝色）用现在时，第三个（红色）用 ${de('werden')}：</p>
      ${rows(M.PLANS, q => `<tr><td lang="de">${q.de}</td><td>${q.en}</td></tr>`)}
      <p>${de("Werden")} 是不规则的：${M.PERSONS.map((p, i) => de(`${p.split(',')[0]} ${M.WERDEN[i]}`)).join(', ')}。它占第二位，并把不定式送到句尾，像情态动词一样：${de("Ich werde nächstes Jahr in Wien studieren.")}</p>
      <p>要备好的时间词：${['morgen', 'übermorgen', "nächste Woche", "nächstes Jahr", "nach dem Abitur", "in zehn Jahren", 'bald'].map(de).join(', ')}。其中一个放在句首时，动词紧随其后：${de("Nächstes Jahr mache ich …")}</p>
      <p>在项目问答中，关于将来的问题（${de("Glaubst du, dass … in zwanzig Jahren …?")}）就是邀请你展示这一点：${de("Ich glaube, dass Vereine wichtig bleiben werden, weil …")}</p>
    `,
    cam: { target: [ST.future + 2.5, 1.8, 0], az: -6, el: 24, dist: 50 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "时间线上的计划",
  },
  {
    kicker: '5.8 · register in writing', title: "亲爱的 Anna，尊敬的先生或女士", sub: "开头和结尾决定距离",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience. In writing, the first and last lines show it.</p>
      <p>The figure stands writer and reader nearer or farther apart for each letter:</p>
      <table class="data"><tr><th>to</th><th>opening</th><th>closing</th><th>you</th></tr>${M.SITUATIONS.map(t => `<tr><td>${t.who}</td><td lang="de">${t.open}</td><td lang="de">${t.close}</td><td lang="de">${t.you}</td></tr>`).join('')}</table>
      <ul>
        <li>${de("Sehr geehrte Frau Krüger")}, ${de("Sehr geehrter Herr Krüger")}: the adjective agrees with the person.</li>
        <li>After the comma, the letter goes on with a small letter: ${de("Sehr geehrte Damen und Herren, ich interessiere mich für …")}</li>
        <li>${de("Sie")}, ${de("Ihnen")} and ${de("Ihr")} are capitalized; ${de('du')} and ${de('dich')} may be, in a letter, but need not be.</li>
        <li>No comma after the closing: ${de("Mit freundlichen Grüßen")}, then your name on the next line.</li>
      </ul>
      <p>Keep the register you started with. A formal email that slips into ${de('du')} halfway through, or signs off ${de("Tschüss")}, loses the point the register earned.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "先近后远",
  },
  {
    kicker: '5.9 · self-correction', title: "大声纠正口误", sub: "察觉，说出来，说对，继续",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction. In a recorded answer, a repaired slip shows control.</p>
      <p>In the figure the slip (red) stays, because it was said, and the repair (blue) follows: ${de(M.FIX.words.join(' '))}. The speaker began with ${de('habe')}, heard it, and switched to ${de('bin')}, because ${de('fahren')}, a verb of motion, forms its perfect with ${de('sein')}.</p>
      <p>Phrases for the repair: ${["Entschuldigung, …", "ich meine …", "besser gesagt …", "nein, …"].map(de).join(', ')}. And to hold the floor while you think, German fillers rather than English ones: ${M.FILLERS.map(de).join(', ')}.</p>
      <ul>
        <li>Repair only what changes the meaning or what you are sure of. Stopping to fix every ending kills fluency, which is its own rubric row.</li>
        <li>Never go back to the start of the sentence: repair the word and carry on.</li>
        <li>Silence and ${de('ähm')} cost more than a slip does.</li>
      </ul>
      ${one("Letztes Jahr habe ich, äh, bin ich mit meiner Familie nach Wien gefahren, und wir haben dort Freunde besucht.", "听：一个口误和它的修正")}`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "一次口误及其改正",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "说话时引用资料", sub: "说出材料来源，然后使用它",
    body: `
      <p class="lede">在项目演示和问答中，你说出名称的研究，评分者才能给你记功。口头引用只需要一个短语。</p>
      <p>图中每份材料依次抬起，一根线从它连到你：</p>
      ${rows(M.CITES, ([g, e]) => `<tr><td lang="de">${g}</td><td>${e}</td></tr>`)}
      <p>留意这些短语引出的语序。${de("Laut")} 接第三格（与格）并位于句首，所以动词紧随其后：${de("Laut Quelle 1 sind fast 30 Prozent …")}。在 ${de('dass')} 之后，动词放到句尾：${de("Die Grafik zeigt, dass immer mehr Jugendliche mit dem Rad fahren.")}</p>
      <p>要具体：${de("ein Artikel aus der „Kleinen Zeitung“")} 或 ${de("ein Interview mit einer Lehrerin aus Graz")} 比 ${de("eine Quelle")} 更能告诉听者信息。然后说明它显示了什么，以及为什么对你的观点重要。</p>
    `,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: "点明所用材料的名称",
  },
  {
    kicker: '5.11 · cultural comparison', title: "做文化比较", sub: "产品对产品，实践对实践，然后是为什么",
    body: `
      <p class="lede">项目问答奖励至少一个回答中的文化比较。好的比较拿同类事物比较，然后触及底层的观念。</p>
      <p>图中把 ${M.COMPARE.left} 与 ${M.COMPARE.right} 逐行连起来：</p>
      <table class="data"><tr><th></th><th>${M.COMPARE.left}</th><th>${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.kind}</td><td>${r.a}</td><td>${r.b}</td></tr>`).join('')}</table>
      <p>用德语比较需要连接词：${["im Gegensatz zu", 'während', 'dagegen', "genauso wie", "ähnlich wie"].map(de).join(', ')}。${de("Während")} 是从属连词，所以它的动词放最后：${de("In Deutschland sind die Läden am Sonntag zu, während bei uns fast alles offen ist.")}</p>
      <p>在这一点上，瑞士和德国很接近。一位苏黎世的学生（瑞士人的声音）：</p>
      ${say(M.ZURICH, "听：苏黎世的一个星期日", 'interview', M.ZURICH_LANG)}
      <p>保持公平：用 ${de("in meiner Gemeinde")} 或 ${de("in meiner Familie")}，而不是“在美国”。以观念（${de("Das zeigt, dass …")}）收尾的比较，能得到文化理解分。</p>
    `,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "两个星期日，逐行对应",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "深入看项目问答", sub: "四个问题，每个 40 秒",
    body: `
      <p class="lede">在你的项目演示之后，一位录音中的对话者会问你四个你没有见过的问题。每个播放两遍；你回答 ${M.QA.seconds} 秒。它占 ${M.QA.points} 分，占考试的 15%。</p>
      ${say(M.QA.intro, "听：开场介绍", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `问题 ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>填满 40 秒的结构：${M.QA.shape.join(' → ')}。第一句话回答，给出一个理由（${de("weil …")}，动词在最后），一个来自你研究的例子（${de("Laut …")}），并把它联系到一种观念或你自己的社区。</p>
      <table class="data"><tr><th>评分项</th><th>分数</th><th>怎样得分</th></tr>${M.QA.rubric.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}</table>
      <p>第 3 个问题直接要求比较；第 4 个问题问将来，需要 ${de('werden')} 或 ${de('dass')} 从句。配合对话者的语体：这些问题说的是 ${de('du')}，所以要像回答你认识的老师那样回答，有礼貌但不用 ${de("Sie")}。</p>
    `,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "一个问题，然后 40 秒",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  werktag: { text: "巴伐利亚小镇的一个工作日：商店可以从 6:00 营业到 20:00；下班（Feierabend），然后吃晚餐（Abendbrot）。具体时间因家庭而异。", facts: () => M.DAYS.work.events.map(([n, h]) => [n, M.clock(h)]) },
  sonntag: { text: `一个星期日：依法商店关门。按照旧的联邦规定（许多州仍以它为范本），面包店最多可以开 ${M.BAKERY_SUNDAY} 小时。`, facts: () => M.DAYS.sun.events.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "一个为 Atlas 撰写的故事。它从未说 Mia 和她父亲已经和好了：而是把这一点展示出来。", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "推断及其线索" : p.clue > 0.5 && p.back < 0.5 ? "暗示它的那一行" : "还没有"]]; } },
  chart: { text: `${M.BIKE.title}: ${M.BIKE.place}.`, facts: () => M.BIKE.rows.map(([a, b]) => [a, `${b}%`]) },
  trend: { text: "图表所支持的结论：占比每次都在上升。报道补充了一个原因。", facts: () => [['from', `${M.BIKE.rows[0][1]}%`], ['to', `${M.BIKE.rows.at(-1)[1]}%`]] },
  radio: { text: "音频报道：一位记者和一位来自奥地利格拉茨的学生（为 Atlas 撰写）。", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "登记新地址，五条正式命令。红色的那条把理由留给你自己推断。", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["出发", `${n} of ${M.STEPS.length}`], ['inferred', "银行和雇主都会要求出示"]]; } },
  clause: { text: "两个分句。在 denn 之后动词仍在第二位；在 weil 之后它移到分句的末尾。", facts: s => { const j = M.JOIN[M.turn(s, 'clause', M.JOIN.length).k]; return [[j.w, j.kind]]; } },
  modals: { text: "Können、müssen、dürfen 的现在时。ich 和 er、sie、es 没有词尾；单数换一个元音。", facts: s => { const k = M.turn(s, 'modal', 6).k; return [[M.PERSONS[k], M.MODALS.map(m => m.f[k]).join(' · ')]]; } },
  rule: { text: "星期日的规矩：情态动词第二，不定式最后。", facts: () => [['modal', M.RULE.words[M.RULE.modal]], ['infinitive', M.RULE.words[M.RULE.inf]]] },
  bag: { text: "地点。Wohin?（去哪里）in die Tasche（第四格，宾格）。Wo?（在哪里）in der Tasche（第三格，与格）。", facts: () => [['prepositions', M.WECHSEL.join(', ')]] },
  book: { text: "书：移动到包里时用第四格（宾格）；躺在里面时用第三格（与格）。", facts: s => { const p = M.wechselU(M.U(s, 'wechsel')), q = M.PUT[p.rest > 0.5 ? 1 : 0]; return [[q.q, q.kase]]; } },
  psentence: { text: "句子：只有冠词的格在变。", facts: s => { const p = M.wechselU(M.U(s, 'wechsel')); return [['now', M.PUT[p.rest > 0.5 ? 1 : 0].words.join(' ')]]; } },
  strip: { text: "时间，从现在稍早到之后。", facts: () => [['present', "带时间词的计划"], ['werden', "预测、意图、遥远的将来"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: q.kind === 'werden' ? "用 werden + 不定式表示的计划。" : "用现在时表示的计划：由时间词使它成为将来。", facts: () => [[q.de, q.en]] }])),
  pair: { text: "你和你的读者。距离就是语体：用 du 时近，用 Sie 时远。", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, `${t.open} … ${t.close}`]]; } },
  utterance: { text: "一个口头句子：口误留在那里（因为已经说出口），修正跟在它后面。", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "你的资料：一篇文章、一次访谈、一幅图表。", facts: () => [['sources', '3']] },
  speaker: { text: "你在演示：每个想法都带着它的资料名称出现。", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "大声说出的一次引用。", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `一个文化比较：${M.COMPARE.left}与${M.COMPARE.right}，逐行相连。`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "对话者（录音）和你。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "四个问题，每个听两遍，事先从没见过。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "每个回答四十秒：大约四句话。", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
