// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the email, the scripts) is written for Atlas, set inside
// lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves it alone, and
// voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's wording (effective
// Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage, both } from '../hant.js';
import { listen } from '/ja/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "聞く") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const pct = M.SURVEY.rows.map(([z, en, v]) => row(zh(z), en, `${v}%`)).join('');
const letter = [`发件人：${M.LETTER.from}`, `收件人：${M.LETTER.to}`, `邮件主题：${M.LETTER.subject}`];

export const PAGES = [
  {
    kicker: "第1章", title: "家族と地域社会", sub: "中国語が話される場所と、この科目の進め方",
    body: `
      <p class="lede">AP中国語は標準中国語（Mandarin）の科目です。読んだり聞いたりして理解し、実際の場所での実際の暮らしについて、自分の考えが伝わるように話します。</p>
      <p>標準中国語には3つの呼び名があり、図はそれぞれが使われる場所を光らせます。中国本土では${zh('普通话', 'Pu3tong1hua4')}、「共通の話しことば」。台湾では${zh('国语', 'Guo2yu3')}、「国の言語」。シンガポールでは4つの公用語の1つで、${zh('华语', 'Hua2yu3')}です。マレーシア（青）では、大きな華人社会とその学校の言語ですが、公用語ではありません。</p>
      <p><b>2つの字体。</b>中国本土は${M.SCRIPTS.simplified}年から多くの漢字を簡略化し、シンガポールとマレーシアは簡体字を使います。台湾、香港、マカオは繁体字で書きます。試験はすべての本文を両方の字体で示し、どちらで書いてもかまいません。この本では、中国語の本文はすべて簡体字で書き、繁体字の形をその隣に置き（本文の下で開きます）、${M.SCRIPTS.pinyin}年に採用されたローマ字表記のピンインも、役に立つところに添えます：${zh('汉字', 'han4zi4')}（漢字）。</p>
      <p>カレッジボードは、この科目を3つの<b>コミュニケーションのモード</b>の上に組み立てています。</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>6つの単元は文法の章ではなくテーマです。${M.UNITS.join(', ')}。CEDはこの科目が「コミュニケーションを犠牲にして文法の正確さを強調しすぎないようにしている」と述べているので、文法は課題が必要とするところで、ここに出てきます。</p>
      <p>単元1の問い：${zh('在讲中文的社会里，家庭是由什么构成的？')}（中国語を話す社会で、家族とは何か）、そして家族とコミュニティは今日の世界をどう経験するか。</p>
    `,
    cam: { target: [ST.map + 2, 0, 2], az: 0, el: 64, dist: 92 }, lit: 'p0', look: {}, scene: 'map',
    fig: "標準中国語が話される場所",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "産物、実践、視点", sub: "人が作るもの、すること、そしてその理由",
    body: `
      <p class="lede">試験の文化についての問いは、すべてCEDが正確に定義した3つのことばに行き着きます。</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b>（${zh(p.zh)}）：${p.def}。</li>`).join('')}</ul>
      <p>図は、春節の前夜の夕食、${zh('年夜饭', 'nian2ye4fan4')}という1つの例を組み立てます。<b>産物</b>はその料理（青）です。餃子、${zh('饺子', 'jiao3zi5')}、そして魚の丸ごと、${zh('鱼', 'yu2')}。${zh('鱼', 'yu2')}は${zh('余', 'yu2')}（余り）と同じ響きで、新年の願いは${zh('年年有余', "nian2nian2 you3 yu2")}、毎年何かが余りますように、だからです。<b>実践</b>はそのために帰省することです。人々は1つの円卓につくために国中を横切り、春節の前の数週間の移動には名前があります、${zh('春运', 'chun1yun4')}。この両方の下にあるのが<b>視点</b>（赤）：${zh('团圆', 'tuan2yuan2')}、年の変わり目に家族は一緒に、欠けることなくいるべきだという信念です。円卓さえ、それを語っています。${zh('圆', 'yuan2')}は、丸いと、完全なという意味です。</p>
      <p>視点は、ほかの2つが立つ地面として描かれています。採点ガイドラインがそう使うからです。プロジェクト・プレゼンテーションで文化理解の最高点を得るには、「文化的な視点と文化的な産物・実践との関係」を示す例が必要です。餃子の名前を挙げるだけでは得点はわずかです。家族が何日もかけて移動するのは、${zh('团圆')}が大切だからだと説明すれば、点になります。</p>
    `,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 34, dist: 36 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "視点の上に立つ実践",
  },
  {
    kicker: '1.2 · the main idea', title: "主旨をつかむ読み方", sub: "メール：何のためのものか",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose. Correspondence (emails, letters, notes) is one of the reading task types, and Unit 1 practices it.</p>
      <p>Read this email, written for Atlas (the people are hypothetical):</p>
      ${both(letter)}
      ${passage([`${M.LETTER.to}：`, '你好！', ...M.LETTER.lines, M.LETTER.from])}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene (Grandma’s eightieth birthday); sentence ${M.LETTER.main + 1}, lit red in the figure, says what the email is for: ${zh(M.LETTER.lines[M.LETTER.main])} (I’d like to invite you to come too, because Grandma has long wanted to meet my American friend.) The rest is what David needs to accept.</p>
      <p>Habits for main-idea and purpose questions (on the exam they are in English: ‘Why did Xiaoyu send the email?’):</p>
      <ul>
        <li>Read the subject line (${zh('邮件主题')}) and the first and last lines first. The last line here (${zh('请在星期四以前告诉我')}: please tell me before Thursday) confirms it is an invitation.</li>
        <li>A choice that is true of one sentence is a detail, not the purpose.</li>
        <li>Know the purpose words: ${zh('邀请', 'yao1qing3')} (invite), ${zh('通知', 'tong1zhi1')} (notify), ${zh('感谢', 'gan3xie4')} (thank), ${zh('道歉', 'dao4qian4')} (apologize), ${zh('建议', 'jian4yi4')} (suggest).</li>
      </ul>`,
    cam: { target: [ST.read, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'letter', look: {}, scene: 'read',
    fig: "メールが目的とする文",
  },
  {
    kicker: '1.3 · supporting details', title: "裏づけとなる細部", sub: "設問が求める事実を探す",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: everything David needs. The questions are in English, so the work is finding the Chinese that answers them:</p>
      <ul>
        <li>Who is making the dumplings? ${zh('我妈妈和婶婶')}: her mother and her aunt (${zh('婶婶', 'shen3shen5')}, the wife of her father’s younger brother).</li>
        <li>What will Xiaoyu bring? ${zh('我负责去买蛋糕')}: she is in charge of buying the cake.</li>
        <li>Why noodles? ${zh('长寿面', 'chang2shou4mian4')}, ‘long-life noodles’, are eaten on birthdays, and the wish goes with them: ${zh('祝奶奶健康长寿')}, may Grandma have health and a long life.</li>
        <li>How does he get there? Line 2 of the subway, to People’s Park station: ${zh('坐二号线到人民公园站')}.</li>
      </ul>
      <p>Expect the paraphrase: a choice that says ‘her relatives will cook’ matches ${zh('妈妈和婶婶……包饺子')} without one shared word. And watch numbers: ${zh('十几个人')} is ‘a dozen or more’, not ten.</p>
      <p>Words worth knowing from this email: ${zh('过生日', "guo4 sheng1ri5")} (celebrate a birthday), ${zh('一共', 'yi2gong4')} (in all), ${zh('负责', 'fu4ze2')} (be in charge of), ${zh('离……不远', "li2 … bu4 yuan3")} (not far from).</p>`,
    cam: { target: [ST.read, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'letter', look: {}, scene: 'read',
    fig: "設問に答える細部",
  },
  {
    kicker: '1.4 · instructional guidance', title: "指示の案内", sub: "録音された案内：何を、どの順にするか",
    body: `
      <p class="lede">指示の案内は聞き取りの出題形式です。録音された放送や指示で、CEDの例にある図書館の歓迎案内（開館時間、カードをもらう場所、各階にあるもの）のようなものです。</p>
      <p>住民センターのこの案内を聞きましょう（Atlas用に書き下ろし）：</p>
      ${say(M.GUIDE.script, "案内を聞く", 'announcement')}
      <p>目的が最初に来ます。地域のすべての家族のための中秋の夕べです（${zh('中秋晚会')}）。次に手順が順に並び、図はそれを1つずつ並べます（赤が、いま述べられている手順です）：</p>
      <ol>${M.GUIDE.steps.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
      <p>指示についての設問は、目的、対象（${zh('各位居民')}：すべての住民）、手順の1つ（いつ払うか、いくらか：1家族${M.GUIDE.fee}元）、そして提供されるもの（${zh('月饼和水果由社区准备')}：センターが月餅と果物を用意する）を問います。順序のことばが構造を担います。${zh('先', 'xian1')}（まず）、${zh('然后', 'ran2hou4')}（それから）、${zh('以前', 'yi3qian2')}（前に）、${zh('以后', 'yi3hou4')}（後に）。</p>
      <p>この出題形式についてのCEDの助言：出てきそうな語彙を前もって予想しておくこと。行事の案内なら、時間、場所、費用、持ち物が出てきます。</p>
    `,
    cam: { target: [ST.guide - 1.6, 1, 0.4], az: -8, el: 40, dist: 24 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "手順を、順に",
  },
  {
    kicker: '1.5 · audio and chart', title: "音声と図表", sub: "調査が隣にあるラジオのレポート",
    body: `
      <p class="lede">音声と図表は聞き取りの出題形式です。図表を読み、同じ話題の音声を聞いて、設問はそれぞれと、両方を合わせたものについて尋ねます。</p>
      <p>図表（${M.SURVEY.place}）：</p>
      <table class="data"><tr><th>${zh(M.SURVEY.title)}</th><th></th><th>%</th></tr>${pct}</table>
      <p>次はレポートで、記者と父親が出ます（Atlas用に書き下ろし）：</p>
      ${say(M.REPORT, "レポートを聞く", 'report')}
      <p>音声が図表をどう扱うかに注目しましょう。${M.SURVEY.rows[0][2]}%を、${zh('三分之二以上', "san1 fen1 zhi1 er4 yi3shang4")}（3分の2以上）ということばにし、低い棒（図では赤）を取り出します。地域の活動、${zh('不到五分之一')}（5分の1未満：${M.SURVEY.rows[M.CHART_KEY][2]}%）です。そして父親が、図表には出せない理由を言います。${zh('平时上班太忙了')}。</p>
      <p>分数は、下から先に言います。${zh('三分之二')}は「3つの部分のうち2つ」です。CEDが難しいと挙げる図表のことばを覚えましょう。${zh('百分之', "bai3 fen1 zhi1")}（パーセント）、${zh('增加', 'zeng1jia1')}（増加）、${zh('减少', 'jian3shao3')}（減少）、${zh('将近', 'jiang1jin4')}（ほぼ）、${zh('以上', 'yi3shang4')}（超）。</p>
    `,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "レポートが語る棒",
  },
  {
    kicker: '1.6 · tones', title: "4つの声調", sub: "音の高さは、すべてのことばの一部",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. In Mandarin that starts with tone: the same syllable with a different pitch is a different word.</p>
      <p>The graph paper plots pitch (1 low, 5 high, the scale linguists use) against time, one syllable to a column. The figure traces each in red as it is said:</p>
      <table class="data">${M.MA.map(m => row(zh(m.zh), pinyin(m.py), m.en, m.tone ? `第${m.tone}声：${m.chao}` : "軽声：短く軽く", one(m.zh))).join('')}</table>
      <ul>
        <li><b>Tone 1</b> stays high and level, as if holding a note.</li>
        <li><b>Tone 2</b> rises, like a surprised ‘what?’.</li>
        <li><b>Tone 3</b> dips low and comes back up when said alone; inside a phrase it usually stays low.</li>
        <li><b>Tone 4</b> falls sharply from the top, like a firm ‘no!’.</li>
        <li>The <b>neutral tone</b> is short and unstressed, as in ${zh('吗')} and the second syllable of ${zh('妈妈', 'ma1ma5')}.</li>
      </ul>
      <p>Pinyin marks the tone over the vowel: ${pinyin("ma1 ma2 ma3 ma4 ma5")}. So ${zh('妈妈骂马吗？', "Ma1ma5 ma4 ma3 ma5")} is a whole question in one syllable: Is Mom scolding the horse? ${one('妈妈骂马吗？', "聞く")}</p>
      <p>On the speaking tasks, a wrong tone rarely stops a listener who has context, but many in a row do. The rubric’s delivery and fluency rows ask that you be understood without effort.</p>`,
    cam: { target: [ST.tones, 2.6, 0], az: 0, el: 6, dist: 30 }, lit: 'said', look: {}, scene: 'tones',
    fig: "時間に沿った音の高さ、1音節ずつ",
  },
  {
    kicker: '1.7 · tone changes', title: "声調が変わるとき", sub: "第3声が続くとき、不と一",
    body: `
      <p class="lede">Some syllables change tone because of the one after them. Dictionaries write the tone a syllable has alone; speakers say the changed one.</p>
      <p>In the figure the written tone of the first syllable is blue, and it bends into the tone that is said (red):</p>
      <table class="data">${M.SANDHI.map(e => row(zh(e.zh.join('')), `written ${pinyin(e.py.join(' '))}`, `said ${pinyin(e.said)}`, e.rule, one(e.zh.join('')))).join('')}</table>
      <ul>
        <li><b>Third tone + third tone</b>: the first becomes a second tone. ${zh('你好', "ni2 hao3")}, ${zh('很好', "hen2 hao3")}, ${zh('可以', 'ke2yi3')}.</li>
        <li><b>不</b> is ${pinyin('bu4')}, but before a fourth tone ${pinyin('bu2')}: ${zh('不对', "bu2 dui4")}, ${zh('不客气', "bu2 ke4qi5")}.</li>
        <li><b>一</b> is ${pinyin('yi1')} alone and in counting; before a fourth tone it is ${pinyin('yi2')} (${zh('一个', "yi2 ge4")}), before the others ${pinyin('yi4')} (${zh('一起', 'yi4qi3')}, ${zh('一天', "yi4 tian1")}).</li>
      </ul>
      <p>The changes are automatic for fluent speakers, so they are part of sounding natural (rate and intonation build on it). Practise them in the phrases you say most: ${zh('你好')}, ${zh('不是')}, ${zh('一起')}, ${zh('不客气')}.</p>`,
    cam: { target: [ST.sandhi, 2.7, 0], az: 0, el: 6, dist: 21 }, lit: 'spoken', look: {}, scene: 'sandhi',
    fig: "書かれ方と、言われ方が違う",
  },
  {
    kicker: '1.8 · family vocabulary', title: "家族を呼ぶ", sub: "どちら側か、そしてどちらが年上か",
    body: `
      <p class="lede">Use a variety of vocabulary. English has one word for grandmother, uncle or cousin; Chinese says which side of the family and, often, who is older.</p>
      <p>The figure walks a red line from ${zh('我')} (blue) to each relative in turn. Father’s side on the left, mother’s on the right:</p>
      <table class="data">${M.KIN.filter(t => t.key !== 'wo').map(t => row(zh(t.zh), pinyin(t.py), t.en)).join('')}${M.MORE.map(([z, py, en]) => row(zh(z), pinyin(py), en)).join('')}</table>
      <ul>
        <li>The mother’s side often carries ${zh('外', 'wai4')}, ‘outside’: ${zh('外公')}, ${zh('外婆')} (in the north also ${zh('姥爷')}, ${zh('姥姥')}). It is a trace of the old custom that a married woman joined her husband’s family.</li>
        <li>Cousins split the same way: ${zh('堂', 'tang2')} for a father’s brother’s children (who share the family name), ${zh('表', 'biao3')} for all other cousins.</li>
        <li>Order of birth is in the word: ${zh('哥哥')}, ${zh('弟弟')}, ${zh('姐姐')}, ${zh('妹妹')}.</li>
      </ul>
      <p>The precision is a perspective, not just vocabulary: who you are to someone (older, younger, which side) shapes how you address them. Children call adult friends of the family ${zh('叔叔')} and ${zh('阿姨')}, as if they were relatives.</p>`,
    cam: { target: [ST.kin, 1, 0.4], az: 0, el: 42, dist: 38 }, lit: 'walk', look: {}, scene: 'kin',
    fig: "我から各親族へ",
  },
  {
    kicker: '1.9 · measure words', title: "量詞", sub: "数詞は、名詞のすぐ前には来ない",
    body: `
      <p class="lede">Use a variety of grammatical structures. In Chinese a number needs a measure word between it and the noun: number (plain), measure word (red), noun (blue).</p>
      <table class="data">${M.MEASURE.map(m => row(zh(m.n + m.m + m.noun), pinyin(m.py), m.en, m.why)).join('')}</table>
      <p>The measure word sorts the noun by kind. ${zh('个')} is the general one, and safe when you are unsure, but the right specific one shows control (the rubric’s language-control rows read it that way):</p>
      <ul>
        <li>${zh('口')} counts the members of a household: ${zh('我家有五口人', "Wo3 jia1 you3 wu3 kou3 ren2")}. Counting people anywhere else takes ${zh('个')} or the polite ${zh('位')}.</li>
        <li>${zh('两', 'liang3')}, not ${zh('二')}, comes before a measure word: ${zh('两个人')}, never ${zh('二个人')}.</li>
        <li>The measure word also follows ${zh('这')}, ${zh('那')} and ${zh('几')}: ${zh('这本书')} (this book), ${zh('几口人？')} (how many people?).</li>
      </ul>
      <p>The same words turn up on the reading part in things to count: ${zh('一张票', "yi4 zhang1 piao4")} (a ticket), ${zh('一件衣服', "yi2 jian4 yi1fu5")} (a piece of clothing), ${zh('一辆车', "yi2 liang4 che1")} (a car), ${zh('一杯茶', "yi4 bei1 cha2")} (a cup of tea).</p>`,
    cam: { target: [ST.measure, 0.6, 0.4], az: 0, el: 42, dist: 22 }, lit: 'measure', look: {}, scene: 'measure',
    fig: "数詞、量詞、名詞",
  },
  {
    kicker: '1.10 · word order', title: "時と場所が先", sub: "動詞の前にすべてを置き、話題はそのすべての前に",
    body: `
      <p class="lede">English puts when and where after the verb; Chinese puts them before it. In the figure the tiles start in English order, then the time (red), place and company move in front of the verb (blue).</p>
      <p>${zh('我每天晚上在家跟奶奶吃饭。')} I eat dinner with Grandma at home every evening.</p>
      <p>The order is: subject, time, place, with whom (or how), verb, object. Two rules carry most sentences:</p>
      <ul>
        <li><b>Time before place</b>, both before the verb: ${zh('我们星期六在奶奶家过生日。')} We are celebrating at Grandma’s on Saturday.</li>
        <li><b>The topic first</b>: Chinese often names what it is talking about, then comments on it. ${zh(M.ORDER.topic.join('，') + '。')} Dumplings: I love eating them most. ${zh('这本书我看过。')} This book, I have read.</li>
      </ul>
      <p>Opinions follow the same pattern (expressing preferences and opinions): ${zh('我觉得', "wo3 jue2de5")} (I feel), ${zh('我认为', "wo3 ren4wei2")} (I think, more formal), ${zh('对我来说', "dui4 wo3 lai2shuo1")} (for me), ${zh('我最喜欢', "wo3 zui4 xi3huan5")} (I like … most). ${one('对我来说，过年最重要的是跟家人在一起。', "聞く：意見")}</p>`,
    cam: { target: [ST.order, 0.6, 0.6], az: 0, el: 46, dist: 38 }, lit: 'sentence', look: {}, scene: 'order',
    fig: "動詞は最後",
  },
  {
    kicker: '1.11 · circumlocution', title: "ことばが出てこないとき", sub: "中国語で説明する",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so describing is how you keep talking.</p>
      <p>In the figure a speaker telling a New Year story doesn’t know the word ${zh(M.GAP.missing, 'hong2bao1')}. A gap opens (red), and a description fills it (blue): ${zh(`${M.GAP.before.join('，')}${M.GAP.fill.join('')}。`)} (At New Year, Grandma gave me ${M.GAP.en}.)</p>
      <p>The pattern that works for almost anything is a description before ${zh('的')}, then a general noun:</p>
      <table class="data">${M.FRAMES.map(([z, en]) => row(zh(z), en)).join('')}</table>
      <p>${zh('一种用来包饺子的薄皮', "yi4 zhong3 yong4lai2 bao1 jiao3zi5 de5 bao2 pi2")}: a kind of thin wrapper used for wrapping dumplings. ${zh('跟蛋糕差不多，可是是中秋节吃的')}: about the same as a cake, but eaten at Mid-Autumn (a mooncake).</p>
      <p>The rubric rewards this: the strongest responses keep going in Chinese when they hit a gap, and the weakest switch to English. A clumsy Chinese description keeps you in the language; an English word drops you out of it.</p>`,
    cam: { target: [ST.circ, 0.6, 0.4], az: 0, el: 42, dist: 30 }, lit: 'circ', look: {}, scene: 'circ',
    fig: "ことばがあるはずの場所に説明",
  },
  {
    kicker: '1.12 · the Project Q&A', title: "プロジェクトQ&amp;A", sub: "4つの質問、それぞれ2回聞き、各40秒",
    body: `
      <p class="lede">The exam’s spoken interpersonal task: after your Project Presentation, a recorded interlocutor asks four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth 15% of the exam (${M.QA.points} points).</p>
      <p>A practice set, after a presentation on New Year reunions:</p>
      ${say(M.QA.intro, "聞く：自己紹介", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `問い${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a cultural comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer in your first sentence, reusing the question’s words: ${zh('我选择这个话题，是因为……')} (I chose this topic because…).</li>
        <li>Plan the comparison. Question 3 asks for one: ${zh('在我们社区……，可是在中国……')} (In our community…, but in China…).</li>
        <li>Fill the 40 seconds: four or five sentences, with a reason and an example.</li>
        <li>Correct yourself out loud when you hear a slip: ${zh('不对，我是说……', "bu2 dui4, wo3 shi4 shuo1")} (no, I mean…). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "溝をまたぐ質問",
  },
  {
    kicker: "試験 · 多肢選択", title: "多肢選択のしくみ", sub: "5問ずつ11組、英語で出される",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two Chinese sources and five questions about them. The questions and answer choices are in English; the sources come in both simplified and traditional characters.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, the audience, the speaker’s attitude, a word in context, and often an inference: ‘What is most likely true about…?’.</p>
      <p>Listening gets only a minute a question, so:</p>
      <ul>
        <li>Read the line that introduces each source: who is talking, where, and why.</li>
        <li>Preview the questions before the audio plays, so you listen for something.</li>
        <li>Answers follow the order of the source; the last question is usually about the whole, or how someone feels at the end.</li>
      </ul>`,
    cam: { target: [ST.sets, 1.6, 0.6], az: -10, el: 24, dist: 26 }, lit: 'five', look: {}, scene: 'sets',
    fig: "1つの資料、5つの問い",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "東アジアと東南アジア。標準中国語は中国、台湾、シンガポールの公用語で、東南アジア各地とその先にある大きな華人社会の言語です。", facts: () => [["公用語である国・地域", M.PLACES.filter(p => p.official).map(p => p.name).join(', ')]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.name}（${p.zh}）。ここでは標準中国語を${p.says}、${p.en}${p.official ? '' : "、ここでは公用語ではありません"}と呼びます。`, facts: () => [['characters', p.script], ['status', p.official ? 'official' : "コミュニティの言語"]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.zh}）：${p.def}。`, facts: () => [['here', p.eg]] }])),
  letter: { text: "Atlas用に書き下ろしたメール：招待。目的は1文目ではなく2文目で、残りはデイビッドが必要とする細部です。", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "目的と、その細部" : p.main > 0.5 && p.back < 0.5 ? "目的" : "まだなし"]]; } },
  notice: { text: "住民センターの録音された案内（Atlas用に書き下ろし）：指示の案内。目的を述べ、続いて手順を順に述べます。", facts: () => [['fee', `1家族${M.GUIDE.fee}元`]] },
  steps: { text: "案内が述べる手順を、述べられるとおりに並べたもの。", facts: s => { const g = M.guideU(M.U(s, 'guide')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['step', k < 0 ? "まだなし" : `${k + 1}: ${M.GUIDE.steps[k][1]}`]]; } },
  chart: { text: `${M.SURVEY.n}家族の調査（架空）：週末に家族とすること。複数回答が可能だったので、棒の合計は100%を超えます。`, facts: () => M.SURVEY.rows.map(([z, en, v]) => [en, `${v}%`]) },
  key: { text: "レポートが取り出す行：地域の活動で、参加する家族は5つに1つ未満です。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "音声資料：記者と父親。Atlas用に書き下ろし、標準中国語の音声。", facts: () => [['lines', `${M.REPORT.length}`]] },
  tones: { text: "音節 ma の4つの声調と軽声を、時間に沿った音の高さ（1が低、5が高）で示したもの。", facts: () => M.MA.map(m => [`${m.zh} ${pinyin(m.py)}`, m.tone ? `第${m.tone}声 · ${m.chao}` : 'neutral']) },
  said: { text: "いま言われている音節。声が動くにつれて音の高さがたどられる。", facts: s => { const m = M.MA[M.turn(s, 'tones', M.MA.length).k]; return [['now', `${m.zh} ${pinyin(m.py)}: ${m.en}`]]; } },
  sandhi: { text: "2つの音節。最初の音節の書かれた声調（青）は、実際に発音される声調ではない。", facts: s => { const e = M.SANDHI[M.sandhiU(M.U(s, 'sandhi')).k]; return [['written', pinyin(e.py.join(' '))], ['said', pinyin(e.said)]]; } },
  spoken: { text: "実際に発音される声調。", facts: s => { const e = M.SANDHI[M.sandhiU(M.U(s, 'sandhi')).k]; return [['rule', e.rule]]; } },
  family: { text: "3世代の家族：後ろに祖父母、次に両側におじのいる両親、そして子どもたち。左が父方。", facts: () => [['people', `${M.KIN.length}`]] },
  walk: { text: "我から1人の親族への関係を、話し手が呼ぶとおりに示したもの。", facts: s => { const t = M.KIN.find(x => x.key === M.WALK[M.turn(s, 'kin', M.WALK.length).k]); return [[t.zh, `${pinyin(t.py)}: ${t.en}`]]; } },
  measure: { text: "数詞、量詞、名詞。量詞（赤）は名詞（青）を種類で分けます。", facts: s => { const m = M.MEASURE[M.turn(s, 'measure', M.MEASURE.length).k]; return [['now', `${m.n}${m.m}${m.noun}: ${m.en}`], ['why', m.why]]; } },
  sentence: { text: "中国語の語順の文：主語、時、場所、だれと、そして動詞。", facts: () => [["English", "私は毎晩、家でおばあちゃんと夕食を食べます。"], ["漢人", M.ORDER.chinese.map(i => M.ORDER.words[i][0]).join('')]] },
  circ: { text: "言い換え：ことばがあるはずの場所に説明を置いて、文が続く。", facts: () => [['description', M.GAP.fill.join('')]] },
  missing: { text: `話し手が知らないことば：${M.GAP.missing}、${M.GAP.en}。英語に切り替えると要点を失い、説明すれば保てる。`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  people: { text: "対話の相手（録音）とあなた。各質問は2回聞き、40秒で答える。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "事前には見られない4つの質問。少なくとも1つは文化の比較を促す。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "1組の資料：読解の部分では文章（記事、メール、広告、物語、図表）、聞き取りの部分では録音。", facts: () => [["試験の組", `${M.EXAM.sets}`]] },
  five: { text: "1組につき5問、英語で、資料の順に。", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
