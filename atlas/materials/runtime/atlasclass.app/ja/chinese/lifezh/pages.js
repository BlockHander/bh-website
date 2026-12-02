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
import { listen } from '/ja/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "聞く") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const pct = M.SURVEY.rows.map(([z, en, v]) => row(zh(z), en, `${v}%`)).join('');
const A = Object.fromEntries(M.ASPECT.map(a => [a.key, a]));
const aspectRows = a => `<table class="data">${a.eg.map((e, i) => row(zh(e), a.en[i], one(e))).join('')}</table>`;
const strip = z => ({ target: [ST.aspect, 0.6, z], az: 0, el: 48, dist: 22 });

export const PAGES = [
  {
    kicker: "第5章", title: "現代の生活", sub: "日々の暮らしはどう変わり、何が変わらなかったか",
    body: `
      <p class="lede">Unit 5 is about life now: school and work, food and health, sport, media, travel. Its interpretive skills are the hardest on the exam: drawing conclusions and inferring what a source only implies.</p>
      <p>The CED asks three questions of the unit:</p>
      <ul>${M.EQ.map(q => `<li>${zh(q)}</li>`).join('')}</ul>
      <p>(How has contemporary life changed in the last twenty years? What impact do cultural values and traditions have on it? What influences how people see what matters?)</p>
      <p>The figure lays the last twenty years on a strip and raises a few markers from them: ${M.EVENTS.map(e => `${zh(e.zh)}, ${e.en}`).join('; ')}. Each one changed daily life: how people pay, talk, travel and watch.</p>
      <p>This is also the unit where the Project Presentation and the Project Q&A come together, and where the grammar of telling what happened (了, 过, 着) and of comparing (比) does most of its work.</p>`,
    cam: { target: [ST.years, 1.6, 0.5], az: -6, el: 26, dist: 58 }, lit: 'e0', look: {}, scene: 'years',
    fig: "帯の上の20年",
  },
  {
    kicker: '5.1 · cultural products, practices, perspectives', title: "高考", sub: "国じゅうが備える試験",
    body: `
      <p class="lede">${zh('高考', 'gao1kao3')}、全国統一大学入試は、毎年${M.GAOKAO.day}に始まり、近年は受験者が一千万人を超えています。</p>
      <p>図は、CEDのやり方でそれを組み立てます：</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b>: ${zh(p.zh, p.py)}, ${p.eg}.</li>`).join('')}</ul>
      <p>試験（青）が産物です。実践は、その周りに育つものです。受験生の最終学年（${zh('高三')}）が復習に充てられ、街が試験会場の近くの通りを静かにし、運転手が送迎を申し出ます。その下（赤）には、両方を説明する視点があります。${zh('重视教育')}、教育はよりよい暮らしへの道で、生徒にとってだけでなく家族にとってもそうです。</p>
      <p>優れた発表やQ&amp;Aの答えは、そのつながりをはっきり示します。「生徒は一生懸命勉強する」は描写で、「家族が教育を子どもの未来と見るので、生徒は丸1年をそれに充てる」は説明です。文化理解の項目が評価するのは、後者です。</p>
      <p>この文脈のことば：${zh('考试', 'kao3shi4')}（試験）、${zh('成绩', 'cheng2ji4')}（成績）、${zh('压力', 'ya1li4')}（プレッシャー）、${zh('复习', 'fu4xi2')}（復習）、${zh('考上大学', "kao3shang4 da4xue2")}（大学に入る）。</p>
    `,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 34, dist: 36 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "視点の上に立つ試験",
  },
  {
    kicker: '5.2 · literary text', title: "語られないことを読む", sub: "理由を決して言わない物語",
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
    fig: "手がかりと、それが暗示するもの",
  },
  {
    kicker: '5.3 · correspondence', title: "丁寧な「いいえ」", sub: "メールが意味しているが言わないこと",
    body: `
      <p class="lede">手紙類は、やんわりと「いいえ」を言うことがよくあります。CEDは、生徒が手紙類を追いにくいと指摘しています。ひとまとまりずつ読むと役立ち、転換がどこに来るかを知っていることも役立ちます。</p>
      <p>Atlas用に書き下ろしたメール。会社の担当者から、夏のインターンに応募した生徒へ：</p>
      ${both([`发件人：${M.MAIL.from}`, `收件人：${M.MAIL.to}`, `邮件主题：${M.MAIL.subject}`])}
      ${passage([`${M.MAIL.to}同学：`, ...M.MAIL.lines, M.MAIL.from])}
      <p>答えは${M.MAIL.turn + 1}文目（赤）にあります：${zh(M.MAIL.lines[M.MAIL.turn])} 今年の枠はいっぱいです。その周り（青）はすべてそれをやわらげています。先にほめ、後に約束します。</p>
      <ul>
        <li>${zh('不过', 'bu2guo4')}、${zh('可是', 'ke3shi4')}、${zh('但是', 'dan4shi4')}：転換は、たいていこのどれかの後に来ます。</li>
        <li>${zh('有机会的话', "you3 ji1hui4 de5hua4")}（機会があれば）は丁寧な言い方で、約束ではありません。推論できるのは、リー・ミンは今年の枠を期待すべきでないということです。</li>
        <li>「リー・ミンの応募について最も正しいと考えられるのはどれか」のような問いは、丁寧さではなく、意味を求めています。</li>
      </ul>
    `,
    cam: { target: [ST.mail, 2.2, 0], az: 8, el: 8, dist: 20 }, lit: 'mail', look: {}, scene: 'mail',
    fig: "転換と、その前後のやわらげ",
  },
  {
    kicker: '5.4 · audio and chart', title: "結論を導く", sub: "アンケートとレポートを合わせて読む",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set the last questions want something neither source says alone.</p>
      <p>The chart (${M.SURVEY.place}):</p>
      <table class="data"><tr><th>${zh(M.SURVEY.title)}</th><th></th><th>%</th></tr>${pct}</table>
      <p>The report (written for Atlas):</p>
      ${say(M.REPORT, "レポートを聞く", 'report')}
      <p>The chart gives the numbers: tutoring ${M.SURVEY.rows[0][2]}%, sports ${M.SURVEY.rows[M.CHART_KEY][2]}% (red). The report gives the reason (${zh('妈妈说高考最重要')}) and the expert’s advice (${zh('每天应该至少运动一个小时')}). Together they support a conclusion: exam pressure leaves students little time for exercise, though exercise could help their studies too.</p>
      <p>A conclusion is right when both sources back it and it claims no more than they do. ‘Students in Hangzhou do not like sports’ goes too far: the student wants to play basketball.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "両方の資料が注目する棒",
  },
  {
    kicker: '5.5 · instructional guidance', title: "指示に従う", sub: "録音された料理教室",
    body: `
      <p class="lede">指示・案内では、1、2回しか聞けない手順に従うことが求められます。順序を表す言葉に耳を澄ませましょう。</p>
      <p>ほぼどの家庭でも作る料理 ${zh('西红柿炒鸡蛋', "xi1hong2shi4 chao3 ji1dan4")}（トマトと卵の炒め物）について、料理の先生が録音したレッスン（Atlas 用に作成）：</p>
      ${say(M.GUIDE.script, "レッスンを聞く", 'announcement')}
      <ol>${M.GUIDE.steps.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
      <p>構造は、各手順を示す言葉に表れています。${zh('第一步', "di4yi1 bu4")}、${zh('第二步', "di4er4 bu4")}、${zh('先', 'xian1')}、${zh('再', 'zai4')}、${zh('最后', 'zui4hou4')}、そして ${zh('以后', 'yi3hou4')}（〜のあと）と ${zh('就', 'jiu4')}（それから、すぐに）：${zh('鸡蛋熟了就盛出来')}、卵は火が通ったらすぐ取り出します。</p>
      <p>問題で聞かれるのは、何が先か、何を入れるか（卵に塩、最後に砂糖）、いくつか（卵 ${M.GUIDE.eggs} 個）、そしてなぜその手順をするのか（最後に卵を戻すと、ふんわりしたままになる）です。</p>`,
    cam: { target: [ST.guide - 1.6, 1, 0.4], az: -8, el: 40, dist: 24 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "手順を、順に",
  },
  {
    kicker: '5.6 · presentation', title: "プレゼンテーション", sub: "広場ダンス、その二つの面",
    body: `
      <p class="lede">プレゼンテーションの聞き取り課題は、構造のある短い話です。話題、論点、たいていは二つの側面、そして最後に話し手自身の見方が来ます。</p>
      <p>ある生徒のプレゼンテーション（Atlas 用に作成）。テーマは ${zh('广场舞', 'guang3chang3wu3')}、つまり中国の都市で夕方によく見かける、広場や公園で音楽に合わせてグループで踊る習慣です。</p>
      ${say(M.DANCE.script, "プレゼンテーションを聞く", 'lecture')}
      <p>構造を聞き取りましょう。それは何か。人はなぜするのか（${zh('不但能锻炼身体，而且能交朋友')}）。問題点（音楽は図の赤、近所の人は青）。対応（時間と音量の取り決め、ヘッドホンで踊る）。話し手の見方（${zh('我觉得')}…）。</p>
      <p>結論は、習慣と見方を結びつけます。高齢者は健康と地域の暮らしを大切にしている、というものです。プレゼンテーションの問題では、主旨、細部、反対の見方、話し手の結論が問われます。</p>`,
    cam: { target: [ST.dance + 1.5, 1.2, -0.5], az: -12, el: 34, dist: 40 }, lit: 'music', look: {}, scene: 'dance',
    fig: "踊る人、音楽、近所の人",
  },
  {
    kicker: '5.7 · aspect 了', title: "了：完了、または変化", sub: "何が起きたか、何が新しいか",
    body: `
      <p class="lede">中国語の動詞は時制で形を変えません。助詞が、動作が時間の中でどうあるかを表し、了はその最初の例です。動作は完了し（赤い点）、その結果が続いています（青）。</p>
      ${aspectRows(A.le)}
      <ul>
        <li>動詞の後ろの了は、完了した動作を表します：${zh('我吃了饺子')}。これは「過去形」ではありません。${zh('明天我下了课就去')}（明日、授業が終わったら行く）は未来です。</li>
        <li>文末の了は、変化、新しい状況を表します：${zh('下雨了')}（雨が降り出した）、${zh('我十七岁了')}（私はもう17歳だ）。</li>
        <li>否定では了を取り、没を使います：${zh('我没吃饺子')}。</li>
      </ul>
      <p>物語の語りでは、了が出来事を前へ進めます：${zh('他跑了过去，拿起了手机')}。ただし、過去の動詞すべてに付くわけではありません。習慣や状態には付きません（${zh('小时候我常常去奶奶家')}）。</p>`,
    cam: strip(-6), lit: 'le', look: {}, scene: 'aspect',
    fig: "完了して、今も真",
  },
  {
    kicker: '5.8 · aspect 过', title: "过：かつて一度", sub: "過去のどこかにある経験",
    body: `
      <p class="lede">过は、そのことが今より前に少なくとも一度あったことを表します。いつかは問題ではなく、あったことが大事です。図では、点（赤）が過去の区間（青）のどこかにあります。</p>
      ${aspectRows(A.guo)}
      <ul>
        <li>${zh('我去过北京')}：北京に行ったことがある（知っている）。${zh('我去了北京')}：北京に行った（旅行の話をしている）。</li>
        <li>否定は ${zh('没（有）……过')}：${zh('我没吃过臭豆腐', "wo3 mei2 chi1guo5 chou4dou4fu5")}、臭豆腐を食べたことがない。</li>
        <li>疑問文：${zh('你去过中国吗？')} または ${zh('你去过中国没有？')}</li>
      </ul>
      <p>过は、プロジェクトの質疑応答での比較や経験の質問の助詞です。${zh('你吃过……吗？')}（〜を食べたことがありますか）には、过で答えます：${zh('我吃过一次，可是……')}</p>`,
    cam: strip(0), lit: 'guo', look: {}, scene: 'aspect',
    fig: "かつて、今より前のいつか",
  },
  {
    kicker: '5.9 · aspect 着', title: "着：続いている", sub: "今のあたりで続いている状態",
    body: `
<p class="lede">着は、ある状態が続いていることを表します。ドアが開いている、彼女がチャイナドレスを着ている、など。図では、今にかかる区間（赤）として描かれます。台湾では ${zh('著')} と書くため、この本の繁体字の文では ${zh('着')} が「著」になっています。</p>
${aspectRows(A.zhe)}
<ul>
<li>着は物事のありさまを、しばしば情景として描きます：${zh('墙上挂着一幅画')}（壁に絵がかかっている）。</li>
<li>二つ目の動作の様態も表します：${zh('他笑着说')}（彼は笑いながら言った）、${zh('走着去')}（歩いて行く）。</li>
<li>着は状態、在は進行中の動作です。${zh('她在穿衣服')}：彼女は服を着ているところだ。${zh('她穿着旗袍')}：彼女はチャイナドレスを着ている。</li>
</ul>
<p>物語では、着が背景を描き、了が出来事を進めます：${zh('外面下着雨，他打开了门。')} 外は雨が降っていた。彼はドアを開けた。</p>`,
    cam: strip(6), lit: 'zhe', look: {}, scene: 'aspect',
    fig: "今のあたりで続く状態",
  },
  {
    kicker: '5.10 · comparing', title: "比較をする", sub: "比, 没有……那么, 跟……一样",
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
    fig: "一方を他方と比べる",
  },
  {
    kicker: '5.11 · the complement of degree', title: "どれくらい上手に、どれくらい速く", sub: "動詞 + 得 + 描写",
    body: `
<p class="lede">誰かがあることをどれくらい上手に、どれくらい速くするかを言うには、中国語では描写を動詞の後ろに置き、${zh('得', 'de5')}（赤）でつなぎます。この描写（青）が補語です。</p>
<table class="data">${M.DE.map(d => row(zh(d.w.join('')), pinyin(d.py), d.en)).join('')}</table>
<ul>
<li>目的語があるときは、動詞を2回言うか、目的語を前に出します：${zh('他说中文说得很流利')}、または ${zh('他中文说得很流利')}。</li>
<li>否定は得の後ろに置きます：${zh('我跑得不快')}であって、${zh('我不跑得快')}ではありません。</li>
<li>ほめるときや、出来ばえを述べるときに使います：${zh('她唱得非常好')}；${zh('你中文说得真好！')}</li>
</ul>
<p>発音が同じで書き分ける助詞が三つあります。名詞の前の ${zh('的')}（${zh('我的书')}）、動詞の前の ${zh('地')}（${zh('慢慢地走')}）、動詞の後ろの ${zh('得')}（${zh('走得慢')}）。作文課題の言語コントロールの評価項目では、この書き分け（正書法）が数えられます。</p>`,
    cam: { target: [ST.de, 0.6, 0.4], az: 0, el: 42, dist: 26 }, lit: 'de', look: {}, scene: 'de',
    fig: "動詞、得、そしてどんなふうに",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "プロジェクトの質疑応答に上手に答える", sub: "九点満点、答えは四つ、各四十秒",
    body: `
<p class="lede">質疑応答は4つの評価項目で採点されます：${M.QA.rows.map(([r, p]) => `${r.toLowerCase()} (${p})`).join(', ')}、合計 ${M.QA.points} 点です。</p>
<p>中国の都市の食と健康についてのプレゼンテーションのあとの練習セット：</p>
${say(M.QA.intro, "聞く：自己紹介", 'prompt')}
<ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `問い${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
<p>質問3（比較）への満点の答え：</p>
${say(M.QA.model, "聞く：模範解答", 'prompt')}
${both([M.QA.model[0][1]])}
<p>最初の言葉（${zh('跟我们社区比')}）でまず答え、調べた内容から例（${zh('夏天喝绿豆汤')}）を挙げ、${zh('更')} と ${zh('很少')} で比較し、見方（${zh('把健康看成是日常生活的一部分')}）で締めくくっています。</p>
<p>この課題についての CED の注意：それぞれの質問にすべて答える。毎回「いい質問ですね」「少し考えさせてください」のような決まり文句に頼らない。最初の言葉遣い（レジスター）を保つ。言い間違えたら自分で直す。直しても生徒は「試験で減点されません」。40秒を使い切りましょう。</p>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "溝をまたぐ質問",
  },
  {
    kicker: "試験 · スピーキング", title: "スピーキングのセクション", sub: "準備して、発表して、答える",
    body: `
<p class="lede">セクション I のパート A は話して録音する形式で、全部で約15分です。図は時計を動かします。準備 ${M.SPEAK.prep} 分（青）、発表 ${M.SPEAK.talk}、そのあと ${M.SPEAK.answer * 60} 秒ずつの答えが4つ（赤）です。</p>
<table class="data">
<tr><th>問題</th><th>配点の割合</th><th>点</th><th>時間</th></tr>
<tr><td>Q1 プロジェクトの発表</td><td>${M.SPEAK.share[0]}%</td><td>${M.SPEAK.points[0]}</td><td>準備 ${M.SPEAK.prep} 分、発表 ${M.SPEAK.talk}、個人用プロジェクト参考メモ（Personalized Project Reference）を使用</td></tr>
<tr><td>Q2 プロジェクトの質疑応答</td><td>${M.SPEAK.share[1]}%</td><td>${M.SPEAK.points[1]}</td><td>質問4つ、各2回放送、答えは1つにつき ${M.SPEAK.answer * 60} 秒</td></tr>
</table>
<p>この二つを合わせると、試験の3分の1以上を占めます。時間をうまく使うには：</p>
<ul>
<li>3分の準備時間に、参考メモの三つの要因に番号を振り、それぞれに見方の例を一つ選びます。</li>
<li>発表では、構造を声に出して言います：${zh('首先……其次……最后……总的来说……')}</li>
<li>質疑応答では、最初の一文で答え、残りで理由と例を述べます。沈黙は、小さな誤りよりも失点が大きくなります。</li>
</ul>`,
    cam: { target: [ST.speak, 0.6, 0], az: 0, el: 40, dist: 36 }, lit: 'clock', look: {}, scene: 'speak',
    fig: "準備して、発表して、答える",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  years: { text: "20年分の日常を一本の帯にして、そこから少しの目印を持ち上げた。", facts: () => [['from', `${M.YEARS.from}`], ['to', `${M.YEARS.to}`]] },
  ...Object.fromEntries(M.EVENTS.map((e, i) => [`e${i}`, { text: `${e.zh}: ${e.en}.`, facts: () => [['year', `${Math.floor(e.y)}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}：${p.zh}（${pinyin(p.py)}）。`, facts: () => [['here', p.eg]] }])),
  story: { text: "Atlas 用に書いた短い物語。手がかりは青、最後の一文は赤で、理由を言わずに手がかりに答えている。", facts: () => [['clues', `sentences ${M.STORY.clue.map(i => i + 1).join(', ')}`], ['implied', M.STORY.meaning]] },
  mail: { text: "Atlas 用に書いたメール：丁寧な断り。転換は赤、その前後のやわらげは青。", facts: () => [["答え", `sentence ${M.MAIL.turn + 1}`]] },
  chart: { text: `${M.SURVEY.n} 人の生徒へのアンケート（仮の数値）：放課後に最もよくすること。`, facts: () => M.SURVEY.rows.map(([z, en, v]) => [en, `${v}%`]) },
  key: { text: "レポートと専門家が注目する項目：スポーツ。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "音声資料：記者と生徒、Atlas 用に作成。", facts: () => [['lines', `${M.REPORT.length}`]] },
  cook: { text: "録音された料理教室（Atlas 用に作成）：指示・案内。", facts: () => [['eggs', `${M.GUIDE.eggs}`]] },
  steps: { text: "先生が示す手順を、順番に並べたもの。", facts: s => { const g = M.guideU(M.U(s, 'guide')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['step', k < 0 ? "まだなし" : `${k + 1}: ${M.GUIDE.steps[k][1]}`]]; } },
  square: { text: "広場ダンス：夕方、公共の広場で音楽に合わせてグループで踊ること。", facts: () => [['dancers', `${M.DANCE.rows * M.DANCE.cols}`]] },
  music: { text: "拡声器：音楽が、プレゼンテーションの焦点となる問題。", facts: () => [['response', "時間と音量の取り決め；ヘッドホンで踊る"]] },
  neighbors: { text: "夕方に静けさを求める近所の人：プレゼンテーションのもう一つの側面。", facts: () => [['complaint', "音楽がうるさすぎる"]] },
  ...Object.fromEntries(M.ASPECT.map(a => [a.key, { text: `${a.p} (${pinyin(a.py)}): ${a.name}.`, facts: () => a.eg.map((e, i) => [e, a.en[i]]) }])),
  compare: { text: "二本の棒の比較。形：多いは 比、少ないは 没有……那么、同じは 跟……一样。", facts: s => { const c = M.COMPARE[M.turn(s, 'compare', M.COMPARE.length).k]; return [['now', c.zh], ['form', c.form]]; } },
  de: { text: "動詞 + 得 + 描写：どれくらい上手に、速く、多く。", facts: s => { const d = M.DE[M.turn(s, 'de', M.DE.length).k]; return [['now', d.w.join('')], ['meaning', d.en]]; } },
  people: { text: "対話の相手（録音）とあなた。各質問は2回聞き、40秒で答える。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "事前には見られない4つの質問。そのうち一つは比較を求める。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  clock: { text: "分で区切ったスピーキングセクションの時計。", facts: () => [['prepare', `${M.SPEAK.prep} min`], ['present', `${M.SPEAK.talk} min`], ['answers', `4 × ${M.SPEAK.answer * 60} s`]] },
};
