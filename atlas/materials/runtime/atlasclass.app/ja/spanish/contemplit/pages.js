// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every number comes from model.js. All of this unit's required works are under copyright, so they are described in
// Atlas's own words, with at most one quoted line each: Ulibarrí's first line (checked against the College Board's copy,
// secure-media.collegeboard.org/apc/micaballomago_8393.pdf) and Montero's red light (as the 2024 AP scoring guidelines
// quote it, ap24-sg-spanish-literature.pdf, Q4). Explanations in English; quotations and terms in Spanish.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ja/js/speech.js';

const essay = t => `<p lang="es" style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const quote = (t, src) => `<blockquote lang="es" style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p>${t}</p></blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const es = t => `<i lang="es">${t}</i>`;
const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));

export const PAGES = [
  {
    kicker: "第8章", title: "Escritores contemporáneos de Estados Unidos y España", sub: "国境、大地、そして渋滞",
    body: `
      <p class="lede">コースの最後の単元は、現在にいちばん近い。必読の4作品は${W.caballo.y}年から${W.montero.y}年のあいだに書かれ、そのうち3作はアメリカのヒスパニック系の作家、1作はマドリードの記者によるものだ。</p>
      <p>地図は、彼らの出身地を示す。赤はニューメキシコとテキサス。サビーネ・R・ウリバリは${M.LIVES.ulibarri[0]}年、ニューメキシコ北部の山間のティエラ・アマリーリャに生まれ、トマス・リベラは${M.LIVES.rivera[0]}年、テキサスのクリスタル・シティに生まれた。赤い線は${es("移動労働者の流れ")}、つまりサウステキサスのメキシコ系アメリカ人の農場労働者が毎年たどって、アイオワ、ミネソタ、ミシガンの畑へ北上した道で、リベラ自身の子ども時代の道でもある。青はスペイン。${M.LIVES.montero}年にマドリードで生まれたロサ・モンテーロは、四十年の独裁を後にしようとする国のために書いた。</p>
      <p>必読作品は、ウリバリの短編「Mi caballo mago」(収録は${es(W.caballo.book)}、${W.caballo.y}年)、リベラの${es(W.tierra.book)}(${W.tierra.y}年)の2章、つまり表題作と「La noche buena」、そしてモンテーロの「Como la vida misma」(${W.montero.y}年)だ。CEDはこの単元に約${M.PERIODS[0]}–${M.PERIODS[1]}コマの授業時間を割り当てていて、最初の単元を除けば最も少ない。</p>
      <p>4作品はどれもまだ著作権が切れていないので、この章では自分の言葉で説明し、引用は各作品につき多くても1行にとどめる。試験では抜粋が出る。あなたの仕事は、各作品を、作者と時代を挙げ、主題を説明し、技法を分析できるほどよく知っておくことだ。スペイン語で。</p>`,
    cam: { target: [ST.map, 0, 0.5], az: 0, el: 64, dist: 80 }, lit: 'stream', look: {}, scene: 'map',
    fig: "南西部、北への道、そしてマドリード",
  },
  {
    kicker: "1.C", title: "Mi caballo mago", sub: "サビーネ・R・ウリバリ:伝説、追跡、そして手放すこと",
    body: `
      <p class="lede">「Mi caballo mago」は、${M.CAB.boyAge}歳だった年を思い出す男が語る。舞台はニューメキシコ北部の牧場地帯だ。物語は馬そのものから始まる。</p>
      ${quote("Era blanco. Blanco como el olvido.", `サビーネ・R・ウリバリ「Mi caballo mago」、<i>Tierra Amarilla</i>(${W.caballo.y}年)`)}
      <p>${es('símil')}(直喩)“blanco como el olvido”は、馬を動物というより一つの観念にし、記憶から失われたものと同じ白さにする。カウボーイたちは焚き火を囲んで、どんな縄でも捕まえられない伝説として馬のことを語る。少年も彼らの執念を分け合う。ある夏の夕方、彼は丘の上に像のように動かない馬を見て、そして馬は消える。冬、ひとりで深い雪の中、彼は一日じゅう馬を追い、二頭の馬が平原に長い白い溝を刻んだすえ、疲れた種馬は縄にかかる。少年は誇らしく馬を連れて帰り、父が握手をする。</p>
      <p>夜明け、囲いは空だ。馬は有刺鉄線の柵を突き破って逃げ、針金には白い毛と血がついている。少年は泣き、自分が喜びのために泣いていると知って驚く。馬は自由になり、これからもずっと、これまでどおりの理想のままでいるのだ。父はそこにいる彼を見つけ、肩に腕を回す。図は物語全体を一つのループで再生する。夏の幻影、冬の追跡の赤い溝、捕獲、柵、父。</p>
      <p>CEDがこの作品に挙げる用語は、${es('descripción')}、${es('ambiente')}と${es('atmósfera')}、${es('hipérbole')}、${es('epíteto')}、${es('asíndeton')}と${es('enumeración')}、${es('cromatismo')}(馬と雪の白に対する血の赤)、${es('metáfora')}と${es('símil')}。文体は、動詞のない短い文、イメージの羅列、山場で記憶に割り込む現在形で書かれている。主題:${es("la trayectoria y la transformación")}(手放すことを学ぶ、大人になっていく少年)、${es("la naturaleza y el ambiente")}、${es("el amor y el desprecio")}、${es("la construcción de la realidad")}(伝説と事実)。</p>
      ${essay("En “Mi caballo mago”, Ulibarrí convierte la caza de un caballo en un rito de paso: el muchacho se hace hombre no cuando captura al Mago, sino cuando acepta, llorando de alegría, que el ideal debe quedar libre.")}`,
    cam: { target: [ST.caballo - 1.5, 1.4, 0], az: -8, el: 24, dist: 62 }, lit: 'mago', look: {}, scene: 'caballo',
    fig: "白い馬:幻影、追跡、捕獲、自由",
  },
  {
    kicker: "2.E", title: "…y no se lo tragó la tierra", sub: "トマス・リベラ:呪いと、もちこたえる地面",
    body: `
      <p class="lede">Tomás Rivera’s ${es(W.tierra.book)} won the Premio Quinto Sol in 1970 and was published in ${W.tierra.y}. It is not a novel in the usual sense: it is a set of short stories and brief vignettes, framed by a boy trying to recover a “lost year” of memories, that together give the voice of a whole community of Mexican American migrant farm workers in the 1940s and 1950s.</p>
      <p>The title story is its center. The boy’s family is working in the fields in the heat. His father falls ill from the sun and has to be laid in the shade and carried home; then his younger brother is struck down too. The boy, furious at a world that lets this happen to people who only work, asks why it is always them, and does what he has been taught never to do: he curses God. He has heard all his life that whoever curses God will be swallowed by the earth. He waits for the ground to open. It does not. He even kicks it. The next morning his father and brother are better, and he goes back to work feeling something new: that he can stand on the earth without fear, and question what he was told to accept.</p>
      <p>The figure follows the day: the sun crossing, the father and the brother falling in the rows, the boy’s curse thrown at the sky (the red arrow), the red ring where he fears the earth will open, the ground that holds.</p>
      <p>CED terms: ${es("la tradición oral")}, ${es('ambiente')}, ${es('hipérbole')}, ${es('verosimilitud')}, ${es('regionalismo')}, ${es('perspectiva')}. Themes: ${es("el tiempo y el espacio")}, ${es("la naturaleza y el ambiente")}, ${es("las relaciones familiares")}, ${es("la espiritualidad y la religión")}, ${es("la tradición y la ruptura")}. The title echoes the old belief (it goes back to the Book of Numbers, where the earth opens and swallows the rebels); the story turns it into an awakening. The exam asks you to relate a text to its context: here, the exploitation of migrant workers that the Chicano movement of the 1960s and 1970s was protesting.</p>
      ${essay("Cuando la tierra no se lo traga, el niño de Rivera descubre que la resignación no es una ley de la naturaleza: el cuento convierte la blasfemia en el primer paso de una conciencia nueva.")}`,
    cam: { target: [ST.tierra, 2.4, 0], az: -6, el: 24, dist: 50 }, lit: 'boy', look: {}, scene: 'tierra',
    fig: "畑、暑さ、呪い",
  },
  {
    kicker: "1.D", title: "La noche buena", sub: "トマス・リベラ:都会にひとりでいる母",
    body: `
      <p class="lede">“La noche buena” is another chapter of the same book, told in the third person. It follows doña María, a migrant worker’s wife and mother, on Christmas Eve.</p>
      <p>This year she decides to buy her children Christmas presents herself. That means going downtown alone, something she almost never does: she speaks little English, she is afraid of getting lost, and the crowds and the noise frighten her. She sets out; the figure walks her (in red) from home along the street, the Christmas crowd thickening around her, to a crowded store. Overwhelmed, she walks out with toys she has not paid for. She is stopped and accused of stealing, and her husband has to come and explain her situation before she is let go. She comes home without the gifts.</p>
      <p>Rivera tells it without self-pity, and without blaming her. The point of view (the exam asks about perspective, attitude and tone) stays close to doña María’s fear: the city is shown as she feels it, a press of people and sound she cannot read. The CED’s terms here are ${es("la tradición oral")}, ${es('ambiente')} and ${es('atmósfera')}, ${es('hipérbole')}, ${es('regionalismo')}, ${es('perspectiva')} and ${es('sátira')}; its themes ${es("las sociedades en contacto")}, ${es("las divisiones socioeconómicas")}, ${es("la asimilación y la marginación")}, ${es("la tradición y la ruptura")} and ${es("las relaciones familiares")}.</p>
      <p>The CED pairs it with Carmen Lomas Garza’s painting “Tamalada” and with Lorca’s ${es("La casa de Bernarda Alba")}: two other pictures of women whose lives are bounded by the house. That kind of pairing is what the text-and-art and text-comparison questions ask for.</p>
      ${essay("En “La noche buena”, Rivera mide la distancia entre la familia migrante y la ciudad: el centro, lleno de luces y de regalos, se vuelve para doña María un espacio hostil que la margina por su lengua y por su pobreza.")}`,
    cam: { target: [ST.nochebuena, 1.4, 0], az: -4, el: 24, dist: 52 }, lit: 'maria', look: {}, scene: 'nochebuena',
    fig: "家、人ごみ、店、また家へ",
  },
  {
    kicker: "1.E", title: "Como la vida misma", sub: "ロサ・モンテーロ:都市の渋滞の朝",
    body: `
      <p class="lede">ロサ・モンテーロは「Como la vida misma」を新聞のコラムとして書いた(${W.montero.y}年)。都市の渋滞の中の数分間を、ひとりの運転手の頭の中から見ている。</p>
      <p>コラムは運転手に${es('tú')}で語りかける。二人称が、読者をハンドルの前に座らせる。時刻は分刻みで示される。9時15分前、次に9時13分前、10分前、5分前。その間に車は数センチしか進まない。信号は何度も赤に変わる。</p>
      ${quote("¡Rojjjjo! ¡Rojo de nuevo!", `ロサ・モンテーロ「Como la vida misma」(${W.montero.y}年)。2024年のAP Spanish Literatureの採点ガイドラインに引用されたもの`)}
      <p>引き伸ばされた文字は、${es('onomatopeya')}がうめき声に変わったものだ。このコラムに対するCEDの用語は${es('onomatopeya')}、${es('exclamaciones')}、${es("narrador omnisciente")}。カレッジボードの2024年の採点メモはさらに、空間が止まっているのに時間を駆け抜けさせる動詞のない短い文、修辞疑問、運転手がほかの全員に浴びせる罵り、怒りから自己憐憫へと揺れる意識の流れも指摘している。皮肉は題名にある。これこそ人生そのものだ、みんながいっしょに閉じ込められ、それぞれがひとり、と。</p>
      <p>図は時計を動かす。${M.hm(M.TIMES[0])}から${M.hm(M.TIMES.at(-1))}まで、信号はほとんど赤で、青はほんの数秒。あなたの車(赤)がほかの全部の車といっしょに少しずつ進む。主題:${es("la dualidad del ser")}、${es("el individuo y la comunidad")}、${es("el tiempo y el espacio")}、${es("el individuo en su entorno")}。CEDはこれを、はるかに長い渋滞を描くコルタサルの「La autopista del sur」と組にしている。</p>
      ${essay("Montero usa la segunda persona y el reloj minuto a minuto para que el lector viva el atasco desde dentro: en la ciudad moderna el tiempo corre y el espacio no se mueve, y cada conductor queda solo entre miles.")}`,
    cam: { target: [ST.montero, 1.6, 0], az: -6, el: 28, dist: 48 }, lit: 'driver', look: {}, scene: 'montero',
    fig: "マドリード、8:45から8:55:赤信号",
  },
  {
    kicker: "2.E", title: "二つの背景", sub: "チカーノ運動と、フランコ後のスペイン",
    body: `
      <p class="lede">この単元の作品は、まったく異なる二つの時代から来ている。年表はそれを並べて示す。</p>
      <p>アメリカ合衆国では、1960年代と1970年代の${es("Movimiento chicano")}(赤)が、農場労働者の闘い(デラノのブドウ・ストライキは${M.EVENTS[0].y}年に始まった)と、自分たちの言語と歴史を尊重する学校を求める学生たちの要求から生まれた。その文学は、メキシコ系アメリカ人の暮らしを、スペイン語で、英語で、あるいは両方で語る権利を主張した。ウリバリ(${W.caballo.y}年)はヒスパニック系のニューメキシコを描く。そこはアメリカ合衆国の一部になる前から、何世紀も家族が暮らしていた土地だ。リベラ(${W.tierra.y}年)はテキサスと中西部の移動労働者を描く。</p>
      <p>スペインでは、フランシスコ・フランコが${M.EVENTS[1].y}年11月20日に死去した。${es("Transición")}(青)は${M.EVENTS[2].y}年に民主的な憲法をもたらし、マドリードの新聞と文化に自由が爆発した。その新しい新聞の記者モンテーロは、ふつうの都市生活を書く(${W.montero.y}年)。もう検閲されず、しばしば皮肉で、都会的だ。</p>
      <p>チカーノ文学の始まりについての短いプレゼンテーションを聞こう。試験のリスニングで1回だけ流れるような形式のものだ。そして答えよう。話し手によると、リベラとウリバリの本に共通するものは何か。</p>
      ${listen(M.LECTURE, { lang: 'es-US', label: "Escucha la presentación", kind: 'lecture', plays: 1 })}
      <p>(話し手の答え:どちらも、自分たちの共同体の経験は、その共同体自身の言語で語られるに値すると主張している。)</p>`,
    cam: { target: [ST.contexts, 1, 0.6], az: 0, el: 40, dist: 54 }, lit: 'chicano', look: {}, scene: 'contexts',
    fig: "二つの国、一つの年表",
  },
  {
    kicker: "5.B", title: "自由記述問題", sub: "4つの課題と、2つのテキストの比べ方",
    body: `
      <p class="lede">試験の自由記述セクションは、1時間40分で${M.FRQS.length}問、得点の半分で、すべてスペイン語で書く。図は、それらを重みの順に立てて示す。</p>
      <ul>${M.FRQS.map((f, i) => `<li><b>${i + 1}. ${f.name}</b>(${es(f.es)}):約${f.min}分、試験の${f.pct}%、内容${f.pts / 2}点、言語${f.pts / 2}点で採点(${f.pts}点)。</li>`).join('')}</ul>
      <p>問1と問2は短答で、それぞれ1段落。問1は必読作品の抜粋が示される。作者と時代を挙げ、その作品全体との関係の中で、抜粋で主題がどう展開しているかを説明する。問2は、必読の抜粋を美術作品と組にする。問3は、必読の抜粋がジャンルや運動、そして背景をどう表しているかを問う。問4は、この単元の作品がよく登場する問題で、必読のテキストを、リストにないテキストと組にする。両方が主題をどう展開しているかを比べ、それぞれで少なくとも一つの文学技法を分析する。</p>
      <p>問4では、図のようにエッセイを組み立てる。テキスト1(赤)とテキスト2(青)がそれぞれ技法とその効果を示し、両方が、それらを比べる一つの主張に向かう。内容の最高点は、明確な比較、両方のテキストからの適切な根拠、少なくとも2つの技法、そして明快な構成を求める。比較なしに一つずつテキストを説明するだけでは、中ほどの点にとどまる。</p>
      ${essay("Tesis modelo: Aunque Montero encierra a su conductor en el atasco de la ciudad y Ulibarrí suelta a su muchacho en la nieve abierta de Nuevo México, los dos textos muestran que el ser humano se define por su relación con el espacio: la ciudad aísla con su prisa, mientras la naturaleza enseña a soltar lo que se ama.")}`,
    cam: { target: [ST.skill, 1.6, 0], az: -6, el: 20, dist: 46 }, lit: 'thesis', look: {}, scene: 'skill',
    fig: "4つの問題、2つのテキスト、一つの主張",
  },
];

