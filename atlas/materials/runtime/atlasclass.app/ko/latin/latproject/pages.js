// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library, Ovid, Metamorphoses 8); every English translation is
// written for Atlas, literal enough to check word by word, and says so. The project's facts and points are the CED's
// (Course Project, pp. 171-175; scoring guideline for FRQs 4 and 5; Exam Overview, p. 225), through model.js.
import * as M from './model.js';
import { ST, geoAt, ROW_Y } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Atlas를 위해 쓴 번역.";
const poem = (a, b, en) => `<ol class="passage" start="${a}" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${M.OV(a, b).map(l => `<li>${l.text}</li>`).join('')}</ol>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(`오비디우스, <i>변신 이야기</i> 8.${a}${b > a ? `–${b}` : ''} (The Latin Library). ${AT}`)}`;
const la = t => `<span class="la"><i>${t}</i></span>`;
const scanned = k => { const r = M.SCAN[k]; return `<p style="font: 15px/1.6 var(--mono); color: var(--strong)">${r.feet.map(f => f.map(i => r.syl[i].t).join('·')).join(' | ')}<br>${r.feet.map(f => f.map((i, j) => (f.length === 3 && j > 0) ? '˘' : '¯').join(' ')).join(' | ')}</p>`; };
const P = M.PROJECT;

