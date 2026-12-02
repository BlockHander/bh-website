// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ja/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "聞く") => say([['A', M.nb(t)]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="fr">${k}</td><td>${v}%</td></tr>`).join('');

export const PAGES = [
  {
    kicker: "第1章", title: "家族と地域社会", sub: "フランス語圏と、このコースの進め方",
    body: `
      <p class="lede">AP French は、意思疎通のためのコースです。読んだり聞いたりしたフランス語を理解し、実際の場所での実際の暮らしについて、自分の考えを伝えます。</p>
      <p>フランス語は${M.COUNTRIES}か国で公用語で、5大陸にまたがっています。図は、地域ごとに光らせます: ${M.REGIONS.map(r => fr(r.fr)).join(', ')}。${M.OFF_MAP.join(', ')}は小さすぎて描けません。次に青で、公用語ではないものの、フランス語が日常生活の一部になっている場所を示します: マグレブ(モロッコ、アルジェリア、チュニジア)、マリ、ブルキナファソ、ニジェール(2023年から2025年の間に自国語を公用語にし、フランス語を作業言語として残しました)、そしてルイジアナです。国際フランコフォニー機構は、2022年のフランス語話者を${M.SPEAKERS} million人と数えました。</p>
      <p>College Boardは、このコースを3つの<b>コミュニケーションの型</b>の上に組み立てています:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>6つの単元は、文法の章ではなくテーマです: ${M.UNITS.join(', ')}。文法は、課題に役立つところで教えます。ここでの各章は、1つのテーマ、その学習目標、課題の種類ごとの読み物と音声、そしてその課題に必要な文法を取り上げます。</p>
      <p>単元1の問い: ${fr("Quels sont quelques aspects importants des valeurs familiales et de la vie de famille dans les sociétés francophones ?")}(フランス語圏の社会で、家族の価値観と家庭生活について大切な点は何か?)そして${fr("Comment les familles et les communautés vivent-elles le monde d’aujourd’hui ?")}</p>`,
    cam: { target: [ST.map + 2.8, 0, -1], az: 0, el: 64, dist: 90 }, lit: 'r0', look: {}, scene: 'map',
    fig: "フランス語が話されている地域",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "産物、実践、視点", sub: "人が作るもの、すること、そしてその理由",
    body: `
      <p class="lede">試験の文化に関する問題はすべて、CEDが正確に定義した3つの言葉に行きつきます。</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b>（${fr(p.fr + 's')}）：${p.def}。</li>`).join('')}</ul>
      <p>図は、セネガルの例を1つ組み立てます。生まれた赤ちゃんの命名式、${fr("le baptême")}、ウォロフ語で${fr('ngénte')}と呼ばれるものです。<b>産物</b>(青)は${M.PPP[0].eg}です。<b>実践</b>: ${M.PPP[1].eg}。同じ名前を持つ子は、その人の${fr('homonyme')}です。この2つの下にあるのが<b>視点</b>(赤)です: ${M.PPP[2].eg}。</p>
      <p>視点は、ほかの2つが立つ地面として描かれています。採点ガイドラインがそう扱っているからです。プロジェクトの発表では、文化理解で高得点を取るには、文化的な視点と産物や実践との関係を示す例が必要です。お粥を描写しても得点はわずかです。赤ちゃんが隣人の前で名づけられるのは、子どもが共同体のものだからだ、と説明すれば得点になります。</p>
      <p>どんな例でも自分で試してみましょう。物(産物)、習慣(実践)、そしてそれらを説明する信念(視点)を挙げます。最初の2つしか挙げられないなら、説明ではなく描写をしただけです。</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "視点の上に立つ実践",
  },
  {
    kicker: '1.2 · the main idea', title: "主旨をつかむ読み方", sub: "記事: 何についてで、なぜ書かれたのか",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas (the family is hypothetical):</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene (who lives where); sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${fr(M.ARTICLE.lines[M.ARTICLE.main])} (For them, living together is not a burden but a way of looking after one another.) Everything after it shows that care in action.</p>
      <p>Three habits for main-idea questions (${fr("Quelle est l’idée principale de l’article ?")}, ${fr("Quel est le but de l’article ?")}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the quotation at the end (${fr("« Ici, personne n’est seul »")}) restates the main idea in a speaker’s words.</li>
        <li>A choice that is true of one sentence is a detail, not the main idea.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${fr('informer')}, ${fr('persuader')}, ${fr('critiquer')}, ${fr('promouvoir')} (promote), ${fr('comparer')}, ${fr('décrire')}.</li>
      </ul>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "記事が述べている文",
  },
  {
    kicker: '1.3 · supporting details', title: "裏づけとなる細部", sub: "設問が求める事実を探す",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${fr("Selon l’article, …")} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${fr("Qui aide les enfants à faire leurs devoirs ?")} The article says ${fr("va chercher les enfants à l’école et les aide")}; a choice might say ${fr("s’occupe des enfants après l’école")}. Both point to the grandmother.</li>
        <li>${fr("Comment paient-ils les dépenses de la maison ?")} ${fr("Elles sont partagées entre les deux couples")}: the two couples split them.</li>
        <li>${fr("Quand commence le déjeuner du dimanche ?")} ${fr("À quatorze heures")}: at 2 p.m. French schedules use the 24-hour clock, so ${fr("dix-neuf heures")} is 7 p.m.</li>
      </ul>
      <p>Expect the paraphrase. The exam rewards recognizing the same fact in different words, so a choice that repeats the article’s exact words is often a trap aimed at a different detail.</p>
      <p>Words worth knowing from this article: ${fr("le quartier")} (neighborhood), ${fr("prendre soin de")} (to take care of), ${fr("faire les courses")} (to do the grocery shopping), ${fr("les commerçants")} (shopkeepers), ${fr("les dépenses")} (expenses).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "それを示す細部",
  },
  {
    kicker: '1.4 · promotional material', title: "宣伝資料", sub: "チラシ: 誰に向けて、何を求めているか",
    body: `
      <p class="lede">宣伝資料は、読解の4つの課題タイプの1つです。売り込んだり誘ったりする広告、チラシ、パンフレット、ウェブページがそれにあたります。</p>
      <p>ブリュッセルのこのチラシは、Atlas のために書かれたものです(この地域センターは架空です):</p>
      ${passage(M.FLYER.lines)}
      <p>その目的(赤く光る部分)は${M.FLYER.purpose + 1}行目にあります。祖父母と孫を誘って、家族のレシピを一緒に料理しようというものです。${fr('tu')}(${fr("Ta grand-mère")}、${fr("Viens")})で孫に直接語りかけ、例はベルギーのものです: ${fr("la carbonnade")}、ビールでじっくり煮込んだ牛肉。</p>
      <p>宣伝の文章は、短い行に細部を詰め込みます。そして問題は、その細部を問います。いつか(${fr("le samedi de 10 h à 12 h")}。フランス語は時刻を${fr("10 h")}と書きます)、いくらか(${fr('gratuit')})、申し込み方(${fr("à l’accueil ou par téléphone")})、何組か(${M.FLYER.pairs}組)。小さな文字も読みましょう。${fr("places limitées")}(定員あり)のような行は、問題が推測を求める種類の行です(早めに申し込む)。</p>`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "チラシが求めていること",
  },
  {
    kicker: '1.5 · audio and chart', title: "音声と図表", sub: "調査が隣にあるラジオのレポート",
    body: `
      <p class="lede">音声とグラフは、リスニングの課題タイプです。グラフを読み、同じ話題の音声資料を聞いて、それぞれについて、そして両方を合わせて問われます。</p>
      <p>グラフ(ケベック・シティの${M.SURVEY.n}家族への仮想の調査):</p>
      <table class="data"><tr><th lang="fr">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>次は、レポーターと住民が出てくるレポートです(Atlas のために書かれたもの。ケベックの声):</p>
      ${say(M.REPORT, "レポートを聞く", 'report', M.REPORT_LANG)}
      <p>音声がグラフをどう扱うかに注目しましょう。${M.SURVEY.rows[0][1]}%を言葉にし(${fr("près de deux familles sur trois")}、ほぼ3人に2人)、低い棒(図では赤)を取り上げます: ${fr("moins d’une famille sur quatre")}が近所の活動に参加する(${M.SURVEY.rows[M.CHART_KEY][1]}%)。そのあと住民が、グラフには示せない理由を述べます: ${fr("la semaine, on travaille fort")}。</p>
      <p>ケベックのフランス語は、言葉に表れます。${fr("le souper")}は夕食です(ケベックでは、ベルギーやスイスと同じく、${fr("déjeuner, dîner, souper")}が朝食、昼食、夕食です)。${fr("travailler fort")}は懸命に働くこと、${fr('pis')}は${fr('puis')}(そのとき)の話し言葉の形です。資料を組み合わせる問題(${fr("Selon le tableau et l’audio, …")})は、まさにこれを評価します。グラフからは数字、声からは説明です。</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "レポートが語る棒",
  },
  {
    kicker: '1.6 · agreement', title: "格・数・性の一致", sub: "名詞から外へ広がる、性と数",
    body: `
      <p class="lede">In French the noun decides, and the words around it agree. Use a variety of grammatical structures, and agreement is the one every sentence needs.</p>
      <p>The figure’s tiles each carry two studs, one for <b>gender</b> and one for <b>number</b>; a red stud is feminine or plural. Watch the noun (blue) change first, then the article, the adjective and the verb follow it, their endings in red:</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="fr">${f.words.join(' ')}</td><td>${f.g === 'f' ? 'feminine' : 'masculine'}, ${f.n === 'p' ? 'plural' : 'singular'}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Articles</b>: ${fr("le, la, l’, les")}; ${fr("un, une, des")}. ${fr("Le")} and ${fr('la')} become ${fr('l’')} before a vowel: ${fr("l’oncle, l’amie")}.</li>
        <li><b>Adjectives</b> add ${fr('-e')} for the feminine and ${fr('-s')} for the plural, with patterns: ${fr("-eux → -euse")} (${fr("généreux, généreuse")}), ${fr("-if → -ive")} (${fr("sportif, sportive")}). An adjective already in ${fr('-x')} or ${fr('-s')} keeps its form in the masculine plural.</li>
        <li>A few adjectives have a third form before a vowel sound: ${M.BEAU.map(([a, b]) => `${fr(a)} (${b})`).join(', ')}. ${fr("Nouveau")} (${fr('nouvel')}) and ${fr('vieux')} (${fr('vieil')}) work the same way.</li>
        <li><b>Verbs</b> agree in number and person with the subject: ${fr('cuisine')}, ${fr('cuisinent')}. Listen to them, though: the two sound the same. Much French agreement is written, not heard, so check it on the essay even when your ear does not catch it.</li>
        <li>A mixed group takes the masculine plural: ${fr("les grands-parents")}, ${fr("mes cousins")} for cousins of both sexes.</li>
      </ul>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: "名詞が変わり、まわりの語がそれに続く",
  },
  {
    kicker: '1.7 · être and avoir', title: "Être と avoir", sub: "「である」と「持つ」、そして、もう一方を使う場面",
    body: `
      <p class="lede">フランス語でいちばんよく使う2つの動詞です。どちらも不規則で、どちらも英語の感覚では意外な場面で使われます。</p>
      <p>ボードは、両方を現在形で、人称ごとに活用させます:</p>
      <table class="data"><tr><th></th><th lang="fr">être</th><th lang="fr">avoir</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="fr">${p}</td><td lang="fr">${M.ETRE[i]}</td><td lang="fr">${M.AVOIR[i]}</td></tr>`).join('')}</table>
      <p>英語が<i>to be</i>と言うところで、フランス語はよく<i>to have</i>と言います:</p>
      <table class="data">${M.USES.map(u => `<tr><td>${u.verb}: ${u.use}</td><td lang="fr">${u.fr}</td><td>${u.en}</td></tr>`).join('')}</table>
      <p>定番の間違いは年齢です: ${fr("J’ai seize ans")}であって、${fr("je suis seize")}は決してありません。ほかにも、ひとまとまりで覚えるもの: ${fr("avoir chaud, avoir soif, avoir peur, avoir raison, avoir tort, avoir envie de")}。${fr('être')}のあとに職業や国籍が来ると、フランス語は冠詞を落とします(${fr("Elle est avocate")})。しかし${fr('c’est')}のあとでは冠詞を残します(${fr("C’est une avocate")})。</p>
      <p>${fr("On")}(一般の人、または会話では「私たち」)は、3人称単数を取ります: ${fr("on est")}、${fr("on a")}。話し言葉では、${fr('nous')}よりも${fr('on')}のほうがはるかによく耳にします。</p>`,
    cam: { target: [ST.board, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'board',
    fig: "Être と avoir、人称ごとに",
  },
  {
    kicker: '1.8 · family vocabulary', title: "家族を呼ぶ", sub: "親族と、血縁を超えたつながり",
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs.</p>
      <p>The figure walks a red line from ${fr('moi')} (blue) to each relative in turn: ${M.WALK.map(k => fr(M.TREE.find(t => t.key === k).fr)).join(', ')}.</p>
      <table class="data">${M.TREE.filter(t => t.key !== 'moi').map(t => `<tr><td lang="fr">${t.fr}</td><td>${t.en}</td></tr>`).join('')}${M.MORE.map(([a, b]) => `<tr><td lang="fr">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>Three notes for using them:</p>
      <ul>
        <li>${fr('Beau-')} and ${fr('belle-')} name both the in-law and the step-relative: ${fr("mon beau-père")} is my husband’s or wife’s father, or my mother’s husband. Context decides; ${fr("la famille recomposée")} is a blended family.</li>
        <li>Possessives agree with the thing owned, not the owner: ${fr("sa mère")} is his mother or her mother. Before a vowel ${fr('ma')} becomes ${fr('mon')}: ${fr("mon amie, mon arrière-grand-mère")}.</li>
        <li>${fr("Le parrain")} and ${fr("la marraine")} are chosen at a baptism or another milestone, and in many families the bond lasts a lifetime. It is a practice that shows a perspective: family is made by commitment as well as by birth.</li>
      </ul>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 34 }, lit: 'walk', look: {}, scene: 'tree',
    fig: "「moi」から各親族へ",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "好きなことと考えを言う", sub: "aimer、adorer、détester と、それらが取る冠詞",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first rule is about the article.</p>
      <p>To say what you eat, French uses the partitive (${fr("des, du, de la")}); to say what you like, it uses the definite article (${fr("le, la, les")}), because a taste is about the thing in general. In the figure the verb (blue) becomes one of liking, and the article (red) follows it: ${M.LIKE.map(g => `${fr(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>${fr("Aimer, adorer, détester, préférer")} all take ${fr("le, la, les")}: ${fr("Ma sœur déteste le poisson")}.</li>
        <li>In the negative, the definite article stays (${fr("Je n’aime pas le café")}) but ${fr("des, du, de la")} become ${fr('de')} (${fr("Je ne bois pas de café")}).</li>
        <li>An infinitive follows directly: ${fr("Mes grands-parents adorent danser")}.</li>
      </ul>
      <p>Openers for an opinion, from tastes to positions: ${M.OPINION.map(fr).join(', ')}. ${fr("Je pense que")} and ${fr("je trouve que")} take the indicative; on the speaking tasks, an opinion with a reason (${fr("parce que…")}) and an example is worth far more than the opinion alone.</p>
      ${one("Mes grands-parents adorent danser, mais moi, je préfère les fêtes tranquilles.", "聞いてみよう: 対比のある意見")}`,
    cam: { target: [ST.opinion, 0.6, 0.4], az: 0, el: 42, dist: 28 }, lit: 'osentence', look: {}, scene: 'opinion',
    fig: "冠詞は、好みを表す動詞に続く",
  },
  {
    kicker: '1.10 · circumlocution', title: "ことばが出てこないとき", sub: "迂言法と言い換え",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure, a speaker doesn’t know the French for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${fr(`${M.GAP.before[0]} ${M.GAP.fill.join(' ')} ${M.GAP.before[1]}`)}</p>
      <p>(There are names for it, and they differ by place: ${fr("une auberge espagnole")} in France, ${fr("un repas-partage")} in Québec. The description works everywhere.)</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="fr">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric rewards this. A French description, even a clumsy one, keeps you in the language; an English word drops you out of it.</p>
      <p>Paraphrase is the same move for sentences: if you start a structure you can’t finish, restart with a simpler one (${fr("Enfin, je veux dire…")}).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 46 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "ことばがあるはずの場所に説明",
  },
  {
    kicker: '1.11 · pronunciation', title: "発音", sub: "黙字、リエゾン、鼻母音",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. In French the hard part is what you leave out.</p>
      <p>The figure raises, a word at a time, the piece each rule is about:</p>
      <table class="data">${M.SOUNDS.map(w => `<tr><td lang="fr">${w.parts.join('·')}</td><td>${w.rule}: ${w.why.replace(/^[^:]+: /, '')}</td><td>${one(w.word, "聞く")}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Silent finals.</b> Most final consonants are not said (${fr("petit, grand, les")}), but c, r, f, l usually are (${fr("avec, bonjour, neuf, avril")}). A final ${fr('-e')} without an accent is silent too, and it is what makes the consonant before it heard: ${fr('petit')} (pe-ti) but ${fr('petite')} (pe-tit).</li>
        <li><b>Liaison</b> links a silent final consonant to a following vowel inside a group: ${fr("les enfants")} (lé-zan-fan), ${fr("nous avons")}, ${fr("un ami")}. Never across ${fr('et')}: ${fr("mon frère et / elle")}.</li>
        <li><b>Nasal vowels</b>: ${M.NASALS.map(([a, b]) => `${fr(b)}の${fr(a)}`).join('; ')}. The n or m only marks the vowel; say it and you sound English.</li>
        <li><b>Stress</b> falls on the last syllable of each group of words, not on each word: ${fr("ma famille | habite à Dakar")}.</li>
      </ul>`,
    cam: { target: [ST.sound - 0.6, 0.5, 0.4], az: 0, el: 52, dist: 38 }, lit: 'w1', look: {}, scene: 'sound',
    fig: "各規則が対象にする部分",
  },
  {
    kicker: '1.12 · the Project Q&A', title: "プロジェクトQ&amp;A", sub: "4つの質問、それぞれ2回聞き、各40秒",
    body: `
      <p class="lede">The exam’s interpersonal task: after your Project Presentation, a recorded interlocutor asks you four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth 15% of the exam (${M.QA.points} points).</p>
      <p>Here is a practice set, on a presentation about family celebrations:</p>
      ${say(M.QA.intro, "聞く：自己紹介", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `問い${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a cultural comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer the question asked in your first sentence, then support it: a reason and an example from your research.</li>
        <li>Plan for the comparison. Question 3 asks for one outright: ${fr("Dans ma communauté, par contre, …")} (In my community, on the other hand).</li>
        <li>Fill the 40 seconds. A strong answer is four or five sentences.</li>
        <li>Answer in the register you are asked in: the interlocutor says ${fr('vous')}, so keep your answer polite too.</li>
        <li>Correct yourself out loud when you hear a slip (${fr("… pardon, je voulais dire …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "溝をまたぐ質問",
  },
  {
    kicker: "試験 · 多肢選択", title: "多肢選択のしくみ", sub: "十一組、各5問",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in French.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that asks you to go beyond the source: ${fr("Quelle question serait appropriée pour…?")} (what would be a good question to ask the author) or which title would suit a report on the same topic.</p>
      <p>Habits that pay:</p>
      <ul>
        <li>Read the introduction line of each source: it names the topic, the kind of source and where it is from.</li>
        <li>Preview the questions before the audio plays, so you listen for something.</li>
        <li>Answers follow the order of the source; the last question is usually about the whole.</li>
      </ul>`,
    cam: { target: [ST.sets, 1.6, 0.6], az: -10, el: 24, dist: 26 }, lit: 'five', look: {}, scene: 'sets',
    fig: "1つの資料、5つの問い",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "大西洋世界: ヨーロッパ、アフリカ、南北アメリカ。フランス語は、フランスとベルギーから、北アメリカ、カリブ海、アフリカ、インド洋の植民地帝国を通じて広がりました。", facts: () => [["公用語である国・地域", `${M.COUNTRIES} countries`], ["話者(OIF、2022年)", `${M.SPEAKERS} million`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.fr}).`, facts: () => [['countries', r.has.join(', ').replace('Central African Rep.', 'Central African Republic').replace('Dem. Rep. Congo', 'Democratic Republic of the Congo').replace('Eq. Guinea', 'Equatorial Guinea').replace('Congo,', 'Republic of the Congo,')]] }])),
  wide: { text: "公用語ではない日常のフランス語: マグレブでは学校、ビジネス、メディアの言語です。マリ、ブルキナファソ、ニジェールは作業言語として残しています。ルイジアナでは継承語で、フランス語イマージョン校で教えられています。", facts: () => [['places', "モロッコ、アルジェリア、チュニジア、マリ、ブルキナファソ、ニジェール、ルイジアナ"]] },
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.fr}）：${p.def}。`, facts: () => [['here', p.eg]] }])),
  article: { text: "Atlas のために書かれた記事。主旨は1文目ではなく2文目で、残りはそれを示す細部です。", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "主旨とその細部" : p.main > 0.5 && p.back < 0.5 ? "主旨" : "まだなし"]]; } },
  flyer: { text: "Atlas のために書かれたチラシ: 宣伝資料。目的の行が誘い、小さな行が、問題が問う細部を担っています。", facts: () => [['places', `${M.FLYER.pairs} pairs`], ['cost', "gratuit(無料)"]] },
  chart: { text: `${M.SURVEY.n}家族への調査(仮想): 日曜日に何をするか。複数回答ができたため、棒の合計は100%を超えます。`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "報告が取り上げる行: 近所の活動。参加するのは、4家族に1家族に満たない。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "音声資料: レポーターと住民。Atlas のために書かれ、ケベックのフランス語で読まれています。", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "タイルになった文。名詞(青)が性と数を決め、冠詞と形容詞は両方に一致し、動詞は数に一致します。留め具: 性、そして数。赤は女性または複数です。", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')]]; } },
  conj: { text: "現在形の être と avoir。avoir は、年齢、空腹、のどの渇き、寒さ、必要、恐れも表します: j’ai seize ans, j’ai faim.", facts: s => { const k = M.turn(s, 'board', 6).k; return [[M.PERSONS[k], `${M.ETRE[k]} · ${M.AVOIR[k]}`]]; } },
  family: { text: "三世代の家族: うしろに祖父母、次にその子どもたち、次に孫たち。", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "「moi」から1人の親族への関係を、話し手が呼ぶとおりに示します。", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.fr, t.en]]; } },
  osentence: { text: "adorer を使った意見。好みを表す動詞は、そのもの全般について語るので、冠詞は des ではなく le、la、les です。", facts: s => { const p = M.likeU(M.U(s, 'opinion')); return [['now', M.LIKE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "言い換え：ことばがあるはずの場所に説明を置いて、文が続く。", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `話し手が知らない言葉(「${M.GAP.missing}」)。英語に切り替えると要点を失い、説明すれば保てます。`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.SOUNDS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.rule}.`, facts: () => [["部分", w.parts[w.at]], ['rule', w.why]] }])),
  people: { text: "対話の相手（録音）とあなた。各質問は2回聞き、40秒で答える。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "事前には見られない4つの質問。少なくとも1つは文化の比較を促す。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "1組の資料: 読解の部では文章(記事、グラフ、文学作品、広告)、リスニングの部では録音です。", facts: () => [["試験の組", `${M.EXAM.sets}`]] },
  five: { text: "1組に5つの問題があり、すべてフランス語で、資料の順に並んでいます。", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