const now = s => M.cabPhase(M.U(s, 'caballo'));
export const PLATES = {
  southwest: { text: "ニューメキシコとテキサス:ウリバリとリベラの故郷。", facts: () => [["Ulibarrí", `ティエラ・アマリーリャ(NM)、${M.LIVES.ulibarri[0]}年生まれ`], ["Rivera", `クリスタル・シティ(TX)、${M.LIVES.rivera[0]}年生まれ`]] },
  spain: { text: "スペイン、1975年のフランコの死のあと:モンテーロのマドリード。", facts: () => [["Montero", `マドリード生まれ、${M.LIVES.montero}年`]] },
  writers: { text: "この単元の作家たちが生まれた場所。", facts: () => M.PLACES.map(p => [p.name, p.who]) },
  stream: { text: "移動労働者の流れ:毎春、サウステキサスから中西部の畑へ、毎冬、戻る。", facts: () => [['from', "サウステキサス"], ['to', "アイオワ、ミネソタ、ミシガン"]] },
  sierra: { text: "舞台:ニューメキシコ北部の森と平原。夏は緑、冬は深い雪。", facts: s => [['now', now(s)]] },
  mago: { text: "伝説の白い種馬、“Blanco como el olvido”:だれにも所有できない理想。", facts: s => [['now', now(s)]] },
  boy: { text: "15歳の語り手。大人になって思い出している。リベラの本の表題作では、呪いの言葉を吐く少年。", facts: () => [['age', `${M.CAB.boyAge}`]] },
  trail: { text: "追跡が雪の上に刻む長い白い溝。", facts: () => [['season', 'winter']] },
  fence: { text: "馬が夜に突き破る有刺鉄線の柵:針金に白い毛と血。", facts: () => [['color', "白の上の赤:cromatismo"]] },
  father: { text: "父:捕獲を誇りに思い、最後には黙ってそばにいる。", facts: () => [['gesture', "息子の肩に回された腕"]] },
  field: { text: "畑:太陽の下の出来高払いの仕事、家族みんなで。", facts: s => [['now', M.tierraU(M.U(s, 'tierra')).morning > 0.5 ? "翌朝" : "日中の暑さ"]] },
  sun: { text: "父を、次に弟を打ち倒す太陽。", facts: () => [['effect', 'sunstroke']] },
  family: { text: "暑さで倒れた父と弟。翌朝には回復している。", facts: s => [['now', M.tierraU(M.U(s, 'tierra')).morning > 0.5 ? 'recovered' : 'ill']] },
  earth: { text: "呪いのあと、裂けるのではと彼が恐れる地面。もちこたえる。", facts: () => [['belief', "神を呪う者を、大地が飲み込む"]] },
  street: { text: "クリスマス・イブの町の中心:人ごみ、明かり、騒音。", facts: () => [["彼女のために", "こわい場所"]] },
  home: { text: "家:ドーニャ・マリアがほとんどいつもいる場所で、子どもたちが待つ場所。", facts: () => [["彼女は帰る", "贈り物なしで"]] },
  store: { text: "おもちゃでいっぱいの、混み合った町の店。", facts: () => [["何が起こるか", "彼女は払わずに出ていく"]] },
  crowd: { text: "彼女を圧倒する人ごみと騒音。", facts: s => [['density', `${Math.round(100 * M.nbU(M.U(s, 'nochebuena')).crowd)}%`]] },
  maria: { text: "ドーニャ・マリア:英語をほとんど話せず、めったに外出しない母が、子どものために都会に立ち向かう。", facts: () => [['themes', "marginación, las relaciones familiares"]] },
  guard: { text: "店は戸口で彼女を止め、夫が説明に来る。", facts: () => [["疑われたこと", 'stealing']] },
  road: { text: "平日の朝の都市の大通り。どの車線も止まっている。", facts: s => [['time', M.hm(M.monteroU(M.U(s, 'montero')).min)]] },
  cars: { text: "ほかの運転手たち:コラムの目には、ライバルであり敵。", facts: () => [['cars', `${3 * M.CARS}`]] },
  driver: { text: "“tú”と呼びかけられる運転手:読者がハンドルの前に座らされる。", facts: () => [['narration', "二人称、内的独白"]] },
  light: { text: "赤信号:“¡Rojjjjo! ¡Rojo de nuevo!”", facts: s => [['now', M.monteroU(M.U(s, 'montero')).green ? 'green' : 'red']] },
  clock: { text: "車がほとんど進まないのに、コラムは分刻みで時を告げる。", facts: s => [['time', M.hm(M.monteroU(M.U(s, 'montero')).min)]] },
  timeline: { text: `${M.TL.from}–${M.TL.to}年:この単元の作品の年代。`, facts: s => [['year', `${Math.floor(M.tlYear(M.U(s, 'contexts')))}`]] },
  chicano: { text: `チカーノ運動、${M.SPANS[0].a}–${M.SPANS[0].b}年:公民権、農場労働者、学校、独自の文学。`, facts: () => [['works', "ウリバリ 1964年、リベラ 1971年"]] },
  transicion: { text: `La Transición、${M.SPANS[1].a}–${M.SPANS[1].b}年:独裁から民主主義へ。`, facts: () => [['work', "モンテーロ 1982年"]] },
  works: { text: "必読作品、初版の年ごとに。", facts: () => M.WORKS.map(w => [w.what, `${w.y}`]) },
  events: { text: "背景を知るための3つの年。", facts: () => M.EVENTS.map(e => [`${e.y}`, e.what]) },
  frqs: { text: "4つの自由記述問題、試験の得点に占める割合ごとに。", facts: () => M.FRQS.map(f => [f.name, `${f.pct}% · ${f.pts}点`]) },
  textA: { text: "テキスト1、必読リストから:一つの技法と、それが主題に与える効果。", facts: () => [['needs', "技法、引用した根拠"]] },
  textB: { text: "テキスト2、リストにはない:一つの技法と、それが同じ主題に与える効果。", facts: () => [['needs', "技法、引用した根拠"]] },
  thesis: { text: "主張は比較する:2つのテキストがその主題をどう展開するか、似ている点と違う点。", facts: () => [["最高点", "明確な比較、2つ以上の技法"]] },
};
