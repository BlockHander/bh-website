// The American Revolution, page by page: text on the left; for the figure the camera, the one lit thing and which
// scene's readout shows. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ev = y => M.EVENTS.find(e => e[0] === y);

export const PAGES = [
  {
    kicker: "第5章", title: "アメリカ独立革命", sub: "茶への税から、新しい国へ",
    body: `
      <p class="lede">${M.FROM}年、13の植民地は、イギリス人であることを誇りにしていました。${M.TO}年までに、植民地は新しい独立国、アメリカ合衆国になりました。</p>
      <p><b>革命</b>とは、大きな変化のことで、政府を取りかえるための戦いであることがよくあります。年表が、そのステップをひとつずつ順に示します。</p>
      ${rows(['year', 'event'], M.EVENTS.map(([y, e]) => [y, e]))}`,
    cam: { target: [ST.line, 0.9, -0.4], az: 0, el: 30, dist: 56 }, lit: 'events', look: {}, scene: 'line',
    fig: "独立への道（1754〜1783年）",
  },
  {
    kicker: "5.1 · 5年生", title: "フレンチ・インディアン戦争", sub: "イギリスが勝ち、お金が必要になる",
    body: `
      <p class="lede">${M.WAR.from}年から${M.WAR.to}年まで、イギリスとフランスは北アメリカをめぐって戦いました。多くの先住民の国々も戦い、そのほとんどはフランスの側につきました。</p>
      <p>イギリスが勝ちました。フランスは、カナダとミシシッピ川の東の土地をイギリスに、川の西の土地をスペインにゆずりました。</p>
      <p>戦争には、イギリスに大きなお金がかかりました。また、先住民の国々との平和を守るために、国王はアパラチア山脈にそって<b>1763年の宣言線</b>を引き、植民地の人々にその西に住んではいけないと命じました。多くの植民地の人々は怒りました。</p>`,
    cam: { target: at('war', -86, 39), az: 0, el: 58, dist: 76 }, lit: 'britain', look: {}, scene: 'war',
    fig: "戦争の前と後の北アメリカ",
  },
  {
    kicker: "5.2 · 5年生", title: "税と抗議", sub: "「代表なくして課税なし」",
    body: `
      <p class="lede">戦争のお金を払うために、イギリスの法律をつくる議会（パーラメント）は、植民地に税をかけました。</p>
      ${rows(['year', 'law', "何に税をかけたか"], M.TAXES)}
      <p>植民地の人々には、イギリスの議会に代表がいませんでした。自分たちが選んだ議会だけが税をかけられる、と言いました。「代表なくして課税なし」です。多くの人々が、イギリスの品物を買うのをことわる<b>ボイコット</b>をしました。</p>
      <p>${M.MASSACRE.date}、ボストンで、イギリス兵が群衆に向けて発砲し、${M.MASSACRE.killed}人が亡くなりました。<b>ボストン虐殺事件</b>です。${M.PARTY.date}、植民地の人々が3隻の船に乗りこみ、${M.PARTY.chests}箱の茶をボストン港に投げこみました。<b>ボストン茶会事件</b>です。イギリスは、その仕返しに港を閉鎖しました。</p>`,
    cam: { target: [ST.party, 0.6, 0.6], az: 0, el: 36, dist: 40 }, lit: 'tea', look: {}, scene: 'party',
    fig: "ボストン茶会事件（1773年）",
  },
  {
    kicker: "5.3 · 5年生", title: "戦争が始まる", sub: "レキシントン・コンコードの戦い",
    body: `
      <p class="lede">${M.BATTLE.date}、イギリス兵は、植民地の人々の銃と火薬をうばうために、ボストンからコンコードへ行進しました。</p>
      <p>ポール・リビアらの騎手が、前の夜に、いなかの人々に知らせました。<b>民兵</b>（ミニットマンとよばれました）が、レキシントン、続いてコンコードで、兵士たちと向かいあいました。銃声がひびき、イギリス軍はずっと撃たれながらボストンへ引き返しました。</p>
      <p>アメリカ独立革命が始まったのです。植民地の指導者たちによる第二次大陸会議は、新しい大陸軍を率いる人として、<b>ジョージ・ワシントン</b>を選びました。</p>`,
    cam: { target: [ST.march, 0.4, 0.2], az: 0, el: 36, dist: 42 }, lit: 'redcoats', look: {}, scene: 'march',
    fig: "コンコードへの行進と帰り道",
  },
  {
    kicker: "5.4 · 5年生", title: "独立宣言", sub: `${M.DECL.date}`,
    body: `
      <p class="lede">${M.DECL.date}、${M.DECL.place}の大陸会議は、<b>独立宣言</b>を採択しました。植民地は、いまや自由で独立した州だと宣言しました。</p>
      <p>${M.DECL.author}が、その大部分を書きました。いちばん有名な言葉は、次のものです。</p>
      <blockquote>「${M.QUOTE}」</blockquote>
      <p>宣言は、国王が植民地に行った悪いことを並べました。${M.DECL.signers}人の男性が署名しました。</p>
      <p>当時、「すべての人」には、本当はみんなが入っていたわけではありませんでした。奴隷にされた人々、女性、先住民は、この権利をもらえませんでした。それ以来、この約束がすべての人にとって本当になるように、人々は努力を続けてきました。</p>`,
    cam: { target: [ST.decl, 0, 0], az: 0, el: 62, dist: 36 }, lit: 'signers', look: {}, scene: 'decl',
    fig: "独立宣言と署名",
  },
  {
    kicker: "5.5 · 5年生", title: "独立を勝ちとる", sub: "サラトガ、バレーフォージ、ヨークタウン",
    body: `
      <p class="lede">戦争は8年続きました。大陸軍はイギリス軍より小さくて貧しかったのですが、あきらめませんでした。</p>
      <ul class="rules">
        <li><b>サラトガ（${M.WIN.saratoga}年）</b>：アメリカの勝利。これでフランスは、${M.WIN.france}年にアメリカ側について戦争に加わることを決めました。</li>
        <li><b>バレーフォージ</b>：ワシントンの軍は、1777〜78年の寒い冬をそこで、飢えながら過ごし、よりよく戦えるように訓練しました。</li>
        <li><b>ヨークタウン</b>：アメリカ軍とフランス軍がイギリス軍をとじこめ、フランスの艦隊がイギリスの船を近づけませんでした。イギリス軍は${M.WIN.yorktown}に降伏しました。</li>
      </ul>
      <p>${M.WIN.treaty}に結ばれた<b>パリ条約</b>で、イギリスはアメリカ合衆国を認めました。その土地は、西はミシシッピ川までのびていました。</p>`,
    cam: { target: at('win', -84, 38), az: 0, el: 58, dist: 70 }, lit: 'us1783', look: {}, scene: 'win',
    fig: "1783年のアメリカ合衆国",
  },
];