export const PAGES = [
  {
    kicker: "6단원", title: "라틴 시와 과정 프로젝트", sub: "즉석에서 읽는 시, 오비디우스의 다이달로스, 그리고 프로젝트 에세이",
    body: `
      <p class="lede">마지막 단원은 두 부분으로 이루어져 있습니다. 교사가 고른 라틴 시를 즉석에서 읽는 것, 그리고 과정 프로젝트로, 꼼꼼히 공부해 시험에서 글로 쓰는 새 지문 넷입니다.</p>
      <p>객관식의 절반은 <b>초견 독해</b>입니다. 52문제 중 26문제가 플리니우스, 베르길리우스 등의 작가가 쓴, 보지 못한 지문에서 나오며, 일부는 시험을 위해 쓰인 글입니다. 그중 시는 대개 장단단격 육보격입니다. 그래서 이 장은 시험이 요구하는 방식대로 시를 읽습니다. 해설 없이 한 행씩, 어미와 운율에서 출발해서.</p>
      <p>이 장의 시는 CED가 권하는 교사 선택 시 읽기 중 하나인 오비디우스의 <b>다이달로스와 이카로스</b> 이야기(<i>변신 이야기</i> 8.183–235)입니다. 오비디우스(기원전 43년–기원후 17년)는 베르길리우스보다 한 세대 아래였고, 기원후 8년경에 완성한 <i>변신 이야기</i>는 <i>아이네이스</i>와 같은 운율의 변신 서사시이지만, 더 빠르고 재치 있으며 제국보다 감정에 더 관심이 많습니다. 그림은 비행을 따라갑니다. 크레타에서 북쪽으로, 델로스와 파로스를 뒤로하고 왼쪽에 사모스, 오른쪽에 레빈토스와 칼림네를 두고 가다가, 이카로스가 너무 높이 올라 자기 이름을 딴 바다로 떨어집니다.</p>
      <p>그다음이 <b>과정 프로젝트</b>(CED 6단원)입니다. 매년 여름 공개되는 출제 범위 밖의 지문 ${P.passages}개(산문 ${P.prose}개, 시 ${P.poetry}개), 수업 중 점검 2번, 그리고 시험의 서술형 문제 4번과 5번입니다. 합하면 ${M.PROJECT_PTS}점이며 AP 점수의 ${M.PROJECT_WEIGHT}%입니다.</p>
    `,
    cam: { target: geoAt(25.8, 37.0, 0), az: 0, el: 62, dist: 44 }, lit: 'flight', look: {}, scene: 'map',
    fig: "크레타에서의 비행",
  },
  {
    kicker: '6.1', title: "시를 즉석에서 읽기", sub: "먼저 동사, 그다음 어미, 그다음 운율",
    body: `
      <p class="lede">처음 보는 시행은 여러 번에 나누어 읽습니다. 동사를 찾고, 모든 어미를 짝지은 다음, 어미가 열어 둔 부분은 운율이 정하게 합니다.</p>
      ${poem(188, 189, "그는 말했고, 알려지지 않은 기예로 마음을 보내며 자연을 새롭게 만든다. 그는 깃털을 차례로 놓기 때문이다 …")}
      <ol>
        <li><b>동사</b>(빨강): ${la('dixit')}, ${la('dimittit')}. 어미가 주어를 알려 줍니다. 그, 곧 다이달로스.</li>
        <li><b>어미</b>: ${la('animum')}은 대격으로 ${la('dimittit')}의 목적어입니다. ${la('ignotas')}와 ${la('artes')}(파랑)는 둘 다 여성 복수 대격이므로 짝을 이루어 “알려지지 않은 기예”가 되고, 대격을 취하는 ${la('in')}은 “~ 속으로”를 뜻합니다. 이 짝이 행의 뒷부분을 틀 짓는데, 오비디우스와 베르길리우스가 모두 좋아하는 패턴입니다.</li>
        <li><b>운율</b>: 어미가 두 가지일 수 있을 때는 운율을 나누어 보세요. 끝의 -a는 주격에서는 단음이고 단수 탈격에서는 장음이며, 운율이 어느 쪽인지 알려 줍니다.</li>
      </ol>
      <p>효과를 보는 다른 습관들: <b>분사</b>는 명사에 속하며 흔히 절 하나를 감추고 있습니다(${la("motaque pependit in aura")}, “그는 자신이 움직인 공기 속에 매달렸다”). <b>-que</b>는 붙은 낱말을 앞의 것과 잇습니다. 전치사 없는 <b>탈격</b>은 대개 수단, 방식, 또는 탈격 절대 구문입니다. 시는 ${la('esse')}를 빼고 짧은 형태를 씁니다(${la('maduere')} = ${la('maduerunt')}).</p>
      <p><i>시험에서:</i> 초견 문제는 문맥 속 낱말의 뜻, 명사의 격과 쓰임, 대명사가 가리키는 것, 구절의 가장 알맞은 번역을 묻습니다. 무엇이든 답하기 전에 지문 전체를 한 번 읽으세요.</p>
    `,
    cam: { target: [ST.sight, 1.6, 0], az: 0, el: 34, dist: 26 }, lit: 'pair188', look: {}, scene: 'sight',
    fig: "처음 보는 오비디우스의 한 행",
  },
  {
    kicker: '6.1', title: "날개를 만드는 다이달로스", sub: "변신 이야기 8.183–195",
    body: `
      <p class="lede">미노스 왕에게 크레타에 갇힌 발명가 다이달로스는 땅과 바다가 막혀 있다면 하늘은 열려 있다고 결심합니다.</p>
      ${poem(183, 187, "그동안 다이달로스는 크레타와 오랜 유배를 싫어하고 고향에 대한 사랑에 사로잡힌 채 바다에 갇혀 있었다. “그가 땅과 파도를 막았지만,” 그는 말했다. “적어도 하늘은 열려 있다. 우리는 그리로 가리라. 미노스가 모든 것을 가질 수는 있어도 공기까지 가지지는 못한다.”")}
      <p>반복에 담긴 비틀기에 주목하세요. ${la("possideat … non possidet")}, “가질 수는 있어도 … 가지지는 못한다”, 그리고 끝에 남겨 둔 낱말 ${la('aera')}, 공기. 그다음은 작업입니다.</p>
      ${poem(189, 195, "… 그는 깃털을 차례로 놓기 때문이다. 가장 작은 것에서 시작해 짧은 것 뒤에 긴 것이 오게 하여, 비탈에서 자란 것처럼 보이게 한다. 길이가 다른 갈대에서 목동의 피리가 조금씩 높아 오르듯이. 그다음 그는 가운데는 실로, 아래는 밀랍으로 묶고, 그렇게 배열한 것을 작은 곡선으로 휘어 진짜 새를 흉내 낸다. 소년 이카로스가 곁에 서 있었다 …")}
      <p>그림은 오비디우스가 하듯 날개를 짓습니다. 가장 작은 것부터 올려 놓은 빨간 깃털은 저마다 앞의 것보다 길고(${la("longam breviore sequenti")}, 탈격 절대 구문: “짧은 것이 뒤따르는 긴 것”), 가운데는 실로, 아래는 밀랍으로(파랑) 묶은 뒤 완만한 곡선을 만듭니다. 목동의 피리(${la('fistula')})의 <b>직유</b>가 모양을 줍니다. 길이가 점점 길어지는 갈대입니다.</p>
      <p>오비디우스의 <b>어순</b>은 곱씹을 만합니다. ${la("lino medias et ceris alligat imas")}는 두 짝을 나란히 놓고(실–가운데, 밀랍–아래) 그 사이에 동사를 둡니다. 그리고 시가 다이달로스에게 붙이는 칭호에 주목하세요. 그는 자연을 새롭게 만듭니다(${la("naturamque novat")}). 이야기의 물음은 그래도 되는가입니다.</p>
    `,
    cam: { target: [ST.wings + 1, 2, 0], az: 0, el: 12, dist: 22 }, lit: 'feathers', look: {}, scene: 'wings',
    fig: "가장 작은 것부터 놓은 깃털",
  },
  {
    kicker: '6.1', title: "오비디우스 운율 나누기", sub: "같은 육보격, 더 가벼운 손길",
    body: `
      <p class="lede">Ovid writes the same dactylic hexameter as Vergil, with the same rules. His lines tend to be quicker: more dactyls, fewer elisions.</p>
      <p>The three rows of the figure are lines 187–189:</p>
      ${poem(187, 187, "미노스가 모든 것을 가질 수는 있어도 공기까지 가지지는 못한다.")}
      ${scanned('8.187')}
      <p>Two things to note. First, ${la('aera')} here is the Greek accusative of ${la('aer')}, “air,” and it has three syllables, ${la('ā-ĕ-ră')}: the a and e are not a diphthong. (The same letters in ${la('aera')} from ${la('aes')}, “bronzes,” as in <i>Aeneid</i> 6.847, make two: ${la('ae-ra')}.) The meter decides: only three syllables fit. Second, the line has ${M.nDactyls('8.187')} dactyls in its first five feet, so it has ${12 + M.nDactyls('8.187')} syllables.</p>
      ${scanned('8.188')}
      ${scanned('8.189')}
      <p>Line 189 opens with a spondee, ${la('nātū-')}, both vowels long by nature (from ${la('nātūra')}), then ${la("-ramque no-")}: the ${la('-ram')} is long because m and q follow. When you scan, mark these first: diphthongs, vowels before two consonants, and any vowel you know is long (endings like the ablative ${la('-ā')}, ${la('-ō')}, or ${la('-īs')}). Then fill the feet from both ends: the line always ends ¯ ˘ ˘ | ¯ ×.</p>
      <p><i>On the exam:</i> a sight poetry set may include a scansion question: “Which is the correct scansion of the first four feet of line 3?” Count syllables after elision first: 12 plus the number of dactyls.</p>`,
    cam: { target: [ST.meter - 0.4, 2.4, 0], az: 0, el: 8, dist: 42 }, lit: 'ovidMeter', look: {}, scene: 'meter',
    fig: "8.187–189행의 운율 나눔",
  },
  {
    kicker: '6.2', title: "중간 길", sub: "변신 이야기 8.200–216",
    body: `
      <p class="lede">날개가 완성되었습니다. 다이달로스는 그것을 시험해 보고, 이야기 전체가 걸린 경고를 아들에게 줍니다.</p>
      ${poem(203, 208, "그는 아들에게도 일러 주었다. “이카로스야,” 그는 말한다. “너에게 중간 길로 달리라고 경고한다. 너무 낮게 가면 물이 네 깃털을 무겁게 하지 않도록, 너무 높게 가면 불이 그을리지 않도록. 둘 사이로 날아라. 그리고 나는 네게 보오테스나 헬리케나 뽑은 오리온의 칼을 보라고 명하지 않는다. 나를 길잡이 삼아 길을 잡아라!”")}
      <p>경고의 문법: ${la("moneo, ne … unda gravet … ignis adurat")}는 접속법을 쓴 <b>부정 목적</b>(또는 두려움) 절이고, 두 조건 ${la("si demissior ibis … si celsior")}에는 비교급(“너무 낮게”, “너무 높게”)이 쓰입니다. 명령법은 마지막에 짧게 옵니다. ${la("inter utrumque vola")}, 그리고 탈격 절대 구문 ${la("me duce")}, “나를 길잡이 삼아”가 쓰인 ${la("me duce carpe viam")}.</p>
      <p>그림에서 다이달로스(파랑)는 옅은 중간 띠를 지키고, 이카로스(빨강)는 뒤따르다가 해를 향해 오르고 떨어집니다. 오비디우스는 감정을 담아 추락을 준비합니다. 날개를 맞춰 주는 동안 늙은이의 뺨이 젖고 손이 떨리며(${la("genae maduere seniles, et patriae tremuere manus")}), 그는 아들에게 ${la("non iterum repetenda")}, “다시 되풀이될 수 없는 입맞춤”을 합니다. 그다음 <b>직유</b>가 나옵니다. 그는 높은 둥지에서 새끼를 공중으로 이끌어 낸 새처럼 앞서 납니다.</p>
      <p>어부, 목동, 농부가 올려다보고 그들을 신으로 여깁니다(8.217–220). 오비디우스는 재앙 전의 경이를 땅에서 보여 줍니다.</p>
    `,
    cam: { target: [ST.middle, 4.4, 0], az: 0, el: 6, dist: 30 }, lit: 'middle', look: {}, scene: 'middle',
    fig: "바다와 해 사이",
  },
  {
    kicker: '6.2', title: "이카로스의 추락", sub: "변신 이야기 8.220–235",
    body: `
      <p class="lede">섬들을 지나자 소년은 대담한 비행을 즐기기 시작하고, 길잡이를 떠나 위로 오릅니다. 해가 밀랍을 녹입니다.</p>
      ${poem(223, 230, "소년이 대담한 비행을 즐기기 시작하여 길잡이를 저버리고 하늘에 대한 욕망에 이끌려 더 높이 길을 몰았을 때. 이글거리는 해의 가까움이 향기로운 밀랍, 깃털의 끈을 무르게 한다. 밀랍은 녹았다. 그는 맨팔을 흔들지만 노가 없어 공기를 잡지 못하고, 아버지의 이름을 외치던 입은 짙푸른 물에 삼켜진다. 그 물은 그에게서 이름을 얻었다.")}
      ${poem(231, 235, "그러나 불행한 아버지, 이제 아버지가 아닌 자는 말했다. “이카로스야,” 그는 말했다. “이카로스야, 너 어디 있느냐? 어느 땅에서 너를 찾아야 하느냐?” “이카로스”라고 그는 계속 불렀다. 그는 파도 위의 깃털을 보았고 자신의 기예를 저주했으며, 몸을 무덤에 뉘였다. 그 땅은 거기 묻힌 이의 이름을 따서 불리게 되었다.")}
      <p>결말을 감동적으로 만드는 것을 찾아보세요. 동사를 달리하며 세 번 되풀이되는 ${la("Icare")}의 <b>반복</b>(${la("dixit, dixit, dicebat")}), 역설 ${la("pater infelix, nec iam pater")}, “이제 아버지가 아닌 아버지”, <b>은유</b> ${la("remigio … carens")}, “노가 없어”, 그의 팔은 이제 날 없는 노입니다, 그리고 두 결말 모두에 나오는 이름의 유래를 설명하는 <b>기원 설명(aetiology)</b>, 곧 이카로스 바다(${la("quae nomen traxit ab illo")})와 거기 묻힌 소년의 이름을 딴 땅 이카리아입니다.</p>
      <p>그리고 아이러니: “자연을 새롭게 만든” 발명가가 자신의 기예를 저주합니다(${la("devovitque suas artes")}). 에세이에서 이것은 강한 주장입니다. 오비디우스는 인간의 발명을 경이로우면서 동시에 위험한 것으로 보여 줍니다.</p>
    `,
    cam: { target: geoAt(26.1, 37.4, 0), az: 0, el: 58, dist: 22 }, lit: 'isles', look: {}, scene: 'map',
    fig: "이카로스 바다 속으로",
  },
  {
    kicker: "프로젝트", title: "과정 프로젝트", sub: "지문 넷, 점검 둘",
    body: `
      <p class="lede">과정 프로젝트는 2025년 CED에서 새로 생겼습니다. 매년 여름 AP 라틴 프로그램은 학생들이 한 해 동안 공부할 실제 라틴어 지문 ${P.passages}개를 공개합니다.</p>
      <ul>
        <li><b>지문:</b> 산문 ${P.prose}개, 시 ${P.poetry}개로, 각 ${P.words[0]}–${P.words[1]}단어이며 다양한 작가, 주제, 시기에서 가져옵니다. 각 지문에는 제목, 출처 표기, 짧은 소개, 라틴어 본문, 필수 어휘 목록에 없는 낱말의 용어집, 간단한 해설이 붙습니다. 교사에게 AP Digital Portfolio를 통해 공개됩니다.</li>
        <li><b>점검 1</b>(${P.cp1}점): 한 지문의 요약 초안.</li>
        <li><b>점검 2</b>(${P.cp2}점): 본문의 근거로 뒷받침한, 한 지문을 해석하는 결과물이나 발표.</li>
        <li>교사가 CED의 채점 기준으로 두 점검을 채점하며, 합하면 AP 점수의 ${M.WEIGHT.checkpoints}%입니다.</li>
      </ul>
      <p>시험에서 서술형 문제 4번과 5번은 각각 산문 하나와 시 하나의 지문을 수업에서 받은 그대로, 다만 제목, 출처 표기, 소개, 용어집, 해설 없이 싣습니다. 어느 두 개가 나올지 미리 알 수 없으므로 넷 모두를 준비하세요.</p>
      <p>지문 준비 방법: 직역하고 모든 형태를 확인하세요. 처음, 중간, 끝을 아우르는 4–5문장의 요약을 쓰세요. 주요 생각, 관점, 문체 기법을 각각의 라틴어와 함께 정리하세요. 소개가 주는 맥락을 익히세요. 지문이 속한 더 큰 작품을 라틴어나 영어로 읽어도 되지만 필수는 아니며, 시험이 그것을 보상하지도 않습니다.</p>
      <p>Atlas는 그해의 지문을 실을 수 없으므로(교실에 공개됨) 연습용 서술형 문제에는 같은 길이와 종류의 공유 저작물 지문을 씁니다.</p>
    `,
    cam: { target: [ST.project, 2, 0], az: 0, el: 14, dist: 30 }, lit: 'passages', look: {}, scene: 'project',
    fig: "산문 둘, 시 둘",
  },
  {
    kicker: "프로젝트", title: "서술형 4번과 5번 쓰기", sub: "요약과 짧은 에세이",
    body: `
      <p class="lede">Each project FRQ is worth ${M.FRQ_PTS} points, ${M.WEIGHT.frq4}% of the score, with about 30 minutes to write: Part A, a summary, ${P.partA} points; Part B, a short essay, ${P.partB} points.</p>
      <p><b>Part A</b> (blue): “In your own words, summarize the passage in 4 to 5 complete sentences.” The four points are the CED’s rows:</p>
      <ul>${M.PART_A.map(([t, n]) => `<li>${t}: ${n}점</li>`).join('')}</ul>
      <p>Start with one sentence that says what the whole passage is about; then cover the beginning, the middle and the end. A summary that skips the last third loses a point however good the rest is.</p>
      <p><b>Part B</b> (red): a short essay that makes a specific interpretation and supports it with Latin. The prompt is unique to the passage but always draws on one of three kinds of interpretation: a main idea or meaning; an intended effect or purpose; or the points of view in the text. The seven points:</p>
      <ul>${M.PART_B.map(([t, n]) => (n > 1 ? `<li>${t}: ${n}점</li>` : `<li>${t}: ${n}점</li>`)).join('')}</ul>
      <p>Each example needs both a Latin citation (quoted from the passage) and an explanation of how it supports your interpretation: a quotation with no explanation, or an explanation with no Latin, does not earn the full two points. The last two points ask for something about the text’s <b>context</b> (its author, period, genre) or its <b>style</b> (a device, word order, meter), explained in relation to your claim.</p>
      <p>A model of the shape, on Ovid: “Ovid presents Daedalus’s invention as both a triumph and a curse. ${la("naturamque novat")} (189) … ${la("devovitque suas artes")} (234) … The repetition of ${la("Icare")} (231–233) …” Claim, Latin, why it matters; then do it again.</p>`,
    cam: { target: [ST.essay - 1, 1.6, 0], az: 0, el: 22, dist: 30 }, lit: 'partB', look: {}, scene: 'essay',
    fig: "11점",
  },
];

