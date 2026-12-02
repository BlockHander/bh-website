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
import { listen } from '/ko/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "듣기") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const pct = M.SURVEY.rows.map(([z, en, v]) => row(zh(z), en, `${v}%`)).join('');
const A = Object.fromEntries(M.ASPECT.map(a => [a.key, a]));
const aspectRows = a => `<table class="data">${a.eg.map((e, i) => row(zh(e), a.en[i], one(e))).join('')}</table>`;
const strip = z => ({ target: [ST.aspect, 0.6, z], az: 0, el: 48, dist: 22 });

export const PAGES = [
  {
    kicker: "5장", title: "현대 생활", sub: "일상은 어떻게 변했고, 무엇이 남았나",
    body: `
      <p class="lede">Unit 5 is about life now: school and work, food and health, sport, media, travel. Its interpretive skills are the hardest on the exam: drawing conclusions and inferring what a source only implies.</p>
      <p>The CED asks three questions of the unit:</p>
      <ul>${M.EQ.map(q => `<li>${zh(q)}</li>`).join('')}</ul>
      <p>(How has contemporary life changed in the last twenty years? What impact do cultural values and traditions have on it? What influences how people see what matters?)</p>
      <p>The figure lays the last twenty years on a strip and raises a few markers from them: ${M.EVENTS.map(e => `${zh(e.zh)}, ${e.en}`).join('; ')}. Each one changed daily life: how people pay, talk, travel and watch.</p>
      <p>This is also the unit where the Project Presentation and the Project Q&A come together, and where the grammar of telling what happened (了, 过, 着) and of comparing (比) does most of its work.</p>`,
    cam: { target: [ST.years, 1.6, 0.5], az: -6, el: 26, dist: 58 }, lit: 'e0', look: {}, scene: 'years',
    fig: "띠 위의 20년",
  },
  {
    kicker: '5.1 · cultural products, practices, perspectives', title: "가오카오", sub: "온 나라가 준비하는 시험",
    body: `
      <p class="lede">${zh('高考', 'gao1kao3')}, 곧 전국 대학 입학 시험은 해마다 ${M.GAOKAO.day}에 시작하며, 최근 몇 해에는 응시자가 천만 명이 넘었다.</p>
      <p>그림은 CED의 방식으로 이를 짓는다.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b>: ${zh(p.zh, p.py)}, ${p.eg}.</li>`).join('')}</ul>
      <p>시험(파랑)은 산물이다. 관행은 그 둘레에서 자라는 것이다. 응시자의 마지막 해(${zh('高三')})를 복습에 바치고, 도시가 시험장 근처 거리를 조용하게 하고, 운전자가 태워 준다. 그 밑에(빨강) 둘을 모두 설명하는 관점이 있다. ${zh('重视教育')}, 곧 학생만큼이나 가족에게도 교육은 더 나은 삶으로 가는 길이라는 것이다.</p>
      <p>좋은 발표나 질의응답 답변은 그 연결을 분명히 한다. "학생들은 열심히 공부한다"는 묘사이고, "가족이 교육을 자녀의 미래로 보기 때문에 학생들이 한 해를 통째로 바친다"는 설명이며, 문화적 이해 항목이 점수를 주는 것이 바로 이것이다.</p>
      <p>이 맥락의 낱말: ${zh('考试', 'kao3shi4')}(시험), ${zh('成绩', 'cheng2ji4')}(성적), ${zh('压力', 'ya1li4')}(압박), ${zh('复习', 'fu4xi2')}(복습), ${zh('考上大学', "kao3shang4 da4xue2")}(대학에 들어가다).</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 34, dist: 36 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "관점 위에 선 시험",
  },
  {
    kicker: '5.2 · literary text', title: "말하지 않은 것을 읽기", sub: "이유를 한 번도 말하지 않는 이야기",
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
    fig: "단서, 그리고 그것이 암시하는 것",
  },
  {
    kicker: '5.3 · correspondence', title: "정중한 거절", sub: "이메일이 뜻하지만 말하지 않는 것",
    body: `
      <p class="lede">서신은 흔히 부드럽게 거절한다. CED는 학생들이 서신을 따라가기 어려워한다고 지적한다. 덩어리로 나눠 읽는 것이 도움이 되고, 전환이 어디서 오는지 아는 것도 그렇다.</p>
      <p>회사 관리자가 여름 인턴십에 지원한 학생에게 보내는, Atlas를 위해 쓴 이메일:</p>
      ${both([`发件人：${M.MAIL.from}`, `收件人：${M.MAIL.to}`, `邮件主题：${M.MAIL.subject}`])}
      ${passage([`${M.MAIL.to}同学：`, ...M.MAIL.lines, M.MAIL.from])}
      <p>답은 ${M.MAIL.turn + 1}문장(빨강)에 있다. ${zh(M.MAIL.lines[M.MAIL.turn])} 올해 자리는 다 찼다. 그 둘레의 모든 것(파랑)이 이를 부드럽게 한다. 먼저 칭찬하고, 뒤에 약속한다.</p>
      <ul>
        <li>${zh('不过', 'bu2guo4')}, ${zh('可是', 'ke3shi4')}, ${zh('但是', 'dan4shi4')}: 전환은 대개 이 가운데 하나 뒤에 온다.</li>
        <li>${zh('有机会的话', "you3 ji1hui4 de5hua4")}(기회가 있다면)는 정중한 말이지 약속이 아니다. 추론은 리밍이 올해 자리를 기대하지 말아야 한다는 것이다.</li>
        <li>"리밍의 지원에 대해 참일 가능성이 가장 높은 것은?" 같은 문제는 정중함이 아니라 뜻을 원한다.</li>
      </ul>`,
    cam: { target: [ST.mail, 2.2, 0], az: 8, el: 8, dist: 20 }, lit: 'mail', look: {}, scene: 'mail',
    fig: "전환점과 그 주변의 완곡한 표현",
  },
  {
    kicker: '5.4 · audio and chart', title: "결론 내리기", sub: "설문 조사와 보고를 함께 읽기",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set the last questions want something neither source says alone.</p>
      <p>The chart (${M.SURVEY.place}):</p>
      <table class="data"><tr><th>${zh(M.SURVEY.title)}</th><th></th><th>%</th></tr>${pct}</table>
      <p>The report (written for Atlas):</p>
      ${say(M.REPORT, "보도 듣기", 'report')}
      <p>The chart gives the numbers: tutoring ${M.SURVEY.rows[0][2]}%, sports ${M.SURVEY.rows[M.CHART_KEY][2]}% (red). The report gives the reason (${zh('妈妈说高考最重要')}) and the expert’s advice (${zh('每天应该至少运动一个小时')}). Together they support a conclusion: exam pressure leaves students little time for exercise, though exercise could help their studies too.</p>
      <p>A conclusion is right when both sources back it and it claims no more than they do. ‘Students in Hangzhou do not like sports’ goes too far: the student wants to play basketball.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "두 자료가 모두 향하는 기준점",
  },
  {
    kicker: '5.5 · instructional guidance', title: "지시 따라 하기", sub: "녹음된 요리 수업",
    body: `
      <p class="lede">지시 사항 문항은 한두 번만 들려주는 단계를 따라 하라고 요구합니다. 순서를 나타내는 말에 귀 기울이세요.</p>
      <p>거의 모든 가정에서 만드는 요리 ${zh('西红柿炒鸡蛋', "xi1hong2shi4 chao3 ji1dan4")}(토마토 달걀 볶음)에 대한 요리 선생님의 녹음된 수업(Atlas를 위해 작성):</p>
      ${say(M.GUIDE.script, "수업 듣기", 'announcement')}
      <ol>${M.GUIDE.steps.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
      <p>구조는 각 단계를 표시하는 말에 담겨 있습니다. ${zh('第一步', "di4yi1 bu4")}, ${zh('第二步', "di4er4 bu4")}, ${zh('先', 'xian1')}, ${zh('再', 'zai4')}, ${zh('最后', 'zui4hou4')}, 그리고 ${zh('以后', 'yi3hou4')}(~한 뒤에)와 ${zh('就', 'jiu4')}(그다음, 곧바로) 같은 말입니다. ${zh('鸡蛋熟了就盛出来')}: 달걀이 익으면 바로 꺼내세요.</p>
      <p>문제는 무엇이 먼저인지, 무엇을 넣는지(달걀에는 소금, 마지막에는 설탕), 몇 개인지(달걀 ${M.GUIDE.eggs}개), 왜 그 단계를 하는지(마지막에 달걀을 다시 넣어야 부드럽게 유지된다)를 묻습니다.</p>`,
    cam: { target: [ST.guide - 1.6, 1, 0.4], az: -8, el: 40, dist: 24 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "단계, 차례대로",
  },
  {
    kicker: '5.6 · presentation', title: "발표", sub: "광장무와 그 두 가지 측면",
    body: `
      <p class="lede">발표 듣기 과제는 구조를 갖춘 짧은 연설입니다. 주제, 요점들, 흔히 두 가지 입장, 그리고 끝부분의 발표자 자신의 견해로 이루어집니다.</p>
      <p>${zh('广场舞', 'guang3chang3wu3')}에 관한 학생의 발표(Atlas를 위해 작성). 이것은 중국 도시의 광장과 공원에서 저녁마다 볼 수 있는, 음악에 맞춰 무리 지어 춤추는 모습입니다.</p>
      ${say(M.DANCE.script, "발표 듣기", 'lecture')}
      <p>구조를 들어 보세요. 그것이 무엇인지, 사람들이 왜 하는지(${zh('不但能锻炼身体，而且能交朋友')}), 문제점(그림에서 빨강인 음악과 파랑인 이웃), 대응책(시간과 음량 제한, 헤드폰 착용 춤), 발표자의 견해(${zh('我觉得')}…).</p>
      <p>결론은 하나의 관행을 하나의 관점과 연결합니다. 나이 든 사람들은 건강과 공동체 생활을 소중히 여긴다는 것입니다. 발표 문항은 주제, 세부 사항, 반대 견해, 발표자의 결론을 묻습니다.</p>`,
    cam: { target: [ST.dance + 1.5, 1.2, -0.5], az: -12, el: 34, dist: 40 }, lit: 'music', look: {}, scene: 'dance',
    fig: "춤추는 사람들, 음악, 이웃",
  },
  {
    kicker: '5.7 · aspect 了', title: "了: 완료 또는 변화", sub: "일어난 일과 새로 생긴 상황",
    body: `
      <p class="lede">중국어 동사는 시제에 따라 변하지 않습니다. 조사가 행동이 시간 속에서 어떻게 놓이는지를 알려 주며, 了가 그 첫 번째입니다. 행동이 끝났고(빨간 점) 그 결과가 이어집니다(파랑).</p>
      ${aspectRows(A.le)}
      <ul>
        <li>동사 뒤의 了는 완료된 행동을 나타냅니다. ${zh('我吃了饺子')}. 이것은 ‘과거 시제’가 아닙니다. ${zh('明天我下了课就去')}(내일 수업이 끝나면 갈게요)는 미래입니다.</li>
        <li>문장 끝의 了는 변화, 곧 새로운 상황을 나타냅니다. ${zh('下雨了')}(비가 오기 시작했어요), ${zh('我十七岁了')}(저 이제 열일곱 살이에요).</li>
        <li>부정형은 了를 빼고 没를 씁니다. ${zh('我没吃饺子')}.</li>
      </ul>
      <p>이야기 서술에서 了는 사건을 앞으로 나아가게 합니다. ${zh('他跑了过去，拿起了手机')}. 하지만 모든 과거 동사에 了가 붙는 것은 아닙니다. 습관과 상태에는 붙지 않습니다(${zh('小时候我常常去奶奶家')}).</p>`,
    cam: strip(-6), lit: 'le', look: {}, scene: 'aspect',
    fig: "완료되었고 지금도 사실임",
  },
  {
    kicker: '5.8 · aspect 过', title: "过: 과거에 한 번", sub: "과거 어느 때의 경험",
    body: `
      <p class="lede">过는 그 일이 지금보다 앞선 어느 때에 적어도 한 번 일어났음을 나타냅니다. 언제인지는 중요하지 않고, 일어났다는 사실이 중요합니다. 그림은 과거의 한 구간(파랑) 어딘가에 점(빨강)을 찍어 보여 줍니다.</p>
      ${aspectRows(A.guo)}
      <ul>
        <li>${zh('我去过北京')}: 베이징에 가 본 적이 있다(아는 곳이다). ${zh('我去了北京')}: 베이징에 갔다(여행에서 있었던 일을 이야기하는 경우).</li>
        <li>부정형은 ${zh('没（有）……过')}입니다. ${zh('我没吃过臭豆腐', "wo3 mei2 chi1guo5 chou4dou4fu5")}, 취두부를 먹어 본 적이 없다.</li>
        <li>의문문: ${zh('你去过中国吗？')} 또는 ${zh('你去过中国没有？')}</li>
      </ul>
      <p>过는 프로젝트 질의응답의 비교 및 경험 질문에 쓰이는 조사입니다. ${zh('你吃过……吗？')}(~을 먹어 본 적 있나요?)에는 过를 쓴 대답이 필요합니다. ${zh('我吃过一次，可是……')}</p>`,
    cam: strip(0), lit: 'guo', look: {}, scene: 'aspect',
    fig: "과거 어느 때에 한 번",
  },
  {
    kicker: '5.9 · aspect 着', title: "着: 계속 진행 중", sub: "지금 즈음 이어지는 상태",
    body: `
      <p class="lede">着는 어떤 상태가 계속되고 있음을 나타냅니다. 문이 열려 있다, 그녀가 치파오를 입고 있다 같은 경우입니다. 그림은 이를 지금을 덮는 구간(빨강)으로 그립니다. 대만에서는 ${zh('著')}로 쓰기 때문에, 이 책의 번체 본문에서는 ${zh('着')}가 著로 나타납니다.</p>
      ${aspectRows(A.zhe)}
      <ul>
        <li>着는 사물이 어떤 상태인지를 묘사하며, 흔히 장면 속에서 쓰입니다. ${zh('墙上挂着一幅画')}(벽에 그림이 걸려 있다).</li>
        <li>두 번째 동작의 방식을 정하기도 합니다. ${zh('他笑着说')}(그는 웃으며 말했다), ${zh('走着去')}(걸어서 가다).</li>
        <li>着는 상태이고, 在는 진행 중인 동작입니다. ${zh('她在穿衣服')}: 그녀는 옷을 입고 있는 중이다. ${zh('她穿着旗袍')}: 그녀는 치파오를 입고 있다.</li>
      </ul>
      <p>이야기에서 着는 배경을 그려 주고 了는 사건을 앞으로 나아가게 합니다. ${zh('外面下着雨，他打开了门。')} 밖에는 비가 내리고 있었다. 그는 문을 열었다.</p>`,
    cam: strip(6), lit: 'zhe', look: {}, scene: 'aspect',
    fig: "지금 즈음 이어지는 상태",
  },
  {
    kicker: '5.10 · comparing', title: "비교하기", sub: "比, 没有……那么, 跟……一样",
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
    fig: "하나를 다른 하나와 비교하기",
  },
  {
    kicker: '5.11 · the complement of degree', title: "얼마나 잘, 얼마나 빨리", sub: "동사 + 得 + 설명",
    body: `
      <p class="lede">누군가가 어떤 일을 얼마나 잘하는지, 얼마나 빨리 하는지 말할 때, 중국어는 설명을 동사 뒤에 두고 ${zh('得', 'de5')}(빨강)로 이어 줍니다. 그 설명(파랑)이 보어입니다.</p>
      <table class="data">${M.DE.map(d => row(zh(d.w.join('')), pinyin(d.py), d.en)).join('')}</table>
      <ul>
        <li>목적어가 있으면 동사를 두 번 말하거나 목적어를 앞으로 옮깁니다. ${zh('他说中文说得很流利')}, 또는 ${zh('他中文说得很流利')}.</li>
        <li>부정은 得 뒤에 옵니다. ${zh('我跑得不快')}이며 ${zh('我不跑得快')}가 아닙니다.</li>
        <li>칭찬할 때, 그리고 수행을 묘사할 때 쓰는 방식입니다. ${zh('她唱得非常好')}; ${zh('你中文说得真好！')}</li>
      </ul>
      <p>소리가 비슷하지만 쓰임이 다른 세 가지 조사가 있습니다. 명사 앞의 ${zh('的')}(${zh('我的书')}), 동사 앞의 ${zh('地')}(${zh('慢慢地走')}), 동사 뒤의 ${zh('得')}(${zh('走得慢')}). 쓰기 과제의 언어 통제 평가 항목은 이 표기의 차이(정서법)를 점수에 반영합니다.</p>`,
    cam: { target: [ST.de, 0.6, 0.4], az: 0, el: 42, dist: 26 }, lit: 'de', look: {}, scene: 'de',
    fig: "동사, 得, 그리고 어떻게",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "프로젝트 질의응답, 잘 답하기", sub: "아홉 점, 네 가지 답변, 각각 마흔 초",
    body: `
      <p class="lede">질의응답은 네 가지 평가 항목으로 채점됩니다. ${M.QA.rows.map(([r, p]) => `${r.toLowerCase()} (${p})`).join(', ')}, 모두 합쳐 ${M.QA.points}점입니다.</p>
      <p>중국 도시의 음식과 건강에 관한 발표 뒤에 이어지는 연습 세트:</p>
      ${say(M.QA.intro, "듣기: 도입", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `질문 ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>비교를 묻는 3번 질문에 대한 만점 답안:</p>
      ${say(M.QA.model, "듣기: 모범 답안", 'prompt')}
      ${both([M.QA.model[0][1]])}
      <p>첫 마디(${zh('跟我们社区比')})에서 바로 답하고, 조사한 내용에서 예(${zh('夏天喝绿豆汤')})를 들며, ${zh('更')}와 ${zh('很少')}로 비교하고, 관점(${zh('把健康看成是日常生活的一部分')})으로 마무리합니다.</p>
      <p>이 과제에 대한 CED의 경고는 다음과 같습니다. 각 질문에 빠짐없이 답하기, 매번 상투적인 표현(‘좋은 질문이네요’, ‘잠깐 생각해 볼게요’)에 기대지 않기, 처음에 쓴 말투를 유지하기, 실수하면 스스로 고치기(학생은 시험에서 그렇게 해도 ‘감점되지 않습니다.’). 40초를 모두 활용하세요.</p>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "간격을 가로지르는 질문",
  },
  {
    kicker: "시험 · 말하기", title: "말하기 영역", sub: "준비하고, 발표하고, 답하기",
    body: `
      <p class="lede">1영역 A부는 말하기이며 녹음됩니다. 모두 합쳐 약 15분입니다. 그림은 시간표를 보여 줍니다. 준비 ${M.SPEAK.prep}분(파랑), 발표 ${M.SPEAK.talk}, 그다음 ${M.SPEAK.answer * 60}초씩 네 번의 답변(빨강).</p>
      <table class="data">
        <tr><th>문항</th><th>비중</th><th>점수</th><th>시간</th></tr>
        <tr><td>Q1 프로젝트 발표</td><td>${M.SPEAK.share[0]}%</td><td>${M.SPEAK.points[0]}</td><td>준비 ${M.SPEAK.prep}분, 발표 ${M.SPEAK.talk}, 개인 프로젝트 참고 자료 지참</td></tr>
        <tr><td>Q2 프로젝트 질의응답</td><td>${M.SPEAK.share[1]}%</td><td>${M.SPEAK.points[1]}</td><td>질문 4개, 각각 두 번 들려줌, 답변당 ${M.SPEAK.answer * 60}초</td></tr>
      </table>
      <p>두 문항을 합치면 시험의 3분의 1이 넘는 비중입니다. 시간을 잘 쓰는 방법:</p>
      <ul>
        <li>3분의 준비 시간 동안 참고 자료에 세 가지 요인에 번호를 매기고, 각각에 관점의 예를 하나씩 고르세요.</li>
        <li>발표에서는 구조를 소리 내어 말하세요. ${zh('首先……其次……最后……总的来说……')}</li>
        <li>질의응답에서는 첫 문장이 답이고, 나머지는 이유와 예를 듭니다. 침묵은 작은 실수보다 더 큰 손해입니다.</li>
      </ul>`,
    cam: { target: [ST.speak, 0.6, 0], az: 0, el: 40, dist: 36 }, lit: 'clock', look: {}, scene: 'speak',
    fig: "준비하고, 발표하고, 답하기",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  years: { text: "한 줄 위에 담은 20년의 일상, 그 위로 솟은 몇 개의 표지.", facts: () => [['from', `${M.YEARS.from}`], ['to', `${M.YEARS.to}`]] },
  ...Object.fromEntries(M.EVENTS.map((e, i) => [`e${i}`, { text: `${e.zh}: ${e.en}.`, facts: () => [['year', `${Math.floor(e.y)}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}: ${p.zh}(${pinyin(p.py)}).`, facts: () => [['here', p.eg]] }])),
  story: { text: "Atlas를 위해 쓴 짧은 이야기. 단서는 파랑이고, 이유를 말하지 않고 단서에 답하는 마지막 문장은 빨강입니다.", facts: () => [['clues', `sentences ${M.STORY.clue.map(i => i + 1).join(', ')}`], ['implied', M.STORY.meaning]] },
  mail: { text: "Atlas를 위해 쓴 이메일: 정중한 거절. 전환점은 빨강, 그 주변의 완곡한 표현은 파랑입니다.", facts: () => [["정답", `sentence ${M.MAIL.turn + 1}`]] },
  chart: { text: `${M.SURVEY.n}명의 학생을 대상으로 한 설문 조사(가상): 방과 후에 가장 자주 하는 일.`, facts: () => M.SURVEY.rows.map(([z, en, v]) => [en, `${v}%`]) },
  key: { text: "보고와 전문가가 모두 향하는 항목: 운동.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "음성 자료: 기자와 학생, Atlas를 위해 작성.", facts: () => [['lines', `${M.REPORT.length}`]] },
  cook: { text: "녹음된 요리 수업(Atlas를 위해 작성): 지시 사항.", facts: () => [['eggs', `${M.GUIDE.eggs}`]] },
  steps: { text: "선생님이 알려 주는 단계를 순서대로 나열한 것.", facts: s => { const g = M.guideU(M.U(s, 'guide')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['step', k < 0 ? "아직 없음" : `${k + 1}: ${M.GUIDE.steps[k][1]}`]]; } },
  square: { text: "광장무: 저녁에 공공 광장에서 음악에 맞춰 춤추는 무리.", facts: () => [['dancers', `${M.DANCE.rows * M.DANCE.cols}`]] },
  music: { text: "확성기: 음악이 발표의 쟁점인 문제입니다.", facts: () => [['response', "시간과 음량 제한, 헤드폰을 끼고 춤추기"]] },
  neighbors: { text: "저녁에 조용하길 바라는 이웃들: 발표의 다른 쪽 입장.", facts: () => [['complaint', "음악이 너무 시끄럽다"]] },
  ...Object.fromEntries(M.ASPECT.map(a => [a.key, { text: `${a.p} (${pinyin(a.py)}): ${a.name}.`, facts: () => a.eg.map((e, i) => [e, a.en[i]]) }])),
  compare: { text: "두 막대를 비교한 그림. 형태: 더 많음은 比, 더 적음은 没有……那么, 같음은 跟……一样.", facts: s => { const c = M.COMPARE[M.turn(s, 'compare', M.COMPARE.length).k]; return [['now', c.zh], ['form', c.form]]; } },
  de: { text: "동사 + 得 + 설명: 얼마나 잘, 얼마나 빨리, 얼마나 많이.", facts: s => { const d = M.DE[M.turn(s, 'de', M.DE.length).k]; return [['now', d.w.join('')], ['meaning', d.en]]; } },
  people: { text: "대화 상대(녹음)와 나. 각 질문은 두 번 들리고, 40초 동안 답한다.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "네 가지 질문은 미리 볼 수 없습니다. 그중 하나는 비교를 요구합니다.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  clock: { text: "분 단위 시계 위의 말하기 영역.", facts: () => [['prepare', `${M.SPEAK.prep} min`], ['present', `${M.SPEAK.talk} min`], ['answers', `4 × ${M.SPEAK.answer * 60} s`]] },
};
