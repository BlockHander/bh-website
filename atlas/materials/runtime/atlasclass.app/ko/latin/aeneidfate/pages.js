// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library); every English translation is written for Atlas, literal
// enough to check word by word, and says so. Scansions come from model.js (checked by ../meter.js).
import * as M from './model.js';
import { ST, geoAt } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Atlas를 위해 쓴 번역.";
const L = (b, a, z) => Array.from({ length: z - a + 1 }, (_, i) => ({ n: a + i, text: M.T[`${b}.${a + i}`] }));
const VG = (b, a, z) => `베르길리우스, <i>아이네이스</i> ${b}.${a}${z > a ? `–${z}` : ''} (The Latin Library). ${AT}`;
const poem = (b, a, z, en) => `<ol class="passage" start="${a}" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${L(b, a, z).map(l => `<li>${l.text}</li>`).join('')}</ol>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(VG(b, a, z))}`;
const la = t => `<span class="la"><i>${t}</i></span>`;
const scanned = k => { const r = M.SCAN[k]; return `<p style="font: 15px/1.6 var(--mono); color: var(--strong)">${r.feet.map(f => f.map(i => r.syl[i].t).join('·')).join(' | ')}<br>${r.feet.map(f => f.map((i, j) => (f.length === 3 && j > 0) ? '˘' : '¯').join(' ')).join(' | ')}</p>`; };

