// The Constitution and our government, page by page: text on the left; for the figure the camera, the one lit thing and
// which scene's readout shows. Every date, number and rule comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const BR = { target: [ST.branches, 0.6, 0.2], az: 0, el: 40, dist: 46 };
const [rx, rz] = mapPt(-77, 38.8);

export const PAGES = [
  {
    kicker: "第6章", title: "憲法と私たちの政府", sub: "3つの部門、3つのレベル、そしてわたしたちの権利",
    body: `
      <p class="lede"><b>合衆国憲法</b>は、アメリカ合衆国の政府のための計画。国でいちばん高い法律だ。</p>
      <p>憲法は、国の政府を3つの<b>部門</b>に分ける。そうすることで、1人や1つの集まりだけが、すべての力をもたないようにしている：</p>
      ${rows(['branch', 'who', "その役割"], M.BRANCHES.map(b => [b.name, b.who, b.job]))}
      <p>図では、それぞれの部門が順番に光る。</p>`,
    cam: BR, lit: 'leg', look: { checks: 0 }, scene: 'branches',
    fig: "政府の3つの部門",
  },
  {
    kicker: "6.1 · 5年生", title: "憲法を書く", sub: "新しい国のための、より強い計画",
    body: `
      <p class="lede">アメリカ合衆国の最初の計画、<b>連合規約</b>は、国の政府を弱いものにした。税金を集めることができず、大統領も、国の裁判所もなかった。</p>
      <p>${M.CONVENTION.year}年、${M.CONVENTION.delegates}人の代表が${M.CONVENTION.place}に集まり、新しい計画を書いた。そのうち${M.CONVENTION.signers}人が、${M.CONVENTION.signed}に憲法に署名した。憲法は<b>前文</b>ではじまる：</p>
      <blockquote>“${M.PREAMBLE}”</blockquote>
      <p>13州のうち${M.NEEDED}州が、これを<b>批准</b>、つまり承認しなければならなかった。1788年6月、New Hampshire が${M.ord(M.NEEDED)}番めだった。ジョージ・ワシントンは、1789年に最初の大統領になった。</p>`,
    cam: { target: [rx, 0, rz], az: 0, el: 60, dist: 66 }, lit: 'ratified', look: { checks: 0 }, scene: 'ratify',
    fig: "州が、1つずつ批准する",
  },
  {
    kicker: "6.2 · 5年生", title: "三つの部門", sub: "法律をつくり、実行し、意味を決める",
    body: `
      <ul class="rules">
        ${M.BRANCHES.map(b => `<li><b>${b.name}部門</b>：${b.who}。はたらき：${b.job}。構成：${b.parts}。</li>`).join('\n        ')}
      </ul>
      <p>法案は、議会の両方の院が通し、大統領が署名すると、法律になる。</p>
      <p>どの州にも、上院議員が${M.SENATE / 50}人いるので、全部で${M.SENATE}人。下院は${M.HOUSE}人で、それぞれの州に住む人の数にしたがって、州ごとに分けられる。</p>`,
    cam: BR, lit: 'exe', look: { checks: 0 }, scene: 'branches',
    fig: "議会、大統領、裁判所",
  },
  {
    kicker: "6.3 · 5年生", title: "抑制と均衡", sub: "各部門が他の部門を止められる",
    body: `
      <p class="lede">憲法は、それぞれの部門に、ほかの2つを<b>抑制</b>（チェック）、つまり制限する方法をあたえている。これによって、力の<b>均衡</b>がたもたれる。</p>
      <ul class="rules">
        ${M.CHECKS.map(k => `<li>${k[2]}</li>`).join('\n        ')}
      </ul>
      <p>図の青い矢じるしは、それぞれの抑制を、使う部門から、制限される部門へ向けて表している。</p>`,
    cam: BR, lit: 'checks', look: { checks: 1 }, scene: 'branches',
    fig: "部門のあいだで行われる抑制",
  },
  {
    kicker: "6.4 · 3〜4年生", title: "連邦、州、地方", sub: "3つのレベルの政府",
    body: `
      <p class="lede">わたしたちは、同時に3つのレベルの政府のもとでくらしている。どのレベルにも、指導者と、法律をつくる集まりがある。</p>
      ${rows(['level', 'leader', "おもな仕事"], M.LEVELS.map(l => [l.name, l.leader, l.does]))}
      <p>法律をつくるのは、${M.LEVELS.map(l => `${l.laws} (${l.key})`).join(', ')}。</p>
      <p>どの州にも、自分の州の憲法と3つの部門があり、国の政府によく似ている。地方政府は、身近なことを担当している。</p>`,
    cam: { target: [ST.levels, 0.8, 0], az: 0, el: 38, dist: 40 }, lit: 'local', look: { checks: 0 }, scene: 'levels',
    fig: "連邦、州、地方",
  },
  {
    kicker: "6.5 · 5年生", title: "権利と責任", sub: "権利章典と、市民がすること",
    body: `
      <p class="lede"><b>権利章典</b>（Bill of Rights）は、合衆国憲法の最初の${M.BILL.amendments}の<b>修正条項</b>、つまり変更点です。人々の権利を守るために${M.BILL.ratified}に加えられました。</p>
      <p>修正第1条は、5つの自由を守っています。${M.FREEDOMS.slice(0, -1).join(', ')}と${M.FREEDOMS.at(-1)}です。今では、憲法には${M.BILL.total}の修正条項があります。</p>
      <p>市民には<b>責任</b>もあります。</p>
      <ul class="rules">
        <li>${M.BILL.votingAge}歳から、選挙で投票する。</li>
        <li>法律を守り、税金を納める。</li>
        <li>呼ばれたら、陪審員になる。</li>
        <li>世の中のことに関心をもち、ほかの人の権利を尊重する。</li>
      </ul>`,
    cam: { target: [ST.rights, 0.6, 0], az: 0, el: 30, dist: 40 }, lit: 'bill', look: { checks: 0 }, scene: 'rights',
    fig: "権利章典の10の修正条項",
  },
];