const c = s => s.c;
export const PLATES = {
  timeline: { text: "年表は、出来事を起きた順にならべます。", facts: () => [['from', String(M.FROM)], ['to', String(M.TO)]] },
  events: { text: "それぞれの柱が、独立への道の出来事です。", facts: s => { const e = M.eventAt(M.lineYear(c(s))); return e ? [['year', String(e[0])], ['event', e[1]]] : [['year', "1754年より前"]]; } },
  namap: { text: "北アメリカ。戦争で、だれが領有するかが変わりました。", facts: () => [['war', `${M.WAR.from}–${M.WAR.to}`]] },
  britain: { text: "イギリスの土地：植民地、そのあとカナダとミシシッピ川の東の土地。", facts: () => [['won', String(M.WAR.to)]] },
  france: { text: "フランスの土地。1763年にすべて手ばなしました。", facts: () => [['lost', String(M.WAR.to)]] },
  spain: { text: "スペインは、ミシシッピ川の西のルイジアナを受けとりました。", facts: () => [['from', String(M.WAR.to)]] },
  proclamation: { text: "1763年の宣言線：植民地の人々は、アパラチア山脈の西に住んではいけない。", facts: () => [['drawn', '1763']] },
  harbor: { text: "ボストン港。茶の船がつながれていた場所です。", facts: () => [['date', M.PARTY.date]] },
  teaship: { text: "その夜、乗りこまれた3隻の茶の船のうちの1隻。", facts: () => [['ships', '3']] },
  tea: { text: `税のかかった茶の箱が、海に投げこまれました。全部で${M.PARTY.chests}箱。`, facts: s => [["舷側ごしに投げこまれたようす", `${Math.floor(M.dumped(c(s)))} of ${M.CRATES}`], ["合計", String(M.PARTY.chests)]] },
  patriots: { text: "自由の息子たち。イギリスの税に抗議した植民地の人々。", facts: () => [['protest', "茶法"]] },
  road: { text: "ボストンから西のレキシントンとコンコードへ向かう道。", facts: () => [['date', M.BATTLE.date]] },
  redcoats: { text: "イギリス兵。制服の色から「赤い上着（レッドコート）」とよばれました。", facts: s => [['marching', M.U(c(s)) < 0.5 ? "コンコードへ向かう" : "ボストンへ戻る"]] },
  militia: { text: "植民地の民兵：戦うための訓練を受けた農民や町の人々。", facts: () => [['towns', "レキシントン、コンコード"]] },
  declaration: { text: "独立宣言：植民地は、自由で独立した州になります。", facts: () => [['adopted', M.DECL.date], ["おもに書いた人", M.DECL.author]] },
  signers: { text: `署名が書きこまれていきます。全部で${M.DECL.signers}人。`, facts: s => [['signed', `${M.signed(c(s))} of ${M.DECL.signers}`]] },
  quill: { text: "書類は、羽ペンとインクで書かれました。", facts: () => [['place', M.DECL.place]] },
  usmap: { text: "戦争のあとの北アメリカ。", facts: () => [['treaty', M.WIN.treaty]] },
  us1783: { text: "1783年のアメリカ合衆国：大西洋からミシシッピ川まで。", facts: () => [["西のはし", "ミシシッピ川"], ['states', '13']] },
  yorktown: { text: "ヨークタウン。最後の大きな戦いが終わった場所。", facts: () => [['surrender', M.WIN.yorktown]] },
  fleet: { text: "フランスの軍艦が、イギリス海軍が自軍を助けに来るのを防ぎました。", facts: () => [['ally', `フランス、${M.WIN.france}年から`]] },
};
