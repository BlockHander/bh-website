// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the email, the announcement, the audio scripts) is
// written for Atlas, set inside lang="ja" so translation leaves it alone, with furigana (<ruby>) on harder kanji, and
// voiced through listen() (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026)
// is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ko/js/speech.js';

const ja = t => `<span lang="ja">${t}</span>`;
const rb = (w, r) => `<ruby>${w}<rt>${r}</rt></ruby>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "듣기") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="ja">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "1장", title: "가족과 공동체", sub: "일본, 일본어, 그리고 과정이 운영되는 방식",
    body: `
      <p class="lede">AP Japanese는 의사소통을 위한 과정입니다. 읽고 듣는 일본어를 이해하고, 실제 장소의 실제 삶에 관해 자기 뜻을 전하는 것입니다.</p>
      <p>일본어는 일본에서 약 ${M.PEOPLE}백만 명이 쓰고, 하와이에서 상파울루까지 일본계 공동체에서도 씁니다. 그림은 일본의 주요 지방을 차례로 밝힙니다. ${M.REGIONS.map(r => `${ja(rb(r.ja, r.read))} (${r.name})`).join(', ')}.</p>
      <p>College Board는 이 과정을 세 가지 <b>의사소통 방식</b>에 세웁니다.</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>여섯 단원은 문법 장이 아니라 주제입니다. ${M.UNITS.join(', ')}. 문법은 과제에 필요한 곳에서 나옵니다. 여기의 각 장은 한 주제와 그 학습 목표, 과제 유형의 읽기와 오디오, 그 과제에 필요한 문법과 어휘를 다룹니다.</p>
      <p>1단원은 ${ja('日本語を話す社会で、「家族」はどのように出来ていますか。')}(일본어권 사회에서 가족을 이루는 것은 무엇일까?)와 가족과 공동체가 오늘의 세계를 어떻게 겪는지 묻습니다.</p>
      <p>쪽에 관한 참고: 여기의 일본어는 AP 과정 목록의 한자를 따르며, 일본 교과서가 인쇄하듯 더 어려운 글자 위에 작은 가나로 읽는 법(후리가나)을 달았습니다.</p>