export const PLATES = {
  flight: { text: "크레타에서 섬들 사이로 북쪽으로 가는 비행, 이카로스는 훗날 이카리아라 불리는 섬 근처에서 추락합니다(8.220-235).", facts: () => [['from', "크레타"], ['falls', "이카로스 바다"]] },
  isles: { text: "오비디우스가 이름 붙이는 섬들: 델로스와 파로스는 뒤에 남고, 왼쪽에 사모스, 오른쪽에 레빈토스와 칼림네.", facts: () => M.ISLES.filter(p => p.side).map(p => [p.name, p.side]) },
  line188: { text: "변신 이야기 8.188의 단어 타일: 동사는 빨강, 일치하는 짝은 파랑.", facts: () => [['translation', M.SIGHT_EN]] },
  pair188: { text: "ignotas … artes: 여성 복수 대격, in의 목적어.", facts: () => [] },
  feathers: { text: "가장 작은 것부터 차례로 놓은 깃털, 각각 앞의 것보다 깁니다(8.189-190).", facts: () => [['shown', String(M.FEATHERS)]] },
  thread: { text: "실이 가운데에서 깃털을 묶습니다(8.193).", facts: () => [] },
  wax: { text: "밀랍이 아래에서 깃털을 묶고(8.193), 해가 그것을 녹입니다(8.226-227).", facts: () => [] },
  panpipe: { text: "직유: 길이가 다른 갈대로 만든 목동의 피리(8.191-192).", facts: () => [] },
  ovidMeter: { text: "8.187-189행의 운율 나눔: 블록 하나가 음절 하나이고, 장음은 단음의 두 배 너비.", facts: () => M.ROWS.map(k => [k, M.PATTERN[k] + ' + ¯ ×']) },
  beatOvid: { text: "독자의 박자, 한 음절씩.", facts: () => [] },
  sea: { text: "너무 낮으면 물보라가 깃털을 무겁게 합니다(8.205).", facts: () => [] },
  sun: { text: "너무 높으면 해가 깃털을 그을립니다(8.205).", facts: () => [] },
  middle: { text: "중간 길: “medio … limite curras … inter utrumque vola”(8.203-206).", facts: () => [] },
  daedalus: { text: "다이달로스는 새가 새끼를 둥지에서 이끌어 내듯 앞서 납니다(8.213-215).", facts: () => [] },
  icarus: { text: "이카로스는 길잡이를 떠나 오르고, 밀랍이 녹자 떨어집니다(8.223-230).", facts: () => [] },
  passages: { text: "프로젝트 지문 넷: 산문 둘과 시 둘, 각 100-150단어, 매년 여름 공개.", facts: () => [['prose', String(P.prose)], ['poetry', String(P.poetry)]] },
  checkpoints: { text: "교사가 채점하는 수업 중 점검 둘.", facts: () => [["점검 1", `${P.cp1} points`], ["점검 2", `${P.cp2} points`], ['weight', `${M.WEIGHT.checkpoints}%`]] },
  partA: { text: "A부분: 요약, 4점(CED의 항목).", facts: () => M.PART_A.map(([t, n]) => [t, String(n)]) },
  partB: { text: "B부분: 짧은 에세이, 7점(CED의 항목).", facts: () => M.PART_B.map(([t, n]) => [t, String(n)]) },
};