export const PAGES = [
  {
    kicker: "5장", title: "아이네이스: 4권부터 12권까지", sub: "디도, 저승, 이탈리아, 그리고 마지막 결투",
    body: `
      <p class="lede">필수 범위인 아이네이스의 후반부는 아이네아스가 디도를 떠나는 카르타고에서, 로마의 미래를 보게 되는 저승을 거쳐, 그것을 위해 싸워야 하는 라티움에 이르는 여정을 따라갑니다.</p>
      <p>지도의 빨간 선은 4–7권의 길입니다. 카르타고(4권)에서 시칠리아(5권)로 돌아가고, 무녀가 그를 저승으로 이끄는 나폴리 근처 쿠마이(6권)를 거쳐, 해안을 따라 티베리스강 어귀(7권)에 이릅니다. 그곳에서 라티움의 왕 라티누스가 딸 라비니아를 그에게 주겠다고 하고, 아르데아의 루툴리인 왕으로서 그녀와 혼인하기를 바라던 투르누스가 전쟁을 일으킵니다. 7–12권이 그 전쟁이며, 시의 <i>일리아스</i> 절반입니다.</p>
      <p>필수 읽기 범위(CED 5단원)는 일곱 곳입니다. 사랑에 빠진 디도와 그것을 퍼뜨리는 소문(4.74–89, 165–197), 말다툼(4.305–361), 디도의 혼령과 미래 로마인들의 행렬(6.450–476, 788–800, 847–853), 라티누스, 투르누스, 카밀라(7.45–58, 783–792, 803–817), 카밀라의 어린 시절(11.532–594), 유노의 화해(12.791–828, 일부), 마지막 결투(12.919–952).</p>
      <p>이 범위 전체에 두 가닥이 흐릅니다. 하나는 <b>${la('pietas')}</b>와 <b>${la('furor')}</b>의 대립으로, 신들과 사명에 대한 의무 대 열정, 곧 디도의 열정이고 마침내는 아이네아스 자신의 열정입니다. 다른 하나는 로마의 대가입니다. 모든 읽기 범위는 사명이 사람들(여왕, 여전사, 패배한 왕)에게서 빼앗아 가는 것을 그것이 세우는 것과 저울질합니다.</p>
    `,
    cam: { target: geoAt(12.6, 39.6, 0), az: 0, el: 62, dist: 30 }, lit: 'road', look: {}, scene: 'map',
    fig: "카르타고에서 라티움까지",
  },
  {
    kicker: '5.1', title: "사랑에 빠진 디도, 멈춰 선 도시", sub: "아이네이스 4.74–89",
    body: `
      <p class="lede">베누스가 디도를 아이네아스와 사랑에 빠지게 했습니다. 4권은 사랑을 상처와 불로 그리고, 그것이 여왕의 일에 무슨 일을 하는지를 보여 줍니다.</p>
      ${poem(4, 74, 79, "이제 그녀는 아이네아스를 데리고 성벽 한가운데를 지나며, 시돈의 재물과 이미 갖추어진 도시를 자랑합니다. 말을 시작했다가 말 한가운데서 멈춥니다. 이제 날이 저물어 가자 같은 연회를 다시 찾고, 미친 듯이 트로이의 고난을 다시 들려 달라고 청하며, 이야기하는 사람의 입술에 다시 매달립니다.")}
      <p>동사를 보세요. ${la("incipit effari mediaque in voce resistit")}, 그녀는 말을 시작하다가 중간에서 멈춥니다. ${la("iterum … iterum")}, 그녀는 거듭거듭 그의 이야기를 들려 달라고 청합니다. ${la('demens')}, “제정신이 아닌”은 시인의 판단입니다.</p>
      ${poem(4, 86, 89, "시작된 탑들은 더 오르지 못하고, 젊은이들은 무기를 연습하지도, 항구나 전쟁에 안전한 성가퀴를 마련하지도 않습니다. 공사는 중단된 채 매달려 있습니다. 성벽의 거대한 위협과 하늘과 나란한 기중기가 그렇습니다.")}
      <p>그림은 86–89행을 보여 줍니다. 탑들은 반쯤 지어진 채 서 있고, 젊은이들은 훈련에서 멀어지며, 기중기(빨강) ${la("aequata machina caelo")}는 놀고 있습니다. ${la("non … non")}의 <b>수사적 반복(anaphora)</b>과 주어의 지연에 주목하세요. ${la("pendent opera interrupta")}, 공사는 끊긴 채 <i>매달려</i> 있습니다. 1권(1.504)에서 ${la("instans operi regnisque futuris")}, 곧 일과 앞날의 나라에 매진하던 여왕은 멈추었습니다. 이 시에서 사랑은 도시에 대한 위협입니다.</p>
      <p><i>시험에서:</i> “86–89행은 주로 …를 보여 준다”(디도의 사랑이 카르타고에 미치는 영향), 그리고 “${la('demens')}(78행)는 …를 암시한다”(그녀가 제정신이 아니라는 것).</p>
    `,
    cam: { target: [ST.city, 3, 0], az: -10, el: 14, dist: 42 }, lit: 'crane', look: {}, scene: 'city',
    fig: "미완성으로 남은 탑들",
  },
  {
    kicker: '5.1', title: "파마: 소문이라는 괴물", sub: "아이네이스 4.165–197",
    body: `
      <p class="lede">폭풍 속에서 디도와 아이네아스는 같은 동굴로 피하고, 대지와 유노가 혼례의 신호를 줍니다. 디도는 그것을 결혼이라 부르고, 소문이 그것을 퍼뜨립니다.</p>
      ${poem(4, 169, 172, "그날은 죽음의 첫 번째 원인이자 재앙의 첫 번째였습니다. 디도는 겉모습이나 평판에 움직이지 않고, 이제는 비밀스러운 사랑을 꾀하지도 않기 때문입니다. 그녀는 그것을 결혼이라 부르며, 그 이름으로 자신의 허물을 덮었습니다.")}
      ${poem(4, 173, 177, "곧바로 소문이 리비아의 큰 도시들을 돌아다닙니다. 소문, 이보다 빠른 악은 없습니다. 소문은 움직임으로 번성하고 가면서 힘을 얻습니다. 처음에는 두려움 때문에 작지만, 곧 공중으로 솟아올라 땅을 걸으며 머리를 구름 사이에 감춥니다.")}
      <p>베르길리우스는 소문을 <b>의인화</b>하고, 이어서 괴물(그림에서는 빨강)로 만듭니다. 소문은 움직이면서 자랍니다(${la("viresque adquirit eundo")}). ${la('parva')}(작게)로 시작해 머리가 구름에 닿는 것으로 끝납니다. 몸은 깃털 수만큼 많은 눈, 혀, 입, 귀로 덮여 있습니다.</p>
      ${poem(4, 181, 183, "몸에 깃털이 있는 만큼 그 아래에 경계하는 눈이 있는, 소름 끼치게 거대한 괴물입니다(말하기도 놀랍게). 그만큼의 혀, 그만큼 소리 내는 입, 그만큼 쫑긋 세운 귀가 있습니다.")}
      <p>181행은 스폰데이오스 네 개로 운율이 나뉘어, 이름 붙인 괴물만큼이나 묵직합니다(그리고 두 번의 모음 생략, ${la("monstr(um) horrend(um) ingens")}).</p>
      ${scanned('4.181')}
      <p>그녀는 ${la("tam ficti pravique tenax quam nuntia veri")}, “참을 전하는 만큼이나 거짓과 악에 매달린다”(188), 그리고 ${la("facta atque infecta")}, 이루어진 일과 이루어지지 않은 일을 노래합니다(190). 두 연인이 겨울 내내 사치 속에 지내며 ${la("regnorum immemores")}, 자기 왕국을 잊었다는 것입니다. 파마는 디도가 거절한 아프리카 왕 이아르바스에게 날아가고, 그의 기도가 유피테르를 이야기 속으로 끌어들입니다.</p>
    `,
    cam: { target: [ST.fama, 3, 0], az: 0, el: 10, dist: 36 }, lit: 'fama', look: {}, scene: 'fama',
    fig: "파마, 눈과 혀",
  },
  {
    kicker: '5.2', title: "디도와 아이네아스: 두 연설", sub: "아이네이스 4.305–361",
    body: `
      <p class="lede">유피테르가 메르쿠리우스를 보내 아이네아스에게 출항하라고 명합니다. 디도는 그가 말하기 전에 그 사실을 알고 그와 맞섭니다. 이 두 연설은 시에서 가장 유명한 논쟁입니다.</p>
      ${poem(4, 305, 308, "신의 없는 이여, 그대는 이렇게 큰 잘못을 숨기고 말없이 내 땅을 떠날 수 있다고 바랐는가? 우리의 사랑도, 한때 내어 준 오른손도, 잔혹한 죽음을 맞을 디도도 그대를 붙잡지 못하는가?")}
      <p><b>디도</b>(왼쪽 장, 빨간 줄은 물음으로 끝남)는 <b>수사 의문</b>과 호소의 폭풍으로 논증합니다. 그녀는 그를 ${la('perfide')}라 부르고, ${la("per ego has lacrimas dextramque tuam … per conubia nostra, per inceptos hymenaeos")}(314–316)라고 간청하며, ${la('per')}의 <b>수사적 반복(anaphora)</b>, “이 눈물과 그대의 오른손으로 … 우리의 결혼으로, 시작된 혼례로”를 씁니다. 그녀는 아이를 바라는 소원으로 끝냅니다. ${la("si quis mihi parvulus aula luderet Aeneas")}, 어린 아이네아스 하나가 자기 궁정에서 놀기만 했더라면.</p>
      ${poem(4, 340, 347, "운명이 내가 내 뜻대로 삶을 이끌고 내 뜻대로 걱정을 풀도록 허락했다면, 나는 먼저 트로이의 도시와 사랑하는 내 백성의 남은 이들을 돌보고 있을 것이며, 프리아모스의 높은 지붕은 서 있고, 내 손으로 정복당한 이들을 위해 다시 태어난 페르가뭄을 세웠을 것이다. 그러나 이제 그리네이온의 아폴로가 내게 위대한 이탈리아를 차지하라고 명하셨고, 리키아의 신탁이 이탈리아를 명하셨다. 이것이 나의 사랑, 이것이 나의 조국이다.")}
      <p><b>아이네아스</b>(오른쪽 장, 파란 줄은 운명, 신들, 이탈리아에 호소함)는 눈을 움직이지 않은 채 ${la('pauca')}, 몇 마디, ${la("Iovis monitis")}, “유피테르의 경고에 따라” 대답합니다. 그는 그녀를 결코 부인하지 않지만(${la("numquam, regina, negabo promeritam")}), 이것이 결혼이었음은 부인합니다(${la("nec coniugis umquam praetendi taedas")}). 그의 논거는 운명에 있습니다. 아폴로, 아버지의 혼령, 아들의 유산, 메르쿠리우스 자신. ${la("hic amor, haec patria est")}: 그의 사랑은 이탈리아입니다. 마지막 말은 반 행, ${la("Italiam non sponte sequor")}, “나는 내 뜻과 상관없이 이탈리아를 따른다”입니다.</p>
      <p>그는 차가운가, 아니면 의무에 충실한가? AP 에세이는 흔히 이를 판단하라고 요구합니다. 의무의 증거는 신들의 명령, ${la("curam sub corde premebat")}(332), 곧 그가 가슴속에서 고통을 눌렀다는 것입니다. 차가움의 증거는 그녀의 감정의 홍수에 맞선 그의 ${la("pro re pauca loquar")}입니다. 좋은 에세이는 둘 다 씁니다.</p>
    `,
    cam: { target: [ST.speech, 5.4, 0], az: 0, el: 6, dist: 36 }, lit: 'didoSpeech', look: {}, scene: 'speech',
    fig: "나란히 놓인 두 연설",
  },
  {
    kicker: '5.3', title: "디도의 혼령", sub: "아이네이스 6.450–476",
    body: `
      <p class="lede">저승에서, 사랑으로 죽은 이들 사이에서 아이네아스는 상처가 아직 생생한 디도를 봅니다. 이제는 그가 마음을 담아 말하고, 그녀는 침묵합니다.</p>
      ${poem(6, 450, 455, "그들 가운데 상처가 아직 생생한 페니키아의 디도가 큰 숲속을 헤매고 있었습니다. 트로이의 영웅이 그녀 가까이 서서 그림자 속에서 희미하게 그녀를 알아보자, 마치 달이 시작될 무렵 구름 사이로 떠오르는 것을 보거나 보았다고 생각하는 사람처럼, 그는 눈물을 떨구며 다정한 사랑으로 그녀에게 말했습니다.")}
      <p>구름 사이로 보였거나 보였다고만 생각되는 초승달의 <b>직유</b>는 디도를 희미하고 불확실한 혼령으로 만듭니다. 아이네아스(파랑)는 울며 간청합니다. ${la("invitus, regina, tuo de litore cessi")}, “여왕이여, 나는 마지못해 그대의 해안을 떠났소”(460)는 카툴루스의 한 구절의 메아리이며, 그는 ${la("iussa deum")}, 신들의 명령을 탓합니다.</p>
      ${poem(6, 469, 474, "그녀는 돌아선 채 눈을 땅에 고정하고 있었고, 그가 시작한 말에 얼굴이 조금도 움직이지 않았으니, 마치 단단한 부싯돌이나 마르페소스의 바위처럼 서 있는 것 같았습니다. 마침내 그녀는 몸을 떼어 적대하며 그늘진 숲으로 달아났고, 그곳에서 전남편 시카이우스가 그녀의 근심에 응답하고 그녀의 사랑에 화답합니다.")}
      <p>그림에서 디도(빨강)는 돌아서서 시카이우스를 향해 숲으로 걸어 들어갑니다. 이 장면은 4권을 뒤집습니다. 거기서는 그가 ${la("immota tenebat lumina")}, 눈을 움직이지 않은 쪽이었고(4.331–332) 그녀가 간청하는 쪽이었지만, 여기서는 그녀가 돌입니다. 469행의 운율 나눔은 다음과 같습니다.</p>
      ${scanned('6.469')}
      <p>${la('inimica')}에 주목하세요. 그녀는 적으로서 달아납니다. 디도의 침묵은 시가 그의 변명에 내놓는 대답이며, 아이네아스는 ${la("prosequitur lacrimis longe et miseratur euntem")}, 눈물로 멀리까지 그녀를 따라가며 떠나가는 그녀를 가엾게 여깁니다.</p>
    `,
    cam: { target: [ST.shade + 1, 2.4, 0], az: 0, el: 16, dist: 34 }, lit: 'didoShade', look: {}, scene: 'shade',
    fig: "돌아서는 디도",
  },
  {
    kicker: '5.3', title: "영웅들의 행렬: “로마인이여, 기억하라”", sub: "아이네이스 6.788–800, 847–853",
    body: `
      <p class="lede">Aeneas’s father Anchises shows him the souls waiting to be born as Romans: kings, generals, and at the center Augustus.</p>
      ${poem(6, 791, 795, "이 사람이다, 그대에게 그토록 자주 약속된 이가 바로 이 사람, 신의 아들 아우구스투스 카이사르이니, 그는 한때 사투르누스가 다스리던 들판을 지나 라티움에 다시 황금시대를 세우고, 가라만테스인과 인도인 너머로까지 제국을 넓힐 것이다.")}
      <p>In the figure the future Romans file past (paper), Augustus among them in red. Vergil gives him the language of myth: ${la("aurea … saecula")}, a <b>golden age</b> again in the land where Saturn ruled, an empire past the stars and the sun’s path. This is the poem at its most Augustan: Vergil wrote under the patronage of Maecenas, Augustus’s adviser.</p>
      <p>The parade ends with a definition of Rome. Others (the Greeks) will sculpt bronze and marble, plead cases and map the stars better:</p>
      ${poem(6, 851, 853, "로마인이여, 그대는 힘으로 백성들을 다스리기를 기억하라(이것이 그대의 기예가 되리라), 평화에 관습을 부과하고, 복종한 자들을 용서하며, 오만한 자들을 전쟁으로 꺾어라.")}
      ${scanned('6.853')}
      <p>The four “arts” are the plaques in the figure. The last pair, ${la("parcere subiectis et debellare superbos")}, sets mercy against conquest in perfect balance (<b>parallelism</b>; two infinitives, each with its object). Hold on to it: at the end of the poem, Aeneas faces a conquered enemy who begs to be spared.</p>`,
    cam: { target: [ST.parade, 2.4, 0], az: -8, el: 16, dist: 42 }, lit: 'artes', look: {}, scene: 'parade',
    fig: "로마의 기예",
  },
  {
    kicker: '5.4', title: "라티움: 라티누스, 투르누스, 카밀라", sub: "아이네이스 7.45–58, 783–792, 803–817",
    body: `
      <p class="lede">Book 7 opens the second half with a second invocation and introduces the people of Italy: an old king, a proud rival and a warrior woman.</p>
      ${poem(7, 45, 49, "이미 늙은 라티누스 왕은 오랜 평화 속에서 들판과 도시들을 다스리고 있었습니다. 그는 파우누스와 라우렌툼의 요정 마리카 사이에서 태어났다고 전해집니다. 피쿠스가 파우누스의 아버지였고, 피쿠스는 사투르누스여, 그대를 부모로 일컫습니다. 그대가 이 혈통의 첫 시조입니다.")}
      <p>Latinus has no son; his only daughter, Lavinia, is courted by many, ${la("ante alios pulcherrimus omnis Turnus")}, “Turnus most handsome before all others,” favored by the queen. But portents of the gods stand in the way (7.58).</p>
      <p>In the catalogue of Italian warriors, Turnus (blue) is ${la("toto vertice supra")}, taller by a whole head, his helmet crested with the <b>Chimaera</b> breathing fire, and his shield showing <b>Io</b>, the girl loved by Jupiter and turned into a heifer, hated and hounded by Juno: images of fire and of Juno’s anger, both apt. The catalogue ends with Camilla (red):</p>
      ${poem(7, 805, 811, "여전사입니다. 미네르바의 실패나 양털 바구니에 여자의 손을 길들인 사람이 아니라, 전투를 견디고 발의 속도로 바람을 앞지르도록 단련된 처녀입니다. 그녀는 베지 않은 곡식 이삭 위로 날아가면서도 달리는 길에서 여린 이삭 하나 다치지 않게 하고, 바다 한가운데를 부푼 파도에 매달려 지나가면서도 날랜 발바닥을 물에 적시지 않습니다.")}
      <p>The figure shows the <b>hyperbole</b> of lines 808–809: she runs across the tops of the grain without bending a stalk. Notice the contrast built with ${la("non … sed")}: not the distaff and wool baskets of a Roman woman’s work, but war.</p>`,
    cam: { target: [ST.latium, 1.6, 0], az: 10, el: 16, dist: 31 }, lit: 'camilla', look: {}, scene: 'latium',
    fig: "곡식 위의 카밀라",
  },
  {
    kicker: '5.5', title: "카밀라 이야기", sub: "아이네이스 11.532–594",
    body: `
      <p class="lede">As Camilla rides into battle, Diana tells her nymph Opis the story of the girl’s childhood: why the goddess loves her, and why she will die.</p>
      <p>Her father Metabus, driven from the town of Privernum, fled with his infant daughter through enemies until the flooding river Amasenus blocked his way. Afraid to swim with her, he tied her to his spear:</p>
      ${poem(11, 556, 563, "그것을 거대한 오른손에 쥐고 균형을 잡으며 그는 하늘에 이렇게 말합니다. “숲을 가꾸시는 다정한 분이여, 라토나의 처녀여, 아비인 내가 이 소녀를 그대의 시녀로 바칩니다. 그대의 무기를 처음 쥐고, 간청하는 자로서 허공을 가로질러 적에게서 달아납니다. 여신이여, 청하오니 이 아이를 그대의 사람으로 받아 주소서. 지금 불확실한 미풍에 맡겨진 아이입니다.” 그는 말하고, 팔을 뒤로 당겨 휘돌린 창대를 던집니다. 물이 소리 내고, 거센 강 위로 가련한 카밀라가 쉬익 소리 내는 투창에 실려 날아갑니다.")}
      <p>The figure follows the throw: the spear (red) arcs over the river with the child bound to it, and Metabus swims after it. Line 563 scans:</p>
      ${scanned('11.563')}
      <p>Look at ${la('infelix')} (563): the poet’s pity, looking ahead to her death. Diana’s story explains Camilla’s strangeness: raised in the wild on a mare’s milk, armed with a javelin as soon as she could walk, she wore a tiger skin instead of gold and a long robe, and refused every mother in Etruria who wanted her as a daughter-in-law, ${la("sola contenta Diana")} (582), content with Diana alone.</p>
      <p>Diana ends by grieving and promising revenge: whoever wounds Camilla’s sacred body will pay with his blood, ${la("Tros Italusque")}, Trojan or Italian (592). The gods take sides, but even Diana cannot stop fate (${la("fatis urgetur acerbis")}, 587).</p>`,
    cam: { target: [ST.camilla, 2.4, 0], az: 0, el: 26, dist: 40 }, lit: 'javelin', look: {}, scene: 'camilla',
    fig: "아마세누스강을 건너서",
  },
  {
    kicker: '5.6', title: "트로이인들의 운명이 정해지다", sub: "아이네이스 12.791–796, 803–812, 818–828",
    body: `
      <p class="lede">마지막 결투 전에 유피테르가 유노의 전쟁을 끝냅니다. 그녀는 한 가지 조건을 걸고 물러서고, 시는 로마가 무엇이 될지를 결정합니다.</p>
      ${poem(12, 803, 806, "끝에 이르렀습니다. 그대는 트로이인들을 땅과 파도 위로 내몰고, 말할 수 없는 전쟁에 불을 붙이고, 한 집안을 망가뜨리고 혼례의 노래에 슬픔을 섞을 수 있었소. 더 이상 시도하는 것을 나는 금하오.")}
      <p>유노는 양보하고(${la("cedo equidem")}, 818), 한 가지만 청합니다. ${la("pro Latio … pro maiestate tuorum")}, 라티움을 위해, 그리고 유피테르 자신의 백성의 위대함을 위해서입니다.</p>
      ${poem(12, 823, 828, "토착 라티움인들에게 옛 이름을 바꾸라고, 트로이인이 되어 테우크리인으로 불리라고, 사람들에게 말을 바꾸거나 옷을 바꾸라고 명하지 마시오. 라티움이 있게 하고, 대대로 알바의 왕들이 있게 하며, 이탈리아의 용기로 강한 로마의 종족이 있게 하시오. 트로이는 무너졌으니, 그 이름과 함께 무너진 채로 있게 하시오.")}
      <p>그림은 거래를 보여 줍니다. 파란 타일(라티움, 알바의 왕들, 로마의 종족, 이탈리아의 용기)은 남고, 빨간 타일(트로이의 이름, 그 백성의 이름, 그 언어와 옷)은 가라앉습니다. ${la("sit … sint … sit")}의 <b>수사적 반복(anaphora)</b>은 세 가지 소망으로 로마를 세우고, 마지막 행은 ${la("occidit, occideritque")}를 되풀이해 트로이를 영영 묻습니다. 유피테르는 동의합니다(834–840행, 필수 범위 밖). 트로이인들은 흡수될 것이고, 로마인들은 라틴어를 말할 것입니다.</p>
      <p>이것이 서시의 ${la("genus unde Latinum")}(1.6)에 대한 시의 답입니다. 로마는 기원으로는 트로이인이고, 이름, 언어, 기질로는 이탈리아인이며, 카르타고의 여신 유노는 이에 화해합니다.</p>
    `,
    cam: { target: [ST.bargain - 3, 0.6, 0], az: 0, el: 40, dist: 28 }, lit: 'keep', look: {}, scene: 'bargain',
    fig: "남는 것과 무너지는 것",
  },
  {
    kicker: '5.7', title: "마지막 결투", sub: "아이네이스 12.919–952",
    body: `
      <p class="lede">시는 아이네아스가 쓰러진 투르누스 위에 서고, 투르누스가 목숨을 구걸하는 장면으로 끝납니다. 아이네아스가 무엇을 하는지, 그리고 왜 하는지는 라틴 문학에서 가장 논쟁이 많은 순간입니다.</p>
      ${poem(12, 919, 921, "투르누스가 머뭇거리는 동안 아이네아스는 치명적인 창을 휘두르며 눈으로 기회를 가늠하고, 온몸으로 멀리서 그것을 던집니다.")}
      <p>창은 ${la("atri turbinis instar")}, 검은 회오리바람처럼 날아 일곱 겹 방패의 가장자리와 그의 허벅지를 꿰뚫습니다(그림에서 방패는 ${M.LAYERS}겹). 투르누스는 무릎을 꿇습니다. 그는 자비를, 아니면 적어도 자기 시신을 아버지에게 돌려보내 주기를 청합니다. ${la("vicisti … tua est Lavinia coniunx, ulterius ne tende odiis")}, “그대가 이겼소 … 라비니아는 그대의 아내요. 증오를 더 밀고 가지 마시오”(936–938).</p>
      <p>아이네아스는 머뭇거리고, 그 말이 그를 흔들기 시작했습니다. 그때 그는 투르누스의 어깨에 걸린 팔라스의 띠(빨강)를 봅니다. 아이네아스가 지켜 주겠다고 약속했던 젊은 팔라스를 10권에서 죽였을 때 투르누스가 빼앗은 검대입니다.</p>
      ${poem(12, 945, 952, "그는 잔혹한 슬픔의 기념물과 전리품을 눈으로 들이마신 뒤, 분노에 불이 붙어 노기에 찬 모습으로 말합니다. “내 사람들의 전리품을 몸에 걸친 네가 내게서 빠져나가겠느냐? 팔라스가, 팔라스가 이 상처로 너를 제물로 바치고, 네 죄 많은 피에서 값을 받는다.” 이렇게 말하며 그는 불타는 채 눈앞의 가슴에 검을 묻고, 투르누스의 사지는 한기로 풀리며, 그의 목숨은 신음과 함께 원망하며 저승의 그림자들 속으로 달아납니다.")}
      ${scanned('12.952')}
      <p>증거를 양쪽으로 읽어 보세요. 아이네아스에게 불리한 것: ${la("furiis accensus et ira terribilis")}, 시가 다른 이들에게서는 비난해 온 <i>furor</i>의 언어, 그리고 안키세스의 ${la("parcere subiectis")}. 그에게 유리한 것: 팔라스와 그의 아버지 에반데르에 대한 ${la('pietas')}, 곧 복수의 의무. 951행은 폭풍 속의 아이네아스 자신을 묘사한 말, ${la("solvuntur frigore membra")}(1.92)를 되풀이합니다. 시는 시작했던 곳에서, 두려움으로 사지가 풀린 한 사람의 모습으로 끝납니다. 그리고 마지막 낱말은 ${la('umbras')}입니다.</p>
    `,
    cam: { target: [ST.duel - 2, 2.2, 0], az: 14, el: 12, dist: 34 }, lit: 'belt', look: {}, scene: 'duel',
    fig: "팔라스의 띠",
  },
];