const c = s => s.c;
const branch = k => M.BRANCHES.find(b => b.key === k);
export const PLATES = {
  mall: { text: "国の政府はワシントンD.C.にあります。", facts: () => [['branches', String(M.BRANCHES.length)]] },
  leg: { text: "連邦議会議事堂。連邦議会が開かれる場所で、上院は一方の棟、下院はもう一方の棟にあります。", facts: () => [['job', branch('leg').job], ['senators', String(M.SENATE)], ['representatives', String(M.HOUSE)]] },
  exe: { text: "ホワイトハウス。大統領が暮らし、仕事をする場所です。", facts: () => [['job', branch('exe').job], ['term', `${M.TERM}年、最長で2期まで`]] },
  jud: { text: "連邦最高裁判所。国でいちばん上の裁判所です。", facts: () => [['job', branch('jud').job], ['justices', String(M.JUSTICES)]] },
  checks: { text: "抑制。ある部門がほかの部門を制限すること。", facts: s => { const k = M.CHECKS[M.checkAt(c(s))]; return [['from', branch(k[0]).name], ['to', branch(k[1]).name]]; } },
  states: { text: "13の州が、それぞれ批准するかどうかを決めました。", facts: () => [['needed', `13州中${M.NEEDED}州`]] },
  ratified: { text: "批准した州（順番どおり）。青：9番目のニューハンプシャー州で、憲法が発効しました。", facts: s => { const n = M.ratified(c(s)); return [['ratified', `13州中${n}州`], ...(n ? [['latest', `${M.RATIFY[n - 1][1]}, ${M.RATIFY[n - 1][2]}`]] : [])]; } },
  federal: { text: "連邦政府は、国全体のために働きます。", facts: () => [['leader', M.LEVELS[0].leader], ['lawmakers', M.LEVELS[0].laws]] },
  state: { text: "州政府は、ひとつの州の人々のために働きます。", facts: () => [['leader', M.LEVELS[1].leader], ['lawmakers', M.LEVELS[1].laws]] },
  local: { text: "地方政府は、ひとつの市や町、郡のために働きます。", facts: () => [['leader', M.LEVELS[2].leader], ['lawmakers', M.LEVELS[2].laws]] },
  citizens: { text: "市民はみんな、3つのレベルの政府のもとで同時に暮らしています。", facts: () => [['levels', '3']] },
  bill: { text: `権利章典：最初の${M.BILL.amendments}の修正条項。${M.BILL.ratified}に加えられました。`, facts: s => { const k = M.rightAt(c(s)); return [['amendment', M.ord(k + 1)], ['protects', M.RIGHTS[k]]]; } },
  vote: { text: "投票：市民の権利であり、責任です。", facts: () => [["投票できる年齢", String(M.BILL.votingAge)], ['since', String(M.BILL.votingYear)]] },
};
