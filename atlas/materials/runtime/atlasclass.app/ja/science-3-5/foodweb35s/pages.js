// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "第9章", title: "食物網と物質の循環", sub: "植物・動物・分解者",
    body: `
      <p class="lede">すべての生き物は、体をつくるための<b>物質</b>と、生きるための<b>エネルギー</b>を必要とします。</p>
      <p>植物は、空気・水・日光から食べものをつくります。動物は、植物やほかの動物を食べて、物質とエネルギーを得ます。生き物が死ぬと、分解者がそれを分解し、物質は土や空気にもどって、また使われます。</p>`,
    cam: { target: [ST.web, 3.8, 0], az: 0, el: 6, dist: 38 }, lit: 'matter3', look: {}, scene: 'web',
    fig: "食物網",
  },
  {
    kicker: "9.1 · 5年生", title: "植物は空気と水からできている", sub: "土からではない",
    body: `
      <p class="lede">木の幹は、どこから来るのでしょう。大部分は土ではなく、<b>空気</b>と<b>水</b>からです。</p>
      <p>約400年前、ヤン・バプティスタ・ファン・ヘルモントは、${M.WILLOW.start} lb のヤナギを、かわかした土 ${M.WILLOW.soil} lb を入れた鉢に植えました。与えたのは雨水だけです。${M.WILLOW.years} 年後、木の重さは約 ${M.WILLOW.end} lb になっていました。土は約 ${M.WILLOW.lostOz} オンスしか減っていませんでした。</p>
      ${rows(['', "開始時", `${M.WILLOW.years}年後`], [['willow', `${M.WILLOW.start} lb`, `約 ${M.WILLOW.end} lb`], ['soil', `${M.WILLOW.soil} lb`, `${M.WILLOW.lostOz} oz 減った`]])}
      <p>ファン・ヘルモントは、すべて水のおかげだと考えました。いまでは、葉が空気中の気体、<b>二酸化炭素</b>もとりこんでいることがわかっています。植物は日光を使って、二酸化炭素と水から体をつくるのです。</p>`,
    cam: { target: [ST.willow, 2.4, 0], az: -8, el: 10, dist: 28 }, lit: 'air1', look: {}, scene: 'willow',
    fig: "ファン・ヘルモントのヤナギ",
  },
  {
    kicker: "9.2 · 5年生", title: "太陽のエネルギー", sub: "食べもののエネルギーは、もとは日光だった",
    body: `
      <p class="lede">植物は日光からエネルギーをとらえ、つくった食べものの中にためます。どの動物の食べものにあるエネルギーも、もとは太陽のエネルギーでした。</p>
      <p><b>食物連鎖</b>は、だれがだれを食べるかを示します。${M.CHAIN.join(' → ')}。矢印は、食べものから食べる生き物へ、エネルギーが進む向きを指しています。</p>
      <p>動物は、食べたエネルギーのほとんどを、動く・育つ・体をあたたかく保つために使います。次に食べる生き物に伝わるのは、約10分の1だけです（目安。量は作ったものです）。</p>
      ${rows(['', 'energy'], M.CHAIN.slice(1).map((n, i) => [n, `${M.ENERGY[i]} units`]))}`,
    cam: { target: [ST.chain - 0.4, 2.2, 0], az: -6, el: 10, dist: 36 }, lit: 'energy2', look: {}, scene: 'chain',
    fig: "食物連鎖",
  },
  {
    kicker: "9.3 · 5年生", title: "食物網", sub: "たくさんの連鎖がつながったもの",
    body: `
      <p class="lede">ほとんどの動物は、1種類より多くの食べものを食べます。たくさんの食物連鎖をつなげると、<b>食物網</b>になります。</p>
      <ul class="rules">
        <li><b>生産者</b>は自分で食べものをつくります。ここでは${Object.keys(M.NODES).filter(n => M.NODES[n] === 'producer').join(' and ')}です。</li>
        <li><b>消費者</b>はほかの生き物を食べます。ウサギは植物を食べ、キツネやフクロウはほかの動物を食べます。</li>
      </ul>
      <p>この網では、ネズミは${M.eatenBy('mouse').join(', the ')}に食べられます。ネズミがいなくなると、それらの動物は食べものが少なくなります。</p>
      <p>赤い点は、ひとつの道すじをたどります。${M.PATH3.join(' → ')}。</p>`,
    cam: { target: [ST.web, 3.8, 0], az: 8, el: 4, dist: 38 }, lit: 'links3', look: {}, scene: 'web',
    fig: "だれがだれを食べるか",
  },
  {
    kicker: "9.4 · 5年生", title: "分解者と物質の循環", sub: "むだになるものはない",
    body: `
      <p class="lede"><b>分解者</b>は、ミミズ・キノコ・細菌などで、枯れた植物、死んだ動物、ふんを食べます。</p>
      <p>それらを細かくくだきます。無機養分は土にもどり、気体は空気にもどります。植物はそれをまたとりこみます。</p>
      <p>このように、物質は輪になってめぐります。${M.CYCLE.join(' → ')} → また植物へ。</p>
      <p>分解者がいなければ、落ち葉がつもり、土は植物に必要なものを使いはたしてしまいます。</p>`,
    cam: { target: [ST.cycle, 0.8, 0], az: 0, el: 40, dist: 30 }, lit: 'decomp4', look: {}, scene: 'cycle',
    fig: "物質の輪",
  },
];

