// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the story, the guide, the audio scripts) is written for
// Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ja/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "聞く") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;
const red = t => `<b style="color:var(--red)">${t}</b>`;

export const PAGES = [
  {
    kicker: "第5章", title: "現代の生活", sub: "日常生活と、共同体どうしの比較",
    body: `
      <p class="lede">単元5は、人びとの今の暮らしについてです。学校と仕事、食と健康、スポーツ、メディア、旅行。コースが比較を求めるのも、ここです。</p>
      <p>この単元の CED の本質的な問いです。</p>
      <ul>${M.ESSENTIAL.map(([g, e]) => `<li>${de(g)} (${e})</li>`).join('')}</ul>
      <p>図は、バイエルンの町の2つの日を並べます。${de("ein Werktag")}(青)には、店は${M.clock(M.DAYS.work.shops[0])}から${M.clock(M.DAYS.work.shops[1])}まで開けてよく、人びとは仕事を終えて${de("Feierabend")}、つまり自分のものである夕べを迎え、多くの家族が${de("Abendbrot")}、パンとチーズと冷製の肉による冷たい夕食をとります。${de("ein Sonntag")}(赤)には、店は1日じゅう閉まります。パン屋が午前中の数時間だけ開くことがあり、午後は${de("Kaffee und Kuchen")}と散歩のための時間です。</p>
      <p>2006年から、ドイツの各州(${de("陸")})が、独自に営業時間を定めています。ベルリンは平日、店を終日開けることを認めていますが、バイエルンの法律(2025年8月から)では、20:00から6:00まで閉めることになっています。日曜日は違います。基本法は、日曜日を「労働からの休息と精神的向上の日」(${de("der Arbeitsruhe und der seelischen Erhebung")})として守っており、国内のほとんどすべての店が閉まります。</p>
      <p>勧められる文脈には、${M.CONTEXTS.join(', ')}があります。この章で必要な文法は、動詞が文末に来る節、話法の助動詞、2方向の前置詞、そして未来形です。</p>`,
    cam: { target: [ST.day, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'sonntag', look: {}, scene: 'day',
    fig: "平日と日曜日",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "行間を読む", sub: "物語が示すが、決して言わないこと",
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
    fig: "示す行と、裏づける行",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "2つの資料から結論を導く", sub: "グラフは何が起きたかを、音声はなぜかを語る",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the best conclusions need both sources.</p>
      <p>The chart (${M.BIKE.place}): ${de(M.BIKE.title)}.</p>
      ${rows(M.BIKE.rows, ([y, v]) => `<tr><td>${y}</td><td>${v}%</td></tr>`)}
      <p>The report, with a reporter and a student from Graz (written for Atlas; Austrian voices):</p>
      ${say(M.REPORT, "レポートを聞く", 'report', M.REPORT_LANG)}
      <p>The chart alone supports one conclusion: the share has risen every time, from ${M.BIKE.rows[0][1]}% to ${M.BIKE.rows.at(-1)[1]}% (the red line). The audio adds the cause the chart cannot give, ${de("der neue Radweg am Fluss")}, and the next step, more bike lanes to schools. Together they support a stronger conclusion: safe routes bring more students onto bikes.</p>
      <p>Listen for how numbers are spoken: ${de("nicht einmal jeder Fünfte")} (not even one in five: under 20%), ${de("fast jeder Dritte")} (almost one in three). And notice the student’s speech: ${de("fahr ich")} for ${de("fahre ich")}, the final <i>-e</i> dropped, as it often is in spoken German.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 40 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "棒を貫く傾向",
  },
  {
    kicker: '5.3 · instructional guidance', title: "指示の案内", sub: "手順と、手順が省く理由",
    body: `
      <p class="lede">手順の案内は、聞き取りの課題の型の1つです。だれかが何かのやり方を説明します。問いは、何をするか、どの順番か、そしてなぜかを尋ねます。</p>
      <p>ドイツで新しい住まいに引っ越した人は、新しい住所を届け出なければなりません。実際の規則(住民登録法 Bundesmeldegesetz:家主の確認書を添えて、2週間以内に届け出る)についての、Atlas のために書かれた案内です。</p>
      ${rows(M.STEPS, (st, i) => `<tr><td>${i + 1}</td><td lang="de">${st.de}</td><td>${st.en}</td></tr>`)}
      ${say(M.STEPS.map(st => ['A', st.de]), "案内を聞く", 'announcement')}
      <p>この手順は、${de("Sie")}を使った丁寧な命令形です。動詞が先頭に来て、次に${de("Sie")}が来ます(${de("Buchen Sie …")}、${de("Bringen Sie … mit")})。分離動詞にも注目しましょう。${de('mitbringen')}と${de('mitnehmen')}は分かれ、接頭辞${de('mit')}は文末に来ます。</p>
      <p>ステップ${M.STEP_INFER + 1}(赤)には理由がありません。それを推論することが求められています。${de("Meldebescheinigung")}は住所の証明で、銀行、雇い主、学校がそれを求めます。${de("Warum soll man die Meldebescheinigung aufbewahren?")}のような問いは、まさにそれを試します。</p>`,
    cam: { target: [ST.guide + 3.2, 0.6, 0], az: -6, el: 50, dist: 60 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "5つの手順、1つは推論で",
  },
  {
    kicker: '5.4 · word order with weil and denn', title: "文末の動詞", sub: "weil、dass、ob は動詞を文末へ送り、denn は送らない",
    body: `
      <p class="lede">ドイツ語は、規則で動詞の位置を決めます。主節では活用した動詞が2番目、従属節ではいちばん最後に来ます。</p>
      <p>図を見てください。2つの節は同じ語を共有していて、変わるのは接続の語(青)だけです。それとともに、動詞(赤)の位置が変わります。</p>
      ${rows(M.JOIN, j => `<tr><td lang="de">${M.MAIN} ${j.w} ${j.end ? `${M.CLAUSE[0]} ${M.CLAUSE[2]} ${red(M.CLAUSE[1])}` : `${M.CLAUSE[0]} ${red(M.CLAUSE[1])} ${M.CLAUSE[2]}`}.</td><td>${j.kind}</td></tr>`)}
      <p>従属接続詞は動詞を文末に送ります。${M.SUBORD.map(([a, b]) => `${de(a)} (${b})`).join(', ')}。等位接続詞は語順を変えません。${M.COORD.map(([a, b]) => `${de(a)} (${b})`).join(', ')}。</p>
      <ul>
        <li>${de("Ich glaube, dass sie morgen kommt.")}(彼女は明日来ると思います。)</li>
        <li>${de("Weißt du, ob der Laden heute offen ist?")}(今日、店は開いているかどうか知っていますか。)</li>
        <li>動詞が2つあるとき、活用した動詞がいちばん最後に来ます。${de("…, weil ich heute arbeiten muss.")}</li>
        <li>従属節が先頭に来ると1つの位置と数えられるので、次に主節の動詞が来ます。${de("Weil ich müde bin, bleibe ich zu Hause.")}</li>
      </ul>
      <p>日常の会話では、動詞を2番目に置いた${de('weil')}が聞こえます(${de("weil ich bin müde")})。試験では、動詞を文末に置いて書きましょう。</p>`,
    cam: { target: [ST.clause, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'clause', look: {}, scene: 'clause',
    fig: "weil のあと、動詞は文末へ滑る",
  },
  {
    kicker: '5.5 · modal verbs', title: "できる、しなければならない、してもよい", sub: "話法の助動詞は2番目、不定詞は最後",
    body: `
      <p class="lede">話法の助動詞は、許可、義務、能力を表します。規則や計画のことばです。決まった枠があります。助動詞は2番目の位置、不定詞は文末です。</p>
      <p>板は、そのうち3つを1人ずつ活用させます。単数形は母音が変わり、${de('ich')}と${de("er, sie, es")}には語尾がありません。</p>
      <table class="data"><tr><th></th>${M.MODALS.map(m => `<th lang="de">${m.v}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="de">${p}</td>${M.MODALS.map(m => `<td lang="de">${m.f[r]}</td>`).join('')}</tr>`).join('')}</table>
      <p>そのほかは次のとおりです。${[...M.MODALS, ...M.MORE_MODALS].map(m => `${de(m.v)} (${m.en})`).join(', ')}。</p>
      <p>板の下には、ドイツの日曜日の決まりがあります。${de(M.RULE.words.join(' ') + '.')}(${M.RULE.en})連邦の騒音規制は、住宅地で日曜と祝日は終日、平日は20:00から7:00まで、芝刈り機を禁じています。助動詞(赤)は2番目に、不定詞(青)は文末で待っています。</p>
      <p>2つの罠があります。${de("müssen nicht")}は<i>…する必要はない</i>という意味で(${de("Am Sonntag muss man nicht arbeiten")})、<i>…してはならない</i>は${de("nicht dürfen")}です。そして${de('möchten')}(したいのですが)は、丁寧に希望を言う形です。${de("Ich möchte einen Termin machen.")}</p>`,
    cam: { target: [ST.modal, 0, 1.2], az: 0, el: 56, dist: 34 }, lit: 'rule', look: {}, scene: 'modal',
    fig: "話法の助動詞を、人称ごとに",
  },
  {
    kicker: '5.6 · two-way prepositions', title: "どこへ、またはどこで", sub: "同じ前置詞で、2つの格",
    body: `
      <p class="lede">9つの前置詞は、どちらの格も取ります。${M.WECHSEL.map(de).join(', ')}。問いが決めます。${de('Wohin?')}(どこへ:ある場所へ向かう動き)は4格(対格)を取り、${de('Wo?')}(どこで:場所)は3格(与格)を取ります。</p>
      <p>図では、本がかばんの中へ飛び込み、冠詞のタイル(赤)は${de('die')}:4格(対格)になります。そこに収まると、タイルは青に変わり、${de('der')}:3格(与格)になります。</p>
      ${rows(M.PUT, p => `<tr><td lang="de">${p.q}</td><td lang="de">${p.words.map((w, i) => i === M.ART ? red(w) : w).join(' ')}</td><td>${p.kase}</td><td>${p.en}</td></tr>`)}
      <p>動詞は対になっていて、一方は置く(4格)、他方はそこにある(3格)です。</p>
      ${rows(M.PAIRS, ([a, b, e]) => `<tr><td lang="de">${a}</td><td lang="de">${b}</td><td>${e}</td></tr>`)}
      <p>縮約形は格を隠します。${de("in dem")} → ${de('im')}(3格)、${de("in das")} → ${de('ins')}(4格)、${de("an dem")} → ${de('am')}。だから${de("Ich gehe ins Kino")}ですが、${de("Ich bin im Kino")}です。</p>`,
    cam: { target: [ST.wechsel, 1.2, 1.8], az: -6, el: 34, dist: 44 }, lit: 'book', look: {}, scene: 'wechsel',
    fig: "かばんの中へ、そして中に",
  },
  {
    kicker: '5.7 · the future', title: "計画", sub: "時を表す語をつけた現在形、または werden",
    body: `
      <p class="lede">ドイツ語では、未来のことをたいてい現在形で話します。時を表す語が役目を果たします。${de("Werden")}+不定詞は、予測、意図、そしてもっと先の未来に使います。</p>
      <p>図は、3つの計画を時間軸に置きます。最初の2つ(青)は現在形で、3つ目(赤)は${de('werden')}を使います。</p>
      ${rows(M.PLANS, q => `<tr><td lang="de">${q.de}</td><td>${q.en}</td></tr>`)}
      <p>${de("Werden")}は不規則です。${M.PERSONS.map((p, i) => de(`${p.split(',')[0]} ${M.WERDEN[i]}`)).join(', ')}。話法の助動詞のように、2番目の位置に来て、不定詞を文末に送ります。${de("Ich werde nächstes Jahr in Wien studieren.")}</p>
      <p>用意しておきたい時を表す語です。${['morgen', 'übermorgen', "nächste Woche", "nächstes Jahr", "nach dem Abitur", "in zehn Jahren", 'bald'].map(de).join(', ')}。そのどれかを先頭に置くと、次に動詞が来ます。${de("Nächstes Jahr mache ich …")}</p>
      <p>プロジェクトの質疑応答で、未来についての問い(${de("Glaubst du, dass … in zwanzig Jahren …?")})は、これを示すチャンスです。${de("Ich glaube, dass Vereine wichtig bleiben werden, weil …")}</p>`,
    cam: { target: [ST.future + 2.5, 1.8, 0], az: -6, el: 24, dist: 50 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "時間軸の上の計画",
  },
  {
    kicker: '5.8 · register in writing', title: "親愛なるアンナへ、ご担当者様", sub: "書き出しと結びが、距離を決める",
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
    fig: "近く、そして遠く",
  },
  {
    kicker: '5.9 · self-correction', title: "言い間違いを声に出して直す", sub: "気づいて、そう言って、正しく言って、続ける",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction. In a recorded answer, a repaired slip shows control.</p>
      <p>In the figure the slip (red) stays, because it was said, and the repair (blue) follows: ${de(M.FIX.words.join(' '))}. The speaker began with ${de('habe')}, heard it, and switched to ${de('bin')}, because ${de('fahren')}, a verb of motion, forms its perfect with ${de('sein')}.</p>
      <p>Phrases for the repair: ${["Entschuldigung, …", "ich meine …", "besser gesagt …", "nein, …"].map(de).join(', ')}. And to hold the floor while you think, German fillers rather than English ones: ${M.FILLERS.map(de).join(', ')}.</p>
      <ul>
        <li>Repair only what changes the meaning or what you are sure of. Stopping to fix every ending kills fluency, which is its own rubric row.</li>
        <li>Never go back to the start of the sentence: repair the word and carry on.</li>
        <li>Silence and ${de('ähm')} cost more than a slip does.</li>
      </ul>
      ${one("Letztes Jahr habe ich, äh, bin ich mit meiner Familie nach Wien gefahren, und wir haben dort Freunde besucht.", "聞いてみよう: 言い間違いとその言い直し")}`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "言い間違いと、その訂正",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "話すときに出典を示す", sub: "資料の名前を挙げてから、使う",
    body: `
      <p class="lede">プロジェクトのプレゼンテーションと質疑応答では、名前を挙げた調査は、採点者が評価できる調査です。声に出す出典の示し方は、ひと言ですみます。</p>
      <p>図では、資料が1つずつ持ち上がり、そこからあなたへ糸が伸びます。</p>
      ${rows(M.CITES, ([g, e]) => `<tr><td lang="de">${g}</td><td>${e}</td></tr>`)}
      <p>これらの言い回しが引き起こす語順に気をつけましょう。${de("Laut")}は3格(与格)を取り、文を始めるので、動詞が続きます。${de("Laut Quelle 1 sind fast 30 Prozent …")}。${de('dass')}のあとは、動詞が文末に行きます。${de("Die Grafik zeigt, dass immer mehr Jugendliche mit dem Rad fahren.")}</p>
      <p>具体的にしましょう。${de("ein Artikel aus der „Kleinen Zeitung“")}や${de("ein Interview mit einer Lehrerin aus Graz")}のほうが、${de("eine Quelle")}よりも聞き手に多くを伝えます。そのうえで、それが何を示しているか、そしてあなたの主張にとってなぜ重要かを述べましょう。</p>`,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: "使うときに名前を挙げた資料",
  },
  {
    kicker: '5.11 · cultural comparison', title: "文化の比較をする", sub: "産物と産物、慣習と慣習、そしてその理由",
    body: `
      <p class="lede">プロジェクトの質疑応答では、少なくとも1つの答えでの文化の比較が評価されます。よい比較は、同じ種類のものどうしを比べ、その下にある視点にたどり着きます。</p>
      <p>図は、${M.COMPARE.left}を${M.COMPARE.right}と、行ごとに結びつけます。</p>
      <table class="data"><tr><th></th><th>${M.COMPARE.left}</th><th>${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.kind}</td><td>${r.a}</td><td>${r.b}</td></tr>`).join('')}</table>
      <p>ドイツ語で比較をするには、接続のことばが必要です。${["im Gegensatz zu", 'während', 'dagegen', "genauso wie", "ähnlich wie"].map(de).join(', ')}。${de("Während")}は従属接続詞なので、動詞は最後に行きます。${de("In Deutschland sind die Läden am Sonntag zu, während bei uns fast alles offen ist.")}</p>
      <p>スイスは、ここではドイツに近いです。チューリヒの生徒(スイスの声)です。</p>
      ${say(M.ZURICH, "聞こう:チューリヒの日曜日", 'interview', M.ZURICH_LANG)}
      <p>公平にしましょう。${de("in meiner Gemeinde")}や${de("in meiner Familie")}と言い、「アメリカでは」と言ってはいけません。視点(${de("Das zeigt, dass …")})で終わる比較は、文化理解の点を得られます。</p>`,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "2つの日曜日を、行ごとに結びつける",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "プロジェクトのQ&Aを詳しく", sub: "4つの質問、各40秒",
    body: `
      <p class="lede">プロジェクトのプレゼンテーションのあと、録音された対話相手が、見たことのない質問を4つします。各質問は2回流れ、${M.QA.seconds}秒間で答えます。${M.QA.points}点で、試験の15%を占めます。</p>
      ${say(M.QA.intro, "聞く：自己紹介", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `問い${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>40秒を埋める形:${M.QA.shape.join(' → ')}。最初の文で答え、理由を述べ(${de("weil …")}、動詞は最後)、調べたことからの例(${de("Laut …")})を挙げ、それを視点や自分の地域に結びつけます。</p>
      <table class="data"><tr><th>採点基準の項目</th><th>点</th><th>何が点になるか</th></tr>${M.QA.rubric.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}</table>
      <p>質問3は、はっきりと比較を求めています。質問4は未来について尋ねるので、${de('werden')}か${de('dass')}節が必要です。対話相手の言葉づかいに合わせましょう。これらの質問は${de('du')}と言っているので、知っている先生に答えるように、丁寧に、しかし${de("Sie")}は使わずに答えます。</p>`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "1つの質問、そして40秒",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  werktag: { text: "バイエルンの町の平日:店は6:00から20:00まで開けてよい。Feierabend、そして Abendbrot。時間は家族によって違います。", facts: () => M.DAYS.work.events.map(([n, h]) => [n, M.clock(h)]) },
  sonntag: { text: `日曜日:店は法律で閉まる。いまも多くの州の手本である、旧連邦の規則では、パン屋は最大${M.BAKERY_SUNDAY}時間開けることができた。`, facts: () => M.DAYS.sun.events.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "Atlas のために書かれた物語。ミアと父親が仲直りしたとは書かれていません。示しているのです。", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "推測と、その手がかり" : p.clue > 0.5 && p.back < 0.5 ? "それを示唆する行" : "まだなし"]]; } },
  chart: { text: `${M.BIKE.title}: ${M.BIKE.place}.`, facts: () => M.BIKE.rows.map(([a, b]) => [a, `${b}%`]) },
  trend: { text: "グラフが支える結論:割合は毎回上がる。レポートが原因を与えています。", facts: () => [['from', `${M.BIKE.rows[0][1]}%`], ['to', `${M.BIKE.rows.at(-1)[1]}%`]] },
  radio: { text: "音声レポート:レポーターと、オーストリアのグラーツの生徒(Atlas のために書かれたもの)。", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "新しい住所の届け出を、5つの丁寧な命令形で。赤いものは、理由を推論に任せています。", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["出る手順", `${n} of ${M.STEPS.length}`], ['inferred', "銀行や雇い主が求める"]]; } },
  clause: { text: "2つの節。denn のあとでは動詞は2番目のまま、weil のあとでは節の最後に行く。", facts: s => { const j = M.JOIN[M.turn(s, 'clause', M.JOIN.length).k]; return [[j.w, j.kind]]; } },
  modals: { text: "Können、müssen、dürfen の現在形。ich と er、sie、es には語尾がなく、単数では母音が変わる。", facts: s => { const k = M.turn(s, 'modal', 6).k; return [[M.PERSONS[k], M.MODALS.map(m => m.f[k]).join(' · ')]]; } },
  rule: { text: "日曜日の決まり:助動詞は2番目、不定詞は最後。", facts: () => [['modal', M.RULE.words[M.RULE.modal]], ['infinitive', M.RULE.words[M.RULE.inf]]] },
  bag: { text: "場所。Wohin? in die Tasche(4格、対格)。Wo? in der Tasche(3格、与格)。", facts: () => [['prepositions', M.WECHSEL.join(', ')]] },
  book: { text: "本:かばんの中へ動くときは4格(対格)、中に収まっているときは3格(与格)を取る。", facts: s => { const p = M.wechselU(M.U(s, 'wechsel')), q = M.PUT[p.rest > 0.5 ? 1 : 0]; return [[q.q, q.kase]]; } },
  psentence: { text: "文:変わるのは冠詞の格だけ。", facts: s => { const p = M.wechselU(M.U(s, 'wechsel')); return [['now', M.PUT[p.rest > 0.5 ? 1 : 0].words.join(' ')]]; } },
  strip: { text: "時間。今より少し前から、あとまで。", facts: () => [['present', "時を表す語をつけた計画"], ['werden', "予測、意図、遠い未来"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: q.kind === 'werden' ? "werden + 不定詞を使った計画。" : "現在形の計画:時を表す語が未来にする。", facts: () => [[q.de, q.en]] }])),
  pair: { text: "あなたと読み手。その隔たりが言葉づかいです。du なら近く、Sie なら遠い。", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, `${t.open} … ${t.close}`]]; } },
  utterance: { text: "話された文: 言い間違いは残り(言ってしまったので)、言い直しがそれに続く。", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "あなたの資料: 記事、インタビュー、グラフ。", facts: () => [['sources', '3']] },
  speaker: { text: "あなたが発表する: それぞれの考えが、出典の名前とともに届く。", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "声に出して言う出典。", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `文化の比較: ${M.COMPARE.left}と${M.COMPARE.right}を、行ごとに結ぶ。`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "対話相手(録音)と、あなた。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "4つの質問。それぞれ2回聞けて、事前には見られない。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "各答えに四十秒: 4文ほど。", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
