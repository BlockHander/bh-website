// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the story, the guide, the audio scripts) is written for
// Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ko/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "듣기") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;
const red = t => `<b style="color:var(--red)">${t}</b>`;

export const PAGES = [
  {
    kicker: "5장", title: "현대 생활", sub: "일상생활, 그리고 공동체 사이에서 비교하기",
    body: `
      <p class="lede">5단원은 사람들이 지금 어떻게 사는지를 다룹니다. 학교와 직장, 음식과 건강, 스포츠, 미디어, 여행입니다. 이 과목이 비교를 요구하는 곳이기도 합니다.</p>
      <p>이 단원에 대한 CED의 핵심 질문입니다.</p>
      <ul>${M.ESSENTIAL.map(([g, e]) => `<li>${de(g)} (${e})</li>`).join('')}</ul>
      <p>그림은 바이에른의 한 도시의 이틀을 나란히 놓습니다. ${de("ein Werktag")}(파랑)에는 상점이 ${M.clock(M.DAYS.work.shops[0])}부터 ${M.clock(M.DAYS.work.shops[1])}까지 열 수 있습니다. 사람들은 ${de("Feierabend")}, 곧 나만의 저녁을 위해 퇴근하고, 많은 가족이 빵과 치즈와 햄으로 차린 차가운 저녁 식사인 ${de("Abendbrot")}를 먹습니다. ${de("ein Sonntag")}(빨강)에는 상점이 하루 종일 닫습니다. 빵집은 아침에 몇 시간 열 수 있고, 오후는 ${de("Kaffee und Kuchen")}와 산책을 위한 시간입니다.</p>
      <p>2006년부터 독일의 각 주(${de("육지")})는 상점 영업시간을 직접 정합니다. 베를린은 평일에 상점이 하루 종일 열 수 있게 하지만, 바이에른의 법(2025년 8월부터)은 여전히 20:00부터 6:00까지 문을 닫게 합니다. 일요일은 다릅니다. 기본법은 일요일을 ‘노동에서 쉬고 정신을 고양하는 날’(${de("der Arbeitsruhe und der seelischen Erhebung")})로 지키며, 전국의 거의 모든 상점이 문을 닫습니다.</p>
      <p>권장 맥락에는 ${M.CONTEXTS.join(', ')}이 있습니다. 이 장에 필요한 문법은 동사가 끝에 오는 절, 화법 조동사, 이중 지배 전치사, 미래형입니다.</p>
    `,
    cam: { target: [ST.day, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'sonntag', look: {}, scene: 'day',
    fig: "평일과 일요일",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "행간 읽기", sub: "이야기가 보여 주지만 말하지 않는 것",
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
    fig: "암시하는 줄과 그것을 확인해 주는 줄",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "두 자료로 결론 도출하기", sub: "도표는 무엇을, 오디오는 왜를 말합니다",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the best conclusions need both sources.</p>
      <p>The chart (${M.BIKE.place}): ${de(M.BIKE.title)}.</p>
      ${rows(M.BIKE.rows, ([y, v]) => `<tr><td>${y}</td><td>${v}%</td></tr>`)}
      <p>The report, with a reporter and a student from Graz (written for Atlas; Austrian voices):</p>
      ${say(M.REPORT, "보도 듣기", 'report', M.REPORT_LANG)}
      <p>The chart alone supports one conclusion: the share has risen every time, from ${M.BIKE.rows[0][1]}% to ${M.BIKE.rows.at(-1)[1]}% (the red line). The audio adds the cause the chart cannot give, ${de("der neue Radweg am Fluss")}, and the next step, more bike lanes to schools. Together they support a stronger conclusion: safe routes bring more students onto bikes.</p>
      <p>Listen for how numbers are spoken: ${de("nicht einmal jeder Fünfte")} (not even one in five: under 20%), ${de("fast jeder Dritte")} (almost one in three). And notice the student’s speech: ${de("fahr ich")} for ${de("fahre ich")}, the final <i>-e</i> dropped, as it often is in spoken German.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 40 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "막대를 가로지르는 추세",
  },
  {
    kicker: '5.3 · instructional guidance', title: "지시 안내", sub: "단계, 그리고 단계가 빼놓는 이유",
    body: `
      <p class="lede">지시 안내는 누군가가 무언가를 하는 방법을 설명하는 듣기 과제 유형입니다. 문제는 무엇을, 어떤 순서로, 왜 하는지를 묻습니다.</p>
      <p>독일에서 집으로 이사하는 사람은 누구나 새 주소를 신고해야 합니다. 실제 규정(연방 주민등록법: 집주인의 확인서와 함께 2주 안에 신고)에 따라 Atlas를 위해 쓴 안내문입니다.</p>
      ${rows(M.STEPS, (st, i) => `<tr><td>${i + 1}</td><td lang="de">${st.de}</td><td>${st.en}</td></tr>`)}
      ${say(M.STEPS.map(st => ['A', st.de]), "안내 듣기", 'announcement')}
      <p>안내문은 ${de("Sie")}를 쓴 격식 있는 명령문입니다. 동사가 먼저 오고, 그다음 ${de("Sie")}(${de("Buchen Sie …")}, ${de("Bringen Sie … mit")})이 옵니다. 분리 동사에 주목하세요. ${de('mitbringen')}와 ${de('mitnehmen')}는 나뉘고, 그 접두사 ${de('mit')}는 끝에 옵니다.</p>
      <p>${M.STEP_INFER + 1}단계(빨강)는 이유를 말하지 않습니다. 이유는 추론해야 합니다. ${de("Meldebescheinigung")}는 은행, 회사, 학교가 요구하는 주소 증명입니다. ${de("Warum soll man die Meldebescheinigung aufbewahren?")} 같은 문제가 바로 이것을 평가합니다.</p>
    `,
    cam: { target: [ST.guide + 3.2, 0.6, 0], az: -6, el: 50, dist: 60 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "5단계, 그중 하나는 추론해야 함",
  },
  {
    kicker: '5.4 · word order with weil and denn', title: "끝에 오는 동사", sub: "weil, dass, ob은 동사를 거기로 보내고, denn은 보내지 않습니다",
    body: `
      <p class="lede">독일어는 규칙에 따라 동사를 놓습니다. 주절에서는 정동사가 두 번째이고, 종속절에서는 맨 끝으로 갑니다.</p>
      <p>그림을 보세요. 두 절은 같은 단어를 쓰고, 이어 주는 단어(파랑)만 바뀌며, 그에 따라 동사(빨강)의 자리가 바뀝니다.</p>
      ${rows(M.JOIN, j => `<tr><td lang="de">${M.MAIN} ${j.w} ${j.end ? `${M.CLAUSE[0]} ${M.CLAUSE[2]} ${red(M.CLAUSE[1])}` : `${M.CLAUSE[0]} ${red(M.CLAUSE[1])} ${M.CLAUSE[2]}`}.</td><td>${j.kind}</td></tr>`)}
      <p>종속 접속사는 동사를 끝으로 보냅니다. ${M.SUBORD.map(([a, b]) => `${de(a)} (${b})`).join(', ')}. 등위 접속사는 어순을 그대로 둡니다. ${M.COORD.map(([a, b]) => `${de(a)} (${b})`).join(', ')}.</p>
      <ul>
        <li>${de("Ich glaube, dass sie morgen kommt.")}(나는 그녀가 내일 온다고 생각합니다.)</li>
        <li>${de("Weißt du, ob der Laden heute offen ist?")}(그 가게가 오늘 여는지 아세요?)</li>
        <li>동사가 둘이면 정동사가 맨 마지막입니다. ${de("…, weil ich heute arbeiten muss.")}</li>
        <li>종속절이 먼저 오면 한 자리로 셉니다. 그래서 주절의 동사가 바로 뒤에 옵니다. ${de("Weil ich müde bin, bleibe ich zu Hause.")}</li>
      </ul>
      <p>일상 대화에서는 ${de('weil')}가 동사를 두 번째에 두고 쓰이는 것을 들을 수 있지만(${de("weil ich bin müde")}), 시험에서는 동사를 끝에 두고 쓰세요.</p>
    `,
    cam: { target: [ST.clause, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'clause', look: {}, scene: 'clause',
    fig: "weil 뒤에서 동사가 끝으로 미끄러집니다",
  },
  {
    kicker: '5.5 · modal verbs', title: "할 수 있다, 해야 한다, 해도 된다", sub: "조동사는 두 번째, 부정사는 끝",
    body: `
      <p class="lede">화법 조동사는 허락, 의무, 능력을 나타내며 규칙과 계획의 언어입니다. 틀이 있습니다. 조동사는 두 번째 자리에, 부정사는 끝에 옵니다.</p>
      <p>판은 그중 셋을 사람마다 활용해 보여 줍니다. 단수형은 모음이 바뀌고 ${de('ich')}와 ${de("er, sie, es")}에서는 어미가 없습니다.</p>
      <table class="data"><tr><th></th>${M.MODALS.map(m => `<th lang="de">${m.v}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="de">${p}</td>${M.MODALS.map(m => `<td lang="de">${m.f[r]}</td>`).join('')}</tr>`).join('')}</table>
      <p>나머지: ${[...M.MODALS, ...M.MORE_MODALS].map(m => `${de(m.v)} (${m.en})`).join(', ')}.</p>
      <p>판 아래에는 독일의 일요일 규칙이 있습니다. ${de(M.RULE.words.join(' ') + '.')}(${M.RULE.en}) 연방 소음 규정은 주거 지역에서 일요일과 공휴일에는 하루 종일, 평일에는 20:00부터 7:00까지 잔디깎이를 금지합니다. 조동사(빨강)는 두 번째이고, 부정사(파랑)는 끝에서 기다립니다.</p>
      <p>함정 두 가지: ${de("müssen nicht")}는 <i>~할 필요가 없다</i>는 뜻이고(${de("Am Sonntag muss man nicht arbeiten")}), <i>~해서는 안 된다</i>는 ${de("nicht dürfen")}입니다. 그리고 ${de('möchten')}(~하고 싶다)는 공손하게 원하는 방식입니다. ${de("Ich möchte einen Termin machen.")}</p>
    `,
    cam: { target: [ST.modal, 0, 1.2], az: 0, el: 56, dist: 34 }, lit: 'rule', look: {}, scene: 'modal',
    fig: "조동사, 사람마다",
  },
  {
    kicker: '5.6 · two-way prepositions', title: "어디로, 또는 어디에", sub: "같은 전치사, 두 가지 격",
    body: `
      <p class="lede">9개의 전치사는 두 격 중 어느 쪽이든 취합니다. ${M.WECHSEL.map(de).join(', ')}. 질문이 격을 정합니다. ${de('Wohin?')}(어디로: 어떤 장소를 향한 움직임)는 대격을, ${de('Wo?')}(어디에: 위치)는 여격을 취합니다.</p>
      <p>그림에서 책이 가방 속으로 날아들 때 관사 타일(빨강)은 ${de('die')}, 대격이라고 말합니다. 책이 거기 누우면 타일이 파랗게 바뀌며 ${de('der')}, 여격이라고 말합니다.</p>
      ${rows(M.PUT, p => `<tr><td lang="de">${p.q}</td><td lang="de">${p.words.map((w, i) => i === M.ART ? red(w) : w).join(' ')}</td><td>${p.kase}</td><td>${p.en}</td></tr>`)}
      <p>동사는 짝을 이룹니다. 하나는 놓는 동작(대격), 하나는 거기 있는 상태(여격)입니다.</p>
      ${rows(M.PAIRS, ([a, b, e]) => `<tr><td lang="de">${a}</td><td lang="de">${b}</td><td>${e}</td></tr>`)}
      <p>축약형은 격을 숨깁니다. ${de("in dem")} → ${de('im')}(여격), ${de("in das")} → ${de('ins')}(대격), ${de("an dem")} → ${de('am')}. 그래서 ${de("Ich gehe ins Kino")}이지만 ${de("Ich bin im Kino")}입니다.</p>
    `,
    cam: { target: [ST.wechsel, 1.2, 1.8], az: -6, el: 34, dist: 44 }, lit: 'book', look: {}, scene: 'wechsel',
    fig: "가방 속으로, 그다음 가방 안에",
  },
  {
    kicker: '5.7 · the future', title: "계획", sub: "시간 표현이 있는 현재형, 또는 werden",
    body: `
      <p class="lede">독일어는 미래를 주로 현재 시제로 말하며, 시간 표현이 그 일을 합니다. ${de("Werden")} + 부정사는 예측, 의도, 더 먼 미래를 나타내는 데 씁니다.</p>
      <p>그림은 시간 띠 위에 세 가지 계획을 놓습니다. 처음 둘(파랑)은 현재형이고, 세 번째(빨강)는 ${de('werden')}를 씁니다.</p>
      ${rows(M.PLANS, q => `<tr><td lang="de">${q.de}</td><td>${q.en}</td></tr>`)}
      <p>${de("Werden")}는 불규칙입니다. ${M.PERSONS.map((p, i) => de(`${p.split(',')[0]} ${M.WERDEN[i]}`)).join(', ')}. 조동사처럼 두 번째 자리를 차지하고 부정사를 끝으로 보냅니다. ${de("Ich werde nächstes Jahr in Wien studieren.")}</p>
      <p>준비해 둘 시간 표현: ${['morgen', 'übermorgen', "nächste Woche", "nächstes Jahr", "nach dem Abitur", "in zehn Jahren", 'bald'].map(de).join(', ')}. 이 중 하나가 맨 앞에 오면 동사가 바로 뒤에 옵니다. ${de("Nächstes Jahr mache ich …")}</p>
      <p>프로젝트 질의응답에서 미래에 대한 질문(${de("Glaubst du, dass … in zwanzig Jahren …?")})은 이것을 보여 달라는 초대입니다. ${de("Ich glaube, dass Vereine wichtig bleiben werden, weil …")}</p>
    `,
    cam: { target: [ST.future + 2.5, 1.8, 0], az: -6, el: 24, dist: 50 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "선 위의 계획",
  },
  {
    kicker: '5.8 · register in writing', title: "친애하는 안나에게, 담당자님께", sub: "처음과 끝이 거리를 정합니다",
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
    fig: "더 가깝게, 그다음 더 멀게",
  },
  {
    kicker: '5.9 · self-correction', title: "실수를 소리 내어 고치기", sub: "알아차리고, 말하고, 바르게 다시 말하고, 이어 가기",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction. In a recorded answer, a repaired slip shows control.</p>
      <p>In the figure the slip (red) stays, because it was said, and the repair (blue) follows: ${de(M.FIX.words.join(' '))}. The speaker began with ${de('habe')}, heard it, and switched to ${de('bin')}, because ${de('fahren')}, a verb of motion, forms its perfect with ${de('sein')}.</p>
      <p>Phrases for the repair: ${["Entschuldigung, …", "ich meine …", "besser gesagt …", "nein, …"].map(de).join(', ')}. And to hold the floor while you think, German fillers rather than English ones: ${M.FILLERS.map(de).join(', ')}.</p>
      <ul>
        <li>Repair only what changes the meaning or what you are sure of. Stopping to fix every ending kills fluency, which is its own rubric row.</li>
        <li>Never go back to the start of the sentence: repair the word and carry on.</li>
        <li>Silence and ${de('ähm')} cost more than a slip does.</li>
      </ul>
      ${one("Letztes Jahr habe ich, äh, bin ich mit meiner Familie nach Wien gefahren, und wir haben dort Freunde besucht.", "듣기: 실수와 그 고침")}`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "말실수와 그 바로잡기",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "말할 때 자료 인용하기", sub: "출처를 밝히고, 그다음 쓰기",
    body: `
      <p class="lede">프로젝트 발표와 질의응답에서는 밝힌 조사가 채점자가 인정할 수 있는 조사입니다. 소리 내어 하는 인용은 한 구절이면 됩니다.</p>
      <p>그림에서는 출처마다 떠오르고 그것에서 당신에게로 실이 이어집니다.</p>
      ${rows(M.CITES, ([g, e]) => `<tr><td lang="de">${g}</td><td>${e}</td></tr>`)}
      <p>그 구절이 일으키는 어순에 주의하세요. ${de("Laut")}는 여격을 취하고 문장을 시작하므로 동사가 바로 뒤따릅니다. ${de("Laut Quelle 1 sind fast 30 Prozent …")}. ${de('dass')} 뒤에서는 동사가 끝으로 갑니다. ${de("Die Grafik zeigt, dass immer mehr Jugendliche mit dem Rad fahren.")}</p>
      <p>구체적으로 말하세요. ${de("ein Artikel aus der „Kleinen Zeitung“")} 또는 ${de("ein Interview mit einer Lehrerin aus Graz")}은 ${de("eine Quelle")}보다 듣는 사람에게 더 많은 것을 알려 줍니다. 그다음 그것이 무엇을 보여 주는지, 그리고 왜 당신의 요점에 중요한지 말하세요.</p>
    `,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: "쓰는 순간 이름을 밝힌 출처",
  },
  {
    kicker: '5.11 · cultural comparison', title: "문화 비교하기", sub: "산물은 산물과, 관행은 관행과, 그다음 이유",
    body: `
      <p class="lede">프로젝트 질의응답은 적어도 한 답에서 문화 비교를 하면 높이 평가합니다. 좋은 비교는 같은 것끼리 비교한 뒤 그 밑에 있는 관점에 닿습니다.</p>
      <p>그림은 ${M.COMPARE.left}과 ${M.COMPARE.right}을 행마다 이어 줍니다.</p>
      <table class="data"><tr><th></th><th>${M.COMPARE.left}</th><th>${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.kind}</td><td>${r.a}</td><td>${r.b}</td></tr>`).join('')}</table>
      <p>독일어로 비교하려면 접속어가 필요합니다. ${["im Gegensatz zu", 'während', 'dagegen', "genauso wie", "ähnlich wie"].map(de).join(', ')}. ${de("Während")}는 종속 접속사이므로 동사가 끝에 옵니다. ${de("In Deutschland sind die Läden am Sonntag zu, während bei uns fast alles offen ist.")}</p>
      <p>여기서 스위스는 독일에 가깝습니다. 취리히의 한 학생(스위스 사람의 목소리)입니다.</p>
      ${say(M.ZURICH, "듣기: 취리히의 일요일", 'interview', M.ZURICH_LANG)}
      <p>공정하게 하세요. ${de("in meiner Gemeinde")} 또는 ${de("in meiner Familie")}라고 하고, “미국에서는”이라고 하지 마세요. 관점(${de("Das zeigt, dass …")})으로 끝나는 비교는 문화 이해 점수를 받습니다.</p>
    `,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "두 개의 일요일, 행마다 이어서",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "프로젝트 질의응답, 자세히", sub: "질문 네 개, 각 40초",
    body: `
      <p class="lede">프로젝트 발표 후에 녹음된 대화 상대가 처음 보는 질문 4개를 합니다. 각 질문은 두 번 들려주고, ${M.QA.seconds}초 동안 답합니다. 이 과제는 ${M.QA.points}점이며 시험의 15%를 차지합니다.</p>
      ${say(M.QA.intro, "듣기: 도입", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `질문 ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>40초를 채우는 틀: ${M.QA.shape.join(' → ')}. 첫 문장에서 답하고, 이유(${de("weil …")}, 동사는 끝)를 대고, 조사에서 얻은 예(${de("Laut …")})를 들고, 그것을 관점이나 자신의 지역 사회와 연결합니다.</p>
      <table class="data"><tr><th>채점 항목</th><th>점수</th><th>점수를 받는 방법</th></tr>${M.QA.rubric.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}</table>
      <p>질문 3은 비교를 직접 요구하고, 질문 4는 미래를 묻는데 여기에는 ${de('werden')} 또는 ${de('dass')}절이 필요합니다. 대화 상대의 말투에 맞추세요. 이 질문들은 ${de('du')}라고 하므로, 아는 선생님께 하듯 공손하게, 하지만 ${de("Sie")} 없이 답하세요.</p>
    `,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "질문 하나, 그다음 40초",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  werktag: { text: "바이에른 도시의 평일: 상점은 6:00부터 20:00까지 열 수 있음. Feierabend, 그다음 Abendbrot. 시간은 가족마다 다릅니다.", facts: () => M.DAYS.work.events.map(([n, h]) => [n, M.clock(h)]) },
  sonntag: { text: `일요일: 법에 따라 상점이 닫음. 지금도 많은 주의 본보기인 예전 연방 규정에서는 빵집이 최대 ${M.BAKERY_SUNDAY}시간까지 열 수 있었습니다.`, facts: () => M.DAYS.sun.events.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "Atlas를 위해 쓴 이야기. 미아와 아버지가 화해했다고 말하지 않고, 그것을 보여 줍니다.", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "추론과 그 단서" : p.clue > 0.5 && p.back < 0.5 ? "그것을 암시하는 줄" : "아직 없음"]]; } },
  chart: { text: `${M.BIKE.title}: ${M.BIKE.place}.`, facts: () => M.BIKE.rows.map(([a, b]) => [a, `${b}%`]) },
  trend: { text: "도표가 뒷받침하는 결론: 비율이 매번 오릅니다. 보도는 원인을 알려 줍니다.", facts: () => [['from', `${M.BIKE.rows[0][1]}%`], ['to', `${M.BIKE.rows.at(-1)[1]}%`]] },
  radio: { text: "오디오 보도: 오스트리아 그라츠의 기자와 학생(Atlas를 위해 씀).", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "새 주소 신고, 격식 있는 명령문 5개로. 빨간 것은 이유를 추론하도록 남겨 둡니다.", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["나서기", `${n} of ${M.STEPS.length}`], ['inferred', "은행과 회사가 요구합니다"]]; } },
  clause: { text: "절 두 개. denn 뒤에서는 동사가 두 번째에 머물고, weil 뒤에서는 절의 끝으로 갑니다.", facts: s => { const j = M.JOIN[M.turn(s, 'clause', M.JOIN.length).k]; return [[j.w, j.kind]]; } },
  modals: { text: "현재형의 Können, müssen, dürfen. ich와 er, sie, es에는 어미가 없고, 단수에서는 모음이 바뀝니다.", facts: s => { const k = M.turn(s, 'modal', 6).k; return [[M.PERSONS[k], M.MODALS.map(m => m.f[k]).join(' · ')]]; } },
  rule: { text: "일요일 규칙: 조동사는 두 번째, 부정사는 마지막.", facts: () => [['modal', M.RULE.words[M.RULE.modal]], ['infinitive', M.RULE.words[M.RULE.inf]]] },
  bag: { text: "장소. Wohin? in die Tasche(대격). Wo? in der Tasche(여격).", facts: () => [['prepositions', M.WECHSEL.join(', ')]] },
  book: { text: "책: 가방 속으로 움직일 때는 대격을, 그 안에 누워 있을 때는 여격을 취합니다.", facts: s => { const p = M.wechselU(M.U(s, 'wechsel')), q = M.PUT[p.rest > 0.5 ? 1 : 0]; return [[q.q, q.kase]]; } },
  psentence: { text: "문장: 관사만 격에 따라 바뀝니다.", facts: s => { const p = M.wechselU(M.U(s, 'wechsel')); return [['now', M.PUT[p.rest > 0.5 ? 1 : 0].words.join(' ')]]; } },
  strip: { text: "시간, 지금보다 조금 전부터 나중까지.", facts: () => [['present', "시간 표현이 있는 계획"], ['werden', "예측, 의도, 먼 미래"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: q.kind === 'werden' ? "werden + 부정사를 쓴 계획." : "현재 시제로 쓴 계획: 시간 표현이 미래로 만듭니다.", facts: () => [[q.de, q.en]] }])),
  pair: { text: "당신과 독자. 이 간격이 말투입니다. du는 가깝고 Sie는 멉니다.", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, `${t.open} … ${t.close}`]]; } },
  utterance: { text: "입으로 한 문장: 실수는 (말해 버렸으므로) 남고, 그 뒤에 고침이 따릅니다.", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "내 자료: 기사, 인터뷰, 차트.", facts: () => [['sources', '3']] },
  speaker: { text: "발표하는 나: 각 생각이 그 자료의 이름과 함께 나타납니다.", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "소리 내어 한 인용.", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `문화 비교: ${M.COMPARE.left}와(과) ${M.COMPARE.right}, 행마다 이어짐.`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "녹음된 대화 상대와 나.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "네 질문, 각각 두 번 들려주며 미리 보지 못함.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "답마다 사십 초: 네 문장쯤.", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