`,
    cam: { target: [ST.map, 0, -1], az: 0, el: 66, dist: 92 }, lit: 'r1', look: {}, scene: 'map',
    fig: "일본어가 쓰이는 곳",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "산물, 관행, 관점", sub: "사람들이 만드는 것, 하는 일, 그리고 그 까닭",
    body: `
      <p class="lede">시험이 채점하는 모든 문화 요소는 CED가 정확히 쓰는 세 단어로 귀결됩니다.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b>(${ja(p.ja)}): ${p.def}.</li>`).join('')}</ul>
      <p>그림은 하나의 예인 설날(${ja(rb('お正月', 'おしょうがつ'))})을 쌓아 올립니다. <b>산물</b>은 ${ja('おせち料理')}, 쌓인 찬합(파랑)에 담은 음식이며 각각 소원이 붙어 있습니다.</p>
      <table class="data">${M.OSECHI.map(([w, r, en, wish]) => row([ja(rb(w, r)), en, wish])).join('')}</table>
      <p><b>실천</b>: 가족이 설날에 모여 함께 오세치를 먹고 그해 첫 신사 참배인 ${ja(rb('初詣', 'はつもうで'))}를 합니다. 둘 아래에는 <b>관점</b>(빨강)이 있습니다. ${M.PPP[2].eg}.</p>
      <p>관점은 다른 것들이 딛고 서는 바닥으로 그려집니다. 채점 지침이 그렇게 쓰기 때문입니다. 발표의 문화 이해 행은 ‘문화적 관점과 문화적 산물/실천의 관계’를 보여 주는 예를 요구합니다. 음식 이름을 대는 것은 묘사이고, 각각을 먹는 이유를 말하는 것은 설명입니다.</p>
`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "관점 위에 선 관행",
  },
  {
    kicker: '1.2 · reading kana and kanji', title: "한 문장 속의 세 문자", sub: "뜻은 한자, 문법은 히라가나, 외래어는 가타카나",
    body: `
      <p class="lede">모든 세부 내용 문제는 문장을 읽는 것에서 시작하고, 일본어 문장은 세 가지 문자를 섞어 씁니다.</p>
      <p>${ja(`${rb('私', 'わたし')}はアメリカの${rb('高校生', 'こうこうせい')}です。`)}(저는 미국 고등학생입니다.) 그림은 각 문자를 차례로 밝힙니다.</p>
      <table class="data"><tr><th>문자</th><th>하는 일</th><th>개수</th></tr>${M.SCRIPTS.map(s => row([`${ja(s.ja)} ${s.name}`, s.does, s.n])).join('')}</table>
      <p>이 규칙은 읽기 도구입니다. 한자의 연속은 대개 내용(명사, 동사 어간)이고, 그 뒤의 히라가나는 문법(조사, 어미)입니다. ${ja('食べます')}는 한자 食 ‘먹다’ + ${ja('べます')}입니다. 가타카나는 빌려 온 단어를 표시합니다. ${ja('アメリカ')}(미국), ${ja('ホームステイ')}(홈스테이), ${ja('パーティー')}(파티). 소리 내어 읽으면 영어인 경우가 많습니다.</p>
      <p>단어 사이에 띄어쓰기가 없으므로, 한자에서 히라가나로 바뀌는 곳이 눈이 단어의 끊김을 찾는 자리입니다. 새 한자가 나와도 그 둘레의 문맥과 히라가나가 어떤 종류의 단어인지 알려 줍니다.</p>
`,
    cam: { target: [ST.scripts, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'scripts', look: {}, scene: 'scripts',
    fig: "한자, 히라가나, 가타카나",
  },
  {
    kicker: '1.3 · correspondence', title: "편지: 목적과 세부 내용", sub: "왜 썼고, 무엇을 알려 주는가",
    body: `
      <p class="lede">Correspondence is one of the reading task types: a letter or an email, and questions on why it was written and what it says.</p>
      <p>An email from a host mother, written for Atlas (the family is hypothetical). ${ja(`${rb('件名', 'けんめい')}：${M.LETTER.subject}`)}</p>
      ${passage(M.LETTER.lines)}
      <p>The <b>purpose</b> (red) is sentence ${M.LETTER.main + 1}: the family is looking forward to Kate’s homestay next month. Sentence 1 is only a greeting (${ja('はじめまして')}: nice to meet you, for a first contact). Everything after sentence 2 is <b>detail</b> (blue) that a question can ask about:</p>
      <ul>
        <li>How many people are in the family? ${ja('五人家族')}: ${M.LETTER.people}, counting the writer.</li>
        <li>Who grows vegetables? ${ja('夫の母')}, her husband’s mother.</li>
        <li>What does she invite Kate to? A festival at the neighborhood shrine (${ja('神社のお祭り')}).</li>
        <li>What does she ask Kate to tell her? Anything she can’t eat (${ja('食べられない物')}).</li>
      </ul>
      <p>Expect paraphrase: a choice will say ‘grandmother’ where the letter says ${ja('夫の母')}, or ‘food allergies or dislikes’ for ${ja('食べられない物')}. And notice how she names her family: ${ja('夫')}, ${ja('娘')}, ${ja('息子')}, the plain words for one’s own people. Page 9 explains why.</p>`,
    cam: { target: [ST.read, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'letter', look: {}, scene: 'read',
    fig: "편지가 쓰인 이유가 되는 문장",
  },
  {
    kicker: '1.4 · instructional guidance', title: "지시 안내", sub: "동네에서 쓰레기 배출 방법을 설명한다",
    body: `
      <p class="lede">지시문 안내는 듣기 과제 유형으로, 방법, 규칙, 일정을 말로 들려줍니다. 문제는 세부 내용을 정확히 원합니다.</p>
      <p>동네 자치회가 새 주민을 환영합니다(Atlas를 위해 씀, 마을은 가상):</p>
      ${say(M.NOTICE, "안내 방송 듣기", 'announcement')}
      <p>가정 쓰레기를 종류별로 각기 다른 날에 분리하는 것은 일본 전역의 실제 관행이며, 도시마다 날과 규칙이 다릅니다. 그림에서는 한 주가 월요일부터 일요일(${ja(M.DAYS.join('・'))})까지 이어지고, 타는 쓰레기는 빨강, 재활용품은 파랑입니다.</p>
      <table class="data">${M.GOMI.map(g => row([ja(M.DAYS[g.day] + '曜日'), g.read ? ja(rb(g.ja, g.read)) : ja(g.ja), g.en])).join('')}</table>
      <p>이런 자료의 문제는 무엇을, 언제, 어디에 내놓는지 묻습니다. 아침 ${M.BY}시까지 내놓고(${ja('朝八時までに')}), 공회당 앞의 정해진 장소에(${ja('公民館の前')}), 전날 밤에는 절대 안 됩니다. 이유도 들어 보세요. ${ja('カラスがごみを散らかしてしまいますから')}, 까마귀가 흩어 놓습니다. ${ja('から')}로 말한 이유는 ‘왜’ 문제가 즐겨 노리는 대상입니다.</p>
      <p>요일: ${ja('月・火・水・木・金・土・日')}(달, 불, 물, 나무, 쇠, 흙, 해), 각각 + ${ja('曜日')}.</p>
`,
    cam: { target: [ST.gomi, 1.2, 0], az: 0, el: 30, dist: 26 }, lit: 'week', look: {}, scene: 'gomi',
    fig: "한 주의 쓰레기 배출일",
  },
  {
    kicker: '1.5 · audio and chart', title: "음성과 도표", sub: "조사가 곁들여진 라디오 보도",
    body: `
      <p class="lede">음성과 차트는 듣기 과제 유형입니다. 차트를 읽고 같은 주제의 음성을 들은 뒤, 문제는 각각과 둘 모두에 대해 묻습니다.</p>
      <p>차트(고등학생 ${M.SURVEY.n.toLocaleString('en-US')}명을 대상으로 한 가상의 설문):</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      <p>이제 아나운서와 학생이 나오는 보도입니다(Atlas를 위해 씀):</p>
      ${say(M.REPORT, "보도 듣기", 'report')}
      <p>음성은 차트의 숫자를 말로 바꿉니다. ${M.SURVEY.rows[0][2]}%는 ${ja(rb('約四割', 'やくよんわり'))}, 열 명 중 네 명쯤(${ja('割')}은 10분의 1)이 되고, ${M.SURVEY.rows[M.CHART_KEY][2]}%는 ${ja('十人に一人ぐらい')}, 열 명 중 한 명쯤(그림에서 빨강)이 됩니다. 그런 다음 학생이 차트가 말해 주지 못하는 이유를 댑니다. 늦게까지 일하는 부모님, 그리고 일요일 밤의 가족 전골입니다.</p>
      <p>알아 둘 차트 표현: ${ja('約')}(약), ${ja('割')}(10분의 1), ${ja('半分')}(절반), ${ja('増える')}(늘다), ${ja('減る')}(줄다), ${ja('一方')}(반면에).</p>
`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 30 }, lit: 'key', look: {}, scene: 'chart',
    fig: "보도가 말하는 막대",
  },
  {
    kicker: '1.6 · particles and word order', title: "조사가 역할을 나른다", sub: "동사는 끝에 오고 나머지는 움직일 수 있다",
    body: `
      <p class="lede">영어는 어순으로 누가 무엇을 했는지 보여 줍니다. 일본어는 각 명사 뒤에 붙는 작은 히라가나 단어인 조사로 보여 주고, 동사를 끝에 둡니다.</p>
      <p>${ja(`${rb('母', 'はは')}は${rb('毎朝', 'まいあさ')}${rb('台所', 'だいどころ')}でお${rb('弁当', 'べんとう')}を${rb('作', 'つく')}ります。`)} 어머니는 매일 아침 부엌에서 도시락을 만듭니다.</p>
      <p>그림에서 각 명사는 조사(빨강)와 함께 움직이고 덩어리끼리 자리를 바꿉니다. 동사(파랑)는 끝에서 절대 움직이지 않습니다. 세 가지 어순이 모두 같은 뜻인 이유는, 누가 무엇을 하는지 말해 주는 것이 위치가 아니라 조사이기 때문입니다.</p>
      <table class="data">${M.PARTICLES.map(p => row([ja(p.p), p.does, ja(p.eg), p.en])).join('')}</table>
      <p>기본 어순은 주제, 시간, 장소, 목적어, 동사이며, 쓸 때는 이 순서가 가장 안전합니다. 하지만 들을 때는 어순이 역할을 알려 주기를 기다리지 말고 ${ja('は')}, ${ja('を')}, ${ja('に')}, ${ja('で')}에 귀를 기울이세요. 그리고 문장은 동사가 나오기 전에는 끝나지 않습니다. ${ja('作ります')}와 ${ja('作りません')}(만들지 않는다)는 마지막 음절만 다릅니다.</p>
      <p>표기에 주의하세요. 주제 조사는 ${ja('は')}로 쓰지만 <i>wa</i>로 읽고, 목적어 조사는 ${ja('を')}로 쓰고 <i>o</i>로 읽습니다.</p>
`,
    cam: { target: [ST.order, 0.6, 0.4], az: 0, el: 42, dist: 44 }, lit: 'order', look: {}, scene: 'order',
    fig: "덩어리는 움직이고, 동사는 끝에 남는다",
  },
  {
    kicker: '1.7 · wa and ga', title: "は와 が", sub: "주제, 그리고 새로운 정보",
    body: `
      <p class="lede">둘 다 주어 뒤에 올 수 있고, 차이는 듣는 사람이 이미 아는 것이 무엇이냐입니다.</p>
      <table class="data"><tr><th>질문</th><th>대답</th><th></th></tr>${M.WAGA.map(w => row([ja(w.q) + `<br>${w.qen}`, ja(w.a.join('')), w.en])).join('')}</table>
      <ul>
        <li><b>${ja('が')}</b>는 주어를 소식으로 표시합니다. <i>누가?</i> 또는 <i>무엇이?</i>에 대한 답입니다. 의문사는 ${ja('が')}(${ja('だれが')}, ${ja('何が')})를 취하고, 그 대답도 그렇습니다.</li>
        <li><b>${ja('は')}</b>는 이미 식탁에 올라 있는 주제를 표시합니다. ‘할머니로 말하자면, …’. 대조도 만듭니다. ${ja('祖母は来ませんでした')}는 다른 누군가는 왔다는 것을 암시합니다.</li>
        <li>좋아함, 원함, 능력 뒤에서는 목적어가 ${ja('が')}를 취합니다: ${ja('すしが好きです')}, ${ja('日本語が分かります')}. 10쪽에서 이것을 씁니다.</li>
      </ul>
      <p>쓸 때의 경험칙: 새로운 것은 ${ja('が')}로 소개하고, 그것에 대한 이야기는 ${ja('は')}로 이어 가세요. ${ja('昔、ある村におじいさんがいました。おじいさんは、毎日山へ行きました。')}(옛날 어느 마을에 할아버지가 한 분 살았습니다. 할아버지는 날마다 산에 갔습니다.) 일본 이야기는 이렇게 시작하고, 이야기 서술은 이를 보상합니다.</p>
`,
    cam: { target: [ST.waga - 1.2, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'wg0', look: {}, scene: 'waga',
    fig: "누가 왔는지, 그리고 그분은 어떤지",
  },
  {
    kicker: '1.8 · family vocabulary', title: "우리 가족과 남의 가족", sub: "uchi와 soto: 한 가족, 두 벌의 말",
    body: `
      <p class="lede">일본어에는 대부분의 친척에 대해 두 가지 말이 있습니다. 바깥사람에게 말할 때 자기 가족을 가리키는 평범한 말과, 남의 가족을 가리키는 공손한 말입니다.</p>
      <p>그림은 한 가족을 두 방식으로 부릅니다. 먼저 화자 자신의 가족으로(파란 선 안: ${ja(rb('内', 'うち'))}, <i>uchi</i>), 그다음 남의 가족으로(빨강: ${ja(rb('外', 'そと'))}, <i>soto</i>).</p>
      <table class="data"><tr><th></th><th>나의 …</th><th>당신의 …</th></tr>${M.TREE.filter(t => t.key !== 'me').map(t => row([t.en, ja(rb(t.mine, t.mr)), ja(t.yours)])).join('')}${M.MORE.map(([w, r, y, en]) => row([en, ja(rb(w, r)), ja(y)])).join('')}</table>
      <ul>
        <li>${ja('私の母は先生です。')} 어머니는 선생님입니다. ${ja('田中さんのお母さんは先生ですか。')} 다나카 씨의 어머니는 선생님입니까?</li>
        <li>가족 안에서는 서로를 부를 때 공손한 말을 씁니다. 아이는 ${ja('お母さん！')}라고 부르고 ${ja('はは')}라고는 절대 부르지 않습니다.</li>
      </ul>
      <p>이것은 관점을 보여 주는 실천입니다. 화자는 자기 쪽을 낮추고 듣는 사람 쪽을 높입니다. 안과 밖을 가르는 같은 선이 회사와 학교에도 흐르며, 2장의 말씨 단계의 뿌리입니다. 이메일 답장에서 자기 어머니에게는 ${ja('母')}를, 친구의 어머니에게는 ${ja('お母さん')}를 쓰는 것은 채점 기준이 매기는 말씨의 일부입니다.</p>
`,
    cam: { target: [ST.family, 1, 0.4], az: 0, el: 42, dist: 30 }, lit: 'family', look: {}, scene: 'family',
    fig: "한 가족, 두 가지 이름",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "좋아하는 것과 생각 말하기", sub: "〜が好きです와 〜と思います",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first pattern for it puts ${ja('が')} where English puts the object.</p>
      <p>${ja(`${rb('好', 'す')}き`)} is an adjective (‘liked’), not a verb, so the thing liked is marked with ${ja('が')}, not ${ja('を')}. In the figure the thing liked (blue) changes and the particle (red) stays: ${M.SUKI.map(s => `${ja(s.words.join(''))} (${s.en})`).join('; ')}.</p>
      <table class="data">${M.OPINION.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <ul>
        <li>An opinion is ${ja('〜と思います')} after the plain form: ${ja('家族と食べるのは大切だと思います。')} I think eating with your family is important.</li>
        <li>A reason follows with ${ja('から')} or ${ja('ので')}: ${ja('にぎやかだから、夏祭りが好きです。')}</li>
      </ul>
      <p>On the speaking tasks an opinion with a reason and an example is worth far more than the opinion alone.</p>
      ${one('私は夏祭りが大好きです。友だちと浴衣を着て、花火を見るのが楽しいからです。', "들어 보기: 이유를 든 의견")}`,
    cam: { target: [ST.suki, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'suki', look: {}, scene: 'suki',
    fig: "が는 좋아하는 대상을 표시한다",
  },
  {
    kicker: '1.10 · circumlocution', title: "낱말이 없을 때", sub: "명사 앞의 절로 설명하기",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary; this is how you keep talking.</p>
      <p>In the figure a speaker doesn’t know the Japanese for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${ja(`${M.GAP.before}${M.GAP.fill.join('')}${M.GAP.after}`)} (On Saturday we’re having a party where everyone brings food.)</p>
      <p>The tool is the Japanese relative clause: the whole description goes <b>before</b> the noun, with the verb in the plain form, and no word for <i>that</i> or <i>where</i>. ${ja('みんなが料理を持ってくる')} + ${ja('パーティー')} = a party everyone brings food to.</p>
      <table class="data">${M.FRAMES.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <p>The rubric rewards this. A Japanese description, even a long one, keeps you in the language; an English word drops you out of it. Paraphrase is the same move for whole sentences: if a structure goes wrong, restart a simpler one with ${ja('つまり')} (in other words).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 44 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "낱말이 있던 자리의 설명",
  },
  {
    kicker: '1.11 · pronunciation', title: "박자: 모라", sub: "장음과 작은 っ는 각각 한 박자를 가진다",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. In Japanese that starts with timing.</p>
      <p>Japanese is counted in <b>morae</b>, beats of about equal length: each kana is one beat, and so is ${ja('ん')}, the second half of a long vowel, and the small ${ja('っ')} (a held stop). The figure lays words out as beat tiles of one width. In each pair the longer word has one beat more (red), and that beat changes the meaning:</p>
      <table class="data">${M.MORA.map(m => row([ja(m.a.join('')), m.en[0], ja(m.b.join('')), m.en[1], m.why, one(m.b.join(''), "듣기")])).join('')}</table>
      <p>English speakers tend to shorten long vowels and skip ${ja('っ')}, which is how ${ja('おばあさん')} (grandmother) comes out as ${ja('おばさん')} (aunt). Clap the beats while you practice: ${ja('と・う・きょ・う')} is four.</p>
      <p>Japanese also has pitch: ${ja('はし')} can be <i>chopsticks</i> or <i>bridge</i> by which beat is high. Context nearly always settles it, so beats come first.</p>`,
    cam: { target: [ST.mora - 1.5, 0.5, 0], az: 0, el: 52, dist: 36 }, lit: 'm01', look: {}, scene: 'mora',
    fig: "박자 하나 더, 단어 하나 달라진다",
  },
  {
    kicker: '1.12 · the Project Q&A', title: "프로젝트 질의응답", sub: "질문 넷, 각각 두 번 듣고, 각각 40초",
    body: `
      <p class="lede">The exam’s spoken interpersonal task: after your Project Presentation, a recorded interlocutor asks four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth ${M.QA.weight}% of the exam (${M.QA.points} points).</p>
      <p>A practice set, on a presentation about New Year customs:</p>
      ${say(M.QA.intro, "듣기: 도입", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `질문 ${i + 1}`, kind: 'prompt', plays: M.QA.plays })} <i>${M.QA.en[i]}</i></li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer in your first sentence, then support it: a reason (${ja('〜からです')}) and an example (${ja('たとえば')}).</li>
        <li>Question 3 asks for the comparison outright: ${ja('私のコミュニティーでは、〜。でも、日本では〜。')}</li>
        <li>Stay polite: the interlocutor uses ${ja('です・ます')}, and so should you.</li>
        <li>Correct yourself out loud when you hear a slip (${ja('あ、すみません、〜です')}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "간격을 가로지르는 질문",
  },
  {
    kicker: "시험 · 객관식", title: "객관식은 어떻게 짜였나", sub: "다섯 문제씩 열한 묶음, 영어로 출제",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two Japanese sources and five questions about them. The questions and choices are in English; the sources are in Japanese.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb a ladder: details, the main idea or purpose, who it is for, the writer’s feelings, a word or a kanji in context (the course description’s own sample asks what ${ja('寮')} means in a letter), and what you can infer.</p>
      <p>Habits that pay:</p>
      <ul>
        <li>Read the questions before the audio plays, so you listen for something.</li>
        <li>An unknown kanji: use the kana around it and the context, as the questions expect.</li>
        <li>Answers follow the order of the source; the last question is often about the whole.</li>
      </ul>`,
    cam: { target: [ST.sets, 1.6, 0.6], az: -10, el: 24, dist: 26 }, lit: 'five', look: {}, scene: 'sets',
    fig: "자료 하나, 문제 다섯",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "일본과 이웃 나라들: 북쪽의 홋카이도에서 남쪽의 오키나와까지, 네 개의 큰 섬과 수많은 작은 섬으로 이루어진 열도.", facts: () => [['people', `약 ${M.PEOPLE} million`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.ja}, ${r.read}).`, facts: () => [['region', `${i + 1} of ${M.REGIONS.length}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}(${p.ja}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  scripts: { text: "한 문장, 세 문자: 뜻은 한자, 문법은 히라가나, 외래어는 가타카나.", facts: s => { const k = M.turn(s, 'scripts', M.SCRIPTS.length).k; return [['lit', `${M.SCRIPTS[k].name} (${M.SCRIPTS[k].ja})`]]; } },
  letter: { text: "Atlas를 위해 쓴 이메일: 서신. 목적은 2번 문장이고 나머지는 세부 내용이다.", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "목적과 그 세부 사항" : p.main > 0.5 && p.back < 0.5 ? "목적" : "아직 없음"]]; } },
  week: { text: "가상의 마을의 한 주 쓰레기 배출일. 타는 쓰레기는 빨강, 재활용품은 파랑.", facts: () => [["내놓는 시각", `아침 ${M.BY}:00`]] },
  ...Object.fromEntries(M.GOMI.map((g, i) => [`g${i}`, { text: `${M.DAYS_EN[g.day]}: ${g.en} (${g.ja}).`, facts: () => [['day', `${M.DAYS[g.day]}曜日`]] }])),
  chart: { text: `학생 ${M.SURVEY.n.toLocaleString('en-US')}명의 설문(가상): 가족과 저녁을 먹는 빈도.`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: "보도가 짚어 내는 행: 열 명 중 한 명쯤의 학생은 가족과 저녁을 거의 먹지 않는다.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "음성 자료: 아나운서와 학생, Atlas를 위해 씀.", facts: () => [['lines', `${M.REPORT.length}`]] },
  order: { text: "덩어리로 나눈 문장: 각 명사와 조사(빨강), 동사(파랑)는 끝에. 덩어리의 순서는 바뀔 수 있지만 뜻은 그대로다.", facts: s => { const k = M.turn(s, 'order', M.ORDERS.length).k; return [['now', M.ORDERS[k].map(c => M.SENT[c].w + (M.SENT[c].p || '')).join('')]]; } },
  ...Object.fromEntries(M.WAGA.map((w, i) => [`wg${i}`, { text: `${w.q} (${w.qen}) → ${w.a.join('')}`, facts: () => [['means', w.en]] }])),
  family: { text: "3대 가족: 뒤에 조부모, 그다음 부모, 그다음 아이들.", facts: s => [["부르는 이름", M.familyU(M.U(s, 'family')).soto > 0.5 ? "남의 가족(soto)" : "우리 가족(uchi)"]] },
  uchi: { text: "Uchi, 안쪽 집단: 바깥사람에게 자기 가족에 관해 말할 때는 공손한 말이 아니라 평범한 말(母, 父)을 쓴다.", facts: () => [["우리 어머니", "母 (はは)"], ["당신의 어머니", 'お母さん']] },
  suki: { text: "好き를 쓴 의견. 好き는 형용사이므로 좋아하는 대상에는 を가 아니라 が를 쓴다.", facts: s => { const p = M.sukiU(M.U(s, 'suki')); return [['now', M.SUKI[p.swap > 0.5 && p.back < 0.5 ? 1 : 0].words.join('')]]; } },
  circ: { text: "에둘러 말하기: 단어가 있어야 할 자리에 설명(명사 앞의 절)을 넣어 문장을 이어 간다.", facts: () => [['description', M.GAP.fill.join('')]] },
  missing: { text: `화자에게 없는 단어(“${M.GAP.missing}”). 영어로 바꾸면 점수를 잃고, 설명하면 점수를 지킵니다.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.MORA.flatMap((m, i) => [0, 1].map(j => [`m${i}${j}`, { text: `${(j ? m.b : m.a).join('')}: ${m.en[j]}.`, facts: () => [['beats', `${(j ? m.b : m.a).length}`], ["차이", m.why]] }]))),
  people: { text: "대화 상대(녹음)와 나. 각 질문은 두 번 들리고, 40초 동안 답한다.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "미리 본 적 없는 네 질문. 적어도 하나는 문화 비교를 요구한다.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "한 세트의 자료: 읽기 부분에서는 텍스트(편지, 기사, 차트, 전단지, 문학 텍스트), 듣기 부분에서는 녹음.", facts: () => [["시험의 묶음", `${M.EXAM.sets}`]] },
  five: { text: "묶음마다 영어로 된 다섯 문제, 자료의 순서대로.", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