const critter = n => ({ text: M.NODES[n] === 'producer' ? `${cap(n)}：生産者。空気・水・日光から自分で食べものをつくる。` : `${cap(n)}：消費者。`,
  facts: () => [['eats', M.foodOf(n).join(', ') || "なし：食べものをつくる"], ["食べられる相手", M.eatenBy(n).join(', ') || "ここにはなし"]] });
export const PLATES = {
  pot1: { text: "かわかした土の鉢。前と後ではかる。", facts: () => [["はじめの土", `${M.WILLOW.soil} lb`], ['lost', `約 ${M.WILLOW.lostOz} oz`]] },
  tree1: { text: "ヤナギ。小さな苗から若い木に育った。", facts: s => [['year', String(M.year(s.c))], ["植えたとき", `${M.WILLOW.start} lb`], [`${M.WILLOW.years}年後`, `約 ${M.WILLOW.end} lb`]] },
  air1: { text: "空気中の二酸化炭素。葉がとりこむ。木の新しい物質の大部分は、これからできた。", facts: () => [["木がふえた分", `約 ${M.GAIN} lb`]] },
  water1: { text: "雨が土にしみこみ、根が吸い上げて木に送る。", facts: () => [] },
  bars1: { text: "重さをはかった結果：木は大きくふえ、土はほとんど変わらなかった。", facts: () => [['tree', `${M.WILLOW.start} lb → ${M.WILLOW.end} lb`], ['soil', `${M.WILLOW.soil} lb → ${M.WILLOW.lostOz} oz 減った`]] },
  ground2: { text: "草地。", facts: () => [] },
  sun2: { text: "太陽：どの食物連鎖でも、エネルギーのもと。", facts: () => [] },
  grass2: { text: "草は日光をとらえ、つくった食べものの中にエネルギーをためる。", facts: () => [['energy', `${M.ENERGY[0]} 単位（作った数）`]] },
  rabbit2: { text: "ウサギは草を食べて、そのエネルギーの一部を得る。", facts: () => [['energy', `${M.ENERGY[1]} units`]] },
  fox2: { text: "キツネはウサギを食べて、そのエネルギーの一部を得る。", facts: () => [['energy', `${M.ENERGY[2]} units`]] },
  arrows2: { text: "矢印は、食べものから食べる生き物へ向かう。エネルギーが進む向き。", facts: () => [] },
  energy2: { text: "太陽からのエネルギーが連鎖を伝わる。1つ進むごとに、伝わる量は少なくなる。", facts: () => [["1つ進むごとに伝わる量", `約 1/${M.TENTH}`]] },
  board3: { text: "食物網：たくさんの食物連鎖がつながったもの。", facts: () => [] },
  ...Object.fromEntries(Object.keys(M.NODES).map(n => [`${n}3`, critter(n)])),
  links3: { text: "矢印は、どれも食べものから食べる生き物へ向かう。", facts: () => [['links', String(M.EATS.length)]] },
  matter3: { text: "網の中を動く食べもの。物質とエネルギーを運ぶ。", facts: () => [['path', M.PATH3.join(' → ')]] },
  ground4: { text: "森の地面。落ち葉が落ちてくさる場所。", facts: () => [] },
  plant4: { text: "植物は、空気・水・土の中の無機養分から体をつくる。", facts: () => [] },
  animal4: { text: "動物は植物を食べ、その物質が体になる。", facts: () => [] },
  waste4: { text: "落ち葉・ふん・死んだ体：分解者の食べもの。", facts: () => [] },
  decomp4: { text: "分解者（ミミズ・キノコ・細菌）は残りものを分解して、土や空気にもどす。", facts: () => [] },
  soil4: { text: "土。分解者がもどした無機養分をもつ。", facts: () => [] },
  loop4: { text: "物質がめぐる輪。", facts: s => [["現在地", M.stage4(s.c)]] },
  matter4: { text: "めぐる物質：同じ物質が、何度も何度も使われる。", facts: s => [["現在地", M.stage4(s.c)]] },
};