export const PLATES = {
  road: { text: "4–7권에서 트로이인들의 항로: 카르타고, 시칠리아, 쿠마이(저승의 입구), 티베리스강.", facts: () => [['places', String(M.PLACES.length)]] },
  places: { text: "4–12권의 장소들: 파랑은 전쟁의 이탈리아인들, 빨강은 트로이인들이 상륙하는 곳.", facts: () => M.PLACES.map(p => [p.name, `${p.book}권`]) },
  towers: { text: "여왕이 사랑에 빠져 있는 동안 짓다가 버려진 카르타고의 탑들(4.86-88).", facts: () => [['4.86', "non coeptae adsurgunt turres"]] },
  crane: { text: "하늘만큼 높이 솟았지만 놀고 있는 기중기: “pendent opera interrupta”(4.88-89).", facts: () => [['4.89', "aequataque machina caelo"]] },
  youth: { text: "젊은이들은 더 이상 전쟁 훈련을 하지도, 항구와 성가퀴를 짓지도 않습니다(4.86-88).", facts: () => [] },
  fama: { text: "파마: 처음에는 작지만, 가면서 자라 머리가 구름에 닿습니다(4.175-177).", facts: () => [['4.173', M.PATTERN['4.173'] + ' + ¯ ×'], ['4.181', M.PATTERN['4.181'] + ' + ¯ ×']] },
  eyes: { text: "깃털 수만큼의 눈, 혀, 입, 귀(4.181-183). 그림은 일부만 보여 줍니다.", facts: () => [["표시된 눈", String(M.EYES)], ["표시된 혀", String(M.TONGUES)]] },
  cities: { text: "그녀는 지붕과 높은 탑 위에 앉아 큰 도시들을 공포에 떨게 합니다(4.186-187).", facts: () => [] },
  didoSpeech: { text: "디도의 연설, 4.305-330, 한 행에 막대 하나. 빨강: 물음이 있는 행.", facts: () => [['lines', String(M.DIDO_SP.length)], ['questions', String(M.QUESTIONS.length)]] },
  aeneasSpeech: { text: "아이네아스의 대답, 4.333-361. 파랑: 운명, 신들, 이탈리아에 호소하는 행.", facts: () => [['lines', String(M.AEN_SP.length)], ["마지막 말", "Italiam non sponte sequor"]] },
  grove: { text: "애도의 들판에 있는, 사랑으로 죽은 이들의 숲(6.440-444).", facts: () => [] },
  sychaeus: { text: "디도의 첫 남편 시카이우스, “그녀의 사랑에 화답하는” 사람(6.474).", facts: () => [] },
  didoShade: { text: "디도의 혼령은 부싯돌이나 마르페소스의 바위처럼 단단하게 한마디도 없이 돌아섭니다(6.469-471).", facts: () => [['6.469', M.PATTERN['6.469'] + ' + ¯ ×']] },
  aeneasShade: { text: "아이네아스가 울며 간청합니다. “invitus, regina, tuo de litore cessi”(6.460).", facts: () => [] },
  moon: { text: "직유: 구름 사이로 떠오르는 초승달을 보거나 보았다고 생각하는 사람처럼(6.453-454).", facts: () => [] },
  parade: { text: "로물루스에서 아우구스투스까지, 미래 로마인들의 영혼(6.756-886).", facts: () => [['shown', M.PARADE.join(', ')]] },
  augustus: { text: "황금시대를 다시 세울 아우구스투스 카이사르, divi genus(6.791-794).", facts: () => [['6.792', "아우구스투스 카이사르, divi genus"]] },
  anchises: { text: "안키세스가 저승의 언덕에서 아들에게 앞으로 올 로마인들을 보여 줍니다(6.752-755).", facts: () => [] },
  artes: { text: "로마의 기예: 백성들을 다스리고, 평화에 관습을 부과하고, 복종한 자들을 용서하고, 오만한 자들을 전쟁으로 꺾는 것(6.851-853).", facts: () => [['6.851', M.PATTERN['6.851'] + ' + ¯ ×'], ['6.853', M.PATTERN['6.853'] + ' + ¯ ×']] },
  turnus: { text: "루툴리인의 왕 투르누스, 키마이라가 장식된 투구와 이오가 새겨진 방패(7.783-792).", facts: () => [] },
  field: { text: "여린 이삭을 다치게 하지 않고 그녀가 달려 넘는 베지 않은 곡식(7.808-809).", facts: () => [] },
  camilla: { text: "볼스키인의 지도자 카밀라: 양털을 잣는 사람이 아니라 전사(7.803-807).", facts: () => [] },
  amasenus: { text: "불어난 아마세누스강이 메타부스의 도주를 가로막습니다(11.547-549).", facts: () => [] },
  metabus: { text: "프리베르눔에서 추방된 왕 메타부스가 딸의 뒤를 따라 헤엄칩니다(11.539-566).", facts: () => [] },
  javelin: { text: "코르크 껍질로 싼 갓난아기를 한가운데에 묶은 창(11.552-555).", facts: () => [['11.563', M.PATTERN['11.563'] + ' + ¯ ×']] },
  vow: { text: "메타부스가 딸을 디아나의 시녀로 바치겠다고 맹세합니다(11.557-560).", facts: () => [] },
  keep: { text: "유노가 지켜 달라고 청하는 것: 라틴의 이름, 언어, 옷, 알바의 왕들, 이탈리아의 용기로 강한 로마 종족(12.823-827).", facts: () => M.KEEP.map(w => ['stays', w]) },
  lose: { text: "무너지는 것: “occidit, occideritque sinas cum nomine Troia”(12.828).", facts: () => M.LOSE.map(w => ['falls', w]) },
  aeneasDuel: { text: "머뭇거리다가 띠를 보는 아이네아스(12.938-946).", facts: () => [] },
  turnusDuel: { text: "한쪽 무릎을 꿇은 간청자 투르누스(12.926-938).", facts: () => [] },
  shield: { text: "창이 꿰뚫는 일곱 겹 방패(12.924-925).", facts: () => [['layers', String(M.LAYERS)]] },
  spearDuel: { text: "창은 검은 회오리바람처럼 날아갑니다(12.923-924).", facts: () => [] },
  belt: { text: "10권에서 투르누스가 죽인 팔라스의 띠. 그것을 본 아이네아스가 투르누스를 죽입니다(12.941-950).", facts: () => [['12.952', M.PATTERN['12.952'] + ' + ¯ ×']] },
};
