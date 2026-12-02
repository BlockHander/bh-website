// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the story, the email, the scripts) is written for
// Atlas, set inside lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves
// it alone, and voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's
// wording (effective Fall 2026) is quoted where it is quoted.
// Facts: the gaokao starts on June 7 each year and has had more than ten million registered candidates a year recently
// (13.42 million in 2024, Ministry of Education figures as reported by Xinhua); the opener's dates are public record.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage, both } from '../hant.js';
import { listen } from '/zh-tw/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "聽") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const pct = M.SURVEY.rows.map(([z, en, v]) => row(zh(z), en, `${v}%`)).join('');
const A = Object.fromEntries(M.ASPECT.map(a => [a.key, a]));
const aspectRows = a => `<table class="data">${a.eg.map((e, i) => row(zh(e), a.en[i], one(e))).join('')}</table>`;
const strip = z => ({ target: [ST.aspect, 0.6, z], az: 0, el: 48, dist: 22 });

export const PAGES = [
  {
    kicker: "第 5 章", title: "當代生活", sub: "日常生活有什麼改變，又有什麼沒變",
    body: `
      <p class="lede">Unit 5 is about life now: school and work, food and health, sport, media, travel. Its interpretive skills are the hardest on the exam: drawing conclusions and inferring what a source only implies.</p>
      <p>The CED asks three questions of the unit:</p>
      <ul>${M.EQ.map(q => `<li>${zh(q)}</li>`).join('')}</ul>
      <p>(How has contemporary life changed in the last twenty years? What impact do cultural values and traditions have on it? What influences how people see what matters?)</p>
      <p>The figure lays the last twenty years on a strip and raises a few markers from them: ${M.EVENTS.map(e => `${zh(e.zh)}, ${e.en}`).join('; ')}. Each one changed daily life: how people pay, talk, travel and watch.</p>
      <p>This is also the unit where the Project Presentation and the Project Q&A come together, and where the grammar of telling what happened (了, 过, 着) and of comparing (比) does most of its work.</p>`,
    cam: { target: [ST.years, 1.6, 0.5], az: -6, el: 26, dist: 58 }, lit: 'e0', look: {}, scene: 'years',
    fig: "時間軸上的二十年",
  },
  {
    kicker: '5.1 · cultural products, practices, perspectives', title: "高考", sub: "一個全國都為之準備的考試",
    body: `
      <p class="lede">${zh('高考', 'gao1kao3')}，全國大學入學考試，每年 ${M.GAOKAO.day} 開始，近年來考生超過一千萬人。</p>
      <p>圖照著 CED 的方式建構它：</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b>: ${zh(p.zh, p.py)}, ${p.eg}.</li>`).join('')}</ul>
      <p>考試（藍色）是產品。習俗是圍繞著它長出來的：考生的最後一年（${zh('高三')}）全都用來複習，城市讓考場附近的街道安靜，司機提供接送。底下（紅色）是解釋兩者的觀念：${zh('重视教育')}，教育是通往更好生活的道路，對家庭來說和對學生一樣重要。</p>
      <p>一個出色的簡報或問答回答會明確指出這個連結。「學生很用功」是描述；「學生花一整年在上面，因為一個家庭把教育視為孩子的未來」是解釋，而這正是文化理解項目所獎勵的。</p>
      <p>這個情境的詞彙：${zh('考试', 'kao3shi4')}（考試）、${zh('成绩', 'cheng2ji4')}（成績）、${zh('压力', 'ya1li4')}（壓力）、${zh('复习', 'fu4xi2')}（複習）、${zh('考上大学', "kao3shang4 da4xue2")}（考上大學）。</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 34, dist: 36 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "站在觀念之上的考試",
  },
  {
    kicker: '5.2 · literary text', title: "讀出沒說出口的", sub: "一個從沒說出原因的故事",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam leave the important thing unsaid, and a question asks for it anyway.</p>
      <p>Read this short story, written for Atlas:</p>
      ${passage(M.STORY.lines, M.STORY.title)}
      <p>The story never says why Grandma makes so many dumplings. The clues (blue in the figure) are in sentences ${M.STORY.clue.map(i => i + 1).join(' and ')}: she keeps watching the clock, as if waiting for someone, and when the doorbell rings she runs faster than anyone. The last sentence (red) is the answer, given as an action: she says nothing and goes back to make more dumplings. ${M.STORY.meaning}.</p>
      <p>How to answer ‘What can be inferred…?’:</p>
      <ul>
        <li>Find the details that do not explain themselves (why watch the clock?).</li>
        <li>Choose the answer that explains all of them, not one.</li>
        <li>Reject a choice that needs facts the text does not give: nothing says she is ill or that the uncle is unwelcome.</li>
      </ul>
      <p>Useful words: ${zh('好像', 'hao3xiang4')} (seem, as if), ${zh('一边……一边……', "yi4bian1 … yi4bian1")} (doing two things at once), ${zh('什么也没说', "shen2me5 ye3 mei2 shuo1")} (said nothing at all).</p>`,
    cam: { target: [ST.story, 2.4, 0], az: -6, el: 8, dist: 22 }, lit: 'story', look: {}, scene: 'story',
    fig: "線索，以及它們暗示的",
  },
  {
    kicker: '5.3 · correspondence', title: "客氣的拒絕", sub: "一封電子郵件所要表達卻沒有說出的",
    body: `
      <p class="lede">書信常常委婉地說不。CED 指出學生覺得書信很難讀懂；分段來讀有幫助，知道轉折在哪裡也有幫助。</p>
      <p>一封為 Atlas 撰寫的電子郵件，由一位公司經理寫給一位申請暑期實習的學生：</p>
      ${both([`发件人：${M.MAIL.from}`, `收件人：${M.MAIL.to}`, `邮件主题：${M.MAIL.subject}`])}
      ${passage([`${M.MAIL.to}同学：`, ...M.MAIL.lines, M.MAIL.from])}
      <p>答案在第 ${M.MAIL.turn + 1} 句（紅色）：${zh(M.MAIL.lines[M.MAIL.turn])} 今年的名額已滿。它周圍的一切（藍色）都在緩和它：先稱讚，後給承諾。</p>
      <ul>
        <li>${zh('不过', 'bu2guo4')}、${zh('可是', 'ke3shi4')}、${zh('但是', 'dan4shi4')}：轉折通常跟在這些詞之後。</li>
        <li>${zh('有机会的话', "you3 ji1hui4 de5hua4")}（如果有機會）是客氣話，不是承諾：推論是李明今年不應該期待有名額。</li>
        <li>像「關於李明的申請，最可能為真的是什麼？」這樣的問題，想要的是意思，而不是客氣。</li>
      </ul>`,
    cam: { target: [ST.mail, 2.2, 0], az: 8, el: 8, dist: 20 }, lit: 'mail', look: {}, scene: 'mail',
    fig: "轉折，以及它周圍的緩和",
  },
  {
    kicker: '5.4 · audio and chart', title: "得出結論", sub: "調查與報導，合起來讀",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set the last questions want something neither source says alone.</p>
      <p>The chart (${M.SURVEY.place}):</p>
      <table class="data"><tr><th>${zh(M.SURVEY.title)}</th><th></th><th>%</th></tr>${pct}</table>
      <p>The report (written for Atlas):</p>
      ${say(M.REPORT, "聽這則報導", 'report')}
      <p>The chart gives the numbers: tutoring ${M.SURVEY.rows[0][2]}%, sports ${M.SURVEY.rows[M.CHART_KEY][2]}% (red). The report gives the reason (${zh('妈妈说高考最重要')}) and the expert’s advice (${zh('每天应该至少运动一个小时')}). Together they support a conclusion: exam pressure leaves students little time for exercise, though exercise could help their studies too.</p>
      <p>A conclusion is right when both sources back it and it claims no more than they do. ‘Students in Hangzhou do not like sports’ goes too far: the student wants to play basketball.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "兩份資料都圍繞的那一列",
  },
  {
    kicker: '5.5 · instructional guidance', title: "照著指示做", sub: "一堂錄音的烹飪課",
    body: `
      <p class="lede">指示說明要你照著只聽一兩次的步驟做。要聽順序詞。</p>
      <p>一位烹飪老師的錄音課程（為 Atlas 撰寫），教的是幾乎每個家庭都會做的一道菜，${zh('西红柿炒鸡蛋', "xi1hong2shi4 chao3 ji1dan4")}（番茄炒蛋）：</p>
      ${say(M.GUIDE.script, "聽這堂課", 'announcement')}
      <ol>${M.GUIDE.steps.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
      <p>結構就在標示每個步驟的詞裡：${zh('第一步', "di4yi1 bu4")}、${zh('第二步', "di4er4 bu4")}、${zh('先', 'xian1')}、${zh('再', 'zai4')}、${zh('最后', 'zui4hou4')}，還有 ${zh('以后', 'yi3hou4')}（之後）和 ${zh('就', 'jiu4')}（然後、馬上）：${zh('鸡蛋熟了就盛出来')}，蛋一熟就盛出來。</p>
      <p>題目會問什麼先做、要加什麼（蛋加鹽、最後加糖）、多少（${M.GUIDE.eggs} 顆蛋），以及某個步驟為什麼這樣做（蛋最後倒回去，好讓它保持軟嫩）。</p>
`,
    cam: { target: [ST.guide - 1.6, 1, 0.4], az: -8, el: 40, dist: 24 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "依序的步驟",
  },
  {
    kicker: '5.6 · presentation', title: "一場簡報", sub: "廣場舞，以及它的兩面",
    body: `
      <p class="lede">簡報聽力題是一段有結構的短講：一個主題、幾個要點、常有兩種看法，並在結尾說出說話者自己的觀點。</p>
      <p>一位學生的簡報（為 Atlas 撰寫），談 ${zh('广场舞', 'guang3chang3wu3')}，也就是在廣場和公園裡隨音樂集體跳舞，這是中國城市熟悉的傍晚景象：</p>
      ${say(M.DANCE.script, "聽這場簡報", 'lecture')}
      <p>聽出它的結構：它是什麼；人們為什麼這樣做（${zh('不但能锻炼身体，而且能交朋友')}）；問題（音樂，圖中紅色，和鄰居，藍色）；回應（規定時段與音量，戴耳機跳舞）；說話者的觀點（${zh('我觉得')}……）。</p>
      <p>結論把一種習俗連到一種觀念：年長者重視健康與社區生活。針對簡報的考題會問主旨、一個細節、對立的看法，以及說話者的結論。</p>
`,
    cam: { target: [ST.dance + 1.5, 1.2, -0.5], az: -12, el: 34, dist: 40 }, lit: 'music', look: {}, scene: 'dance',
    fig: "舞者、音樂與鄰居",
  },
  {
    kicker: '5.7 · aspect 了', title: "了：完成，或改變", sub: "發生了什麼，以及什麼是新的",
    body: `
      <p class="lede">中文的動詞不隨時態變化。助詞說明一個動作在時間中的位置，而 了 是第一個：動作完成了（紅點），而它的結果持續著（藍色）。</p>
      ${aspectRows(A.le)}
      <ul>
        <li>動詞後面，了 標示動作完成：${zh('我吃了饺子')}。它不是「過去式」：${zh('明天我下了课就去')}（明天下了課，我就去）是未來。</li>
        <li>句子結尾的 了 標示改變，一種新的情況：${zh('下雨了')}（開始下雨了）、${zh('我十七岁了')}（我現在十七歲了）。</li>
        <li>否定式去掉 了，改用 没：${zh('我没吃饺子')}。</li>
      </ul>
      <p>在故事敘述中，了 把事件往前推：${zh('他跑了过去，拿起了手机')}。但不是每個過去的動詞都用它：習慣和狀態就不用（${zh('小时候我常常去奶奶家')}）。</p>
`,
    cam: strip(-6), lit: 'le', look: {}, scene: 'aspect',
    fig: "完成了，而且現在仍然成立",
  },
  {
    kicker: '5.8 · aspect 过', title: "过：一次，以前", sub: "過去某個時候的一次經歷",
    body: `
      <p class="lede">过 說的是這件事至少發生過一次，在現在之前的某個時候。什麼時候不重要；重要的是它發生過。圖把那一點（紅色）放在一段過去（藍色）的任何位置上。</p>
      ${aspectRows(A.guo)}
      <ul>
        <li>${zh('我去过北京')}：我去過北京（我知道它）。${zh('我去了北京')}：我去了北京（你正在講的一次旅行）。</li>
        <li>否定式是 ${zh('没（有）……过')}：${zh('我没吃过臭豆腐', "wo3 mei2 chi1guo5 chou4dou4fu5")}，我從沒吃過臭豆腐。</li>
        <li>問句：${zh('你去过中国吗？')} 或 ${zh('你去过中国没有？')}</li>
      </ul>
      <p>过 是專題問答中比較與經驗問題的助詞：${zh('你吃过……吗？')}（你吃過……嗎？）要的是用 过 的回答：${zh('我吃过一次，可是……')}</p>
`,
    cam: strip(0), lit: 'guo', look: {}, scene: 'aspect',
    fig: "一次，在現在之前的某個時候",
  },
  {
    kicker: '5.9 · aspect 着', title: "着：持續中", sub: "一種持續著的狀態，在現在前後",
    body: `
      <p class="lede">着 說的是一種狀態正在持續：門開著，她穿著旗袍。圖把它畫成一段罩在現在之上的區間（紅色）。臺灣寫作 ${zh('著')}，所以本書的繁體文字把 ${zh('着')} 寫成 著。</p>
      ${aspectRows(A.zhe)}
      <ul>
        <li>着 描述事物的樣子，常出現在一個場景裡：${zh('墙上挂着一幅画')}（牆上掛著一幅畫）。</li>
        <li>它也設定第二個動作的方式：${zh('他笑着说')}（他笑著說）、${zh('走着去')}（走路去）。</li>
        <li>着 是狀態；在 是進行中的動作。${zh('她在穿衣服')}：她正在穿衣服。${zh('她穿着旗袍')}：她穿著一件旗袍。</li>
      </ul>
      <p>在故事裡，着 描繪背景，而 了 推動事件：${zh('外面下着雨，他打开了门。')} 外面在下雨；他打開了門。</p>
`,
    cam: strip(6), lit: 'zhe', look: {}, scene: 'aspect',
    fig: "一種狀態，在現在前後持續著",
  },
  {
    kicker: '5.10 · comparing', title: "做比較", sub: "比, 没有……那么, 跟……一样",
    body: `
      <p class="lede">Compare cultural products, practices and perspectives among distinct communities. The Q&A always invites a comparison, so the grammar for it has to be ready.</p>
      <p>The figure compares two students’ hours of sleep (hypothetical), the thing compared red, the other blue:</p>
      <table class="data">${M.COMPARE.map(c => row(zh(c.zh), c.en, c.form)).join('')}</table>
      <ul>
        <li>${zh('比')} takes the adjective bare, never with ${zh('很')}: ${zh('北京比上海冷')}, not ${zh('北京比上海很冷')}. To say how much, put it after: ${zh('冷得多')} (much colder), ${zh('冷一点儿')} (a little colder).</li>
        <li>The negative of 比 is usually ${zh('没有……（那么）')}: ${zh('我们社区没有那里那么热闹')}.</li>
        <li>Sameness: ${zh('跟……一样')}; difference: ${zh('跟……不一样')}, ${zh('跟……不同')}.</li>
      </ul>
      <p>A comparison earns the cultural-understanding point when it goes past the facts to why: ${zh('在我们社区，大家更重视……；在那里，人们更重视……')}</p>`,
    cam: { target: [ST.compare, 2, 0], az: 0, el: 18, dist: 22 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "一個與另一個相比",
  },
  {
    kicker: '5.11 · the complement of degree', title: "多好、多快", sub: "動詞 + 得 + 描述",
    body: `
      <p class="lede">要說某人做某件事做得多好或多快，中文把描述放在動詞後面，用 ${zh('得', 'de5')}（紅色）連起來；這個描述（藍色）就是它的補語。</p>
      <table class="data">${M.DE.map(d => row(zh(d.w.join('')), pinyin(d.py), d.en)).join('')}</table>
      <ul>
        <li>有賓語時，把動詞說兩次，或把賓語提到前面：${zh('他说中文说得很流利')}，或 ${zh('他中文说得很流利')}。</li>
        <li>否定詞放在 得 後面：${zh('我跑得不快')}，不是 ${zh('我不跑得快')}。</li>
        <li>這是稱讚人、描述表現的方式：${zh('她唱得非常好')}；${zh('你中文说得真好！')}</li>
      </ul>
      <p>三個聽起來一樣的助詞，寫法不同：${zh('的')} 用在名詞前（${zh('我的书')}），${zh('地')} 用在動詞前（${zh('慢慢地走')}），${zh('得')} 用在動詞後（${zh('走得慢')}）。寫作題的語言控制評分項目會計入書寫上的差別（正字法）。</p>
`,
    cam: { target: [ST.de, 0.6, 0.4], az: 0, el: 42, dist: 26 }, lit: 'de', look: {}, scene: 'de',
    fig: "動詞、得，以及怎麼樣",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "把專題問答答好", sub: "九分、四個回答、每個四十秒",
    body: `
      <p class="lede">專題問答依四個評分項目計分：${M.QA.rows.map(([r, p]) => `${r.toLowerCase()} (${p})`).join(', ')}，共 ${M.QA.points} 分。</p>
      <p>一組練習，在一場關於中國某城市飲食與健康的簡報之後：</p>
      ${say(M.QA.intro, "聽：簡介", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `問題 ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>第 3 題（比較題）的滿分回答：</p>
      ${say(M.QA.model, "聽聽範例回答", 'prompt')}
      ${both([M.QA.model[0][1]])}
      <p>它在第一句話就回答了（${zh('跟我们社区比')}），舉出研究中的一個例子（${zh('夏天喝绿豆汤')}），用 ${zh('更')} 和 ${zh('很少')} 做比較，並以一個觀念作結（${zh('把健康看成是日常生活的一部分')}）。</p>
      <p>課程與考試說明（CED）對這道題的提醒：每個問題都要答完整；不要每一輪都靠套話（「這個問題問得真好」「讓我想一下」）；保持你一開始用的語體；說錯時要自己更正，因為學生「在考試中不會因此被扣分」。把 40 秒用滿。</p>
`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "跨越差距的問題",
  },
  {
    kicker: "考試 · 口說", title: "口說部分", sub: "準備、簡報、回答",
    body: `
      <p class="lede">第一部分的 A 段是口說並錄音，全程約十五分鐘。圖按它的時鐘跑：${M.SPEAK.prep} 分鐘準備（藍色）、${M.SPEAK.talk} 分鐘簡報，然後四個各 ${M.SPEAK.answer * 60} 秒的回答（紅色）。</p>
      <table class="data">
        <tr><th>題目</th><th>占比</th><th>分數</th><th>時間</th></tr>
        <tr><td>第 1 題 專題簡報</td><td>${M.SPEAK.share[0]}%</td><td>${M.SPEAK.points[0]}</td><td>準備 ${M.SPEAK.prep} 分鐘，簡報 ${M.SPEAK.talk} 分鐘，可使用你的個人專題參考資料</td></tr>
        <tr><td>第 2 題 專題問答</td><td>${M.SPEAK.share[1]}%</td><td>${M.SPEAK.points[1]}</td><td>4 個問題，各聽兩次，每個回答 ${M.SPEAK.answer * 60} 秒</td></tr>
      </table>
      <p>兩題合計超過考試的三分之一。好好運用時間的方法：</p>
      <ul>
        <li>準備的 3 分鐘裡，在參考資料上替你的三個因素編號，並為每一個挑出一個觀念的例子。</li>
        <li>簡報時，把結構大聲說出來：${zh('首先……其次……最后……总的来说……')}</li>
        <li>問答時，第一句話回答問題；其餘的給出理由和例子。沉默比小錯誤更吃虧。</li>
      </ul>
`,
    cam: { target: [ST.speak, 0.6, 0], az: 0, el: 40, dist: 36 }, lit: 'clock', look: {}, scene: 'speak',
    fig: "準備、簡報、回答",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  years: { text: "一條帶子上的二十年日常生活，幾個標記從上面凸起。", facts: () => [['from', `${M.YEARS.from}`], ['to', `${M.YEARS.to}`]] },
  ...Object.fromEntries(M.EVENTS.map((e, i) => [`e${i}`, { text: `${e.zh}: ${e.en}.`, facts: () => [['year', `${Math.floor(e.y)}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}：${p.zh}（${pinyin(p.py)}）。`, facts: () => [['here', p.eg]] }])),
  story: { text: "為 Atlas 撰寫的一篇短故事。線索是藍色；最後一句是紅色，它回答了這些線索，卻沒說為什麼。", facts: () => [['clues', `sentences ${M.STORY.clue.map(i => i + 1).join(', ')}`], ['implied', M.STORY.meaning]] },
  mail: { text: "為 Atlas 撰寫的一封電子郵件：禮貌的拒絕。轉折是紅色；它周圍的緩和是藍色。", facts: () => [["答案", `sentence ${M.MAIL.turn + 1}`]] },
  chart: { text: `一項針對 ${M.SURVEY.n} 名學生的調查（假設資料）：他們放學後最常做什麼。`, facts: () => M.SURVEY.rows.map(([z, en, v]) => [en, `${v}%`]) },
  key: { text: "報導和專家都圍繞的那一列：運動。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "聽力資料：一位記者和一位學生，為 Atlas 撰寫。", facts: () => [['lines', `${M.REPORT.length}`]] },
  cook: { text: "一堂錄音的烹飪課（為 Atlas 撰寫）：指示說明。", facts: () => [['eggs', `${M.GUIDE.eggs}`]] },
  steps: { text: "老師給出的步驟，依序發下。", facts: s => { const g = M.guideU(M.U(s, 'guide')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['step', k < 0 ? "尚無" : `${k + 1}: ${M.GUIDE.steps[k][1]}`]]; } },
  square: { text: "廣場舞：晚上在公共廣場上隨音樂集體跳舞。", facts: () => [['dancers', `${M.DANCE.rows * M.DANCE.cols}`]] },
  music: { text: "擴音器：音樂就是簡報圍繞的問題。", facts: () => [['response', "規定時段與音量；戴耳機跳舞"]] },
  neighbors: { text: "晚上想要安靜的鄰居：簡報的另一面。", facts: () => [['complaint', "音樂太大聲了"]] },
  ...Object.fromEntries(M.ASPECT.map(a => [a.key, { text: `${a.p} (${pinyin(a.py)}): ${a.name}.`, facts: () => a.eg.map((e, i) => [e, a.en[i]]) }])),
  compare: { text: "兩條長條相比。用法：比 表示較多，没有……那么 表示較少，跟……一样 表示相同。", facts: s => { const c = M.COMPARE[M.turn(s, 'compare', M.COMPARE.length).k]; return [['now', c.zh], ['form', c.form]]; } },
  de: { text: "動詞 + 得 + 描述：多好、多快、多少。", facts: s => { const d = M.DE[M.turn(s, 'de', M.DE.length).k]; return [['now', d.w.join('')], ['meaning', d.en]]; } },
  people: { text: "對話者（錄音）與你。每個問題聽兩次；你用 40 秒回答。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "四個問題，事先從不會看到。其中一個要求比較。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  clock: { text: "以分鐘為單位的時鐘上的口說部分。", facts: () => [['prepare', `${M.SPEAK.prep} min`], ['present', `${M.SPEAK.talk} min`], ['answers', `4 × ${M.SPEAK.answer * 60} 秒`]] },
};
