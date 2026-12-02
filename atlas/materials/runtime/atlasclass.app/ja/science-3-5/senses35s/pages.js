// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const k = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "第6章", title: "からだのつくりと感覚", sub: "生き物が生きのこるのに役立つ部分",
    body: `
      <p class="lede">生き物はみな、いくつもの部分でできています。それぞれの部分には、生きて、育ち、なかまをふやすのに役立つはたらきがあります。</p>
      <p>図では、植物の根から茎を通って葉まで、水がのぼっていきます。このあとのページでは、動物のからだの中を見たり、光が目に入るようすを追ったり、子どもがボールをキャッチするところを見たりします。</p>`,
    cam: { target: [ST.plant, 1.4, 0], az: -14, el: 10, dist: 26 }, lit: 'flower1', look: {}, scene: 'plant',
    fig: "花をつけた植物",
  },
  {
    kicker: "6.1 · 4年生", title: "植物の部分とそのはたらき", sub: "根、茎、葉、花、トゲ",
    body: `
      <p class="lede">植物の部分は、力を合わせて植物を生かしています。それぞれの部分に、自分のはたらきがあります。</p>
      ${rows(['part', "その役割"], M.PLANT.map(([a, b]) => [cap(a), b]))}
      <p>青い水を見てください。水は根から入り、茎をのぼり、葉まで行きます。トゲや花のように、<b>外</b>にあるつくりもあります。茎の中の水を運ぶ細い管のように、<b>中</b>にあるつくりもあります。</p>`,
    cam: { target: [ST.plant, 0.8, 0], az: 12, el: 8, dist: 26 }, lit: 'stem1', look: {}, scene: 'plant',
    fig: "植物をのぼる水",
  },
  {
    kicker: "6.2 · 4年生", title: "動物のからだの中と外", sub: "からだをはたらかせ続ける臓器",
    body: `
      <p class="lede">動物のからだには、中にも外にも部分があります。それぞれが、動物が生きのこるのに役立っています。</p>
      ${rows(['inside', "その役割"], M.ORGANS.map(([a, b]) => [cap(a), b]))}
      <p>図では、赤い心臓がどうし、青い肺に空気が入ります。安静にしているおとなの心臓は、1分間に約${M.HEART.lo}〜${M.HEART.hi}回どうします。</p>
      <p>外の部分も役立ちます：${M.OUTSIDE.map(([a, b]) => `${a} ${b}`).join('; ')}。</p>`,
    cam: { target: [ST.body, 3.6, 0], az: -10, el: 6, dist: 28 }, lit: 'heart2', look: {}, scene: 'body',
    fig: "からだの中の臓器",
  },
  {
    kicker: "6.3 · 4年生", title: "ものが見えるしくみ", sub: "光がものではね返って、目に入る",
    body: `
      <p class="lede">ものが見えるのは、光がそのものではね返って、目に入るからです。</p>
      <p>ランプは自分で光を出しますが、リンゴは出しません。ランプの光がリンゴにあたって、はね返ります。そのうちの一部の光が目に入るので、目はリンゴを見ることができます。</p>
      <p>つぎに、ランプを消します。リンゴではね返る光がないので、目には何も見えません。暗い部屋でものが見えないのは、そのためです。</p>
      <p>光はとても速く、1秒間に約${k(M.LIGHT_KM_S)}キロメートル進みます。</p>`,
    cam: { target: [ST.see + 0.3, 2.4, 0], az: 0, el: 10, dist: 32 }, lit: 'light3', look: {}, scene: 'see',
    fig: "ランプ、リンゴ、目",
  },
  {
    kicker: "6.4 · 4年生", title: "感覚、脳、反応", sub: "感じて、考えて、そして動く",
    body: `
      <p class="lede">感覚は情報を集めます。脳はそれを理解して、どうするかを決めます。</p>
      <p>5つの感覚は${M.SENSES.map(([a, b]) => `${a} (${b})`).join(', ')}です。</p>
      <p>図では、目がボールを見ます。知らせが脳に届きます。脳が腕に知らせを送り、手がボールをキャッチします。これらはすべて、1秒もかかりません。</p>
      <p>脳は<b>おぼえて</b>もいます。練習すると、キャッチが速くなります。作ったクラスのテストでは、ものさしがつかまれるまでに落ちる長さが、回を重ねるごとに短くなりました：</p>
      ${rows(['try', ...M.TRIES.map((_, i) => i + 1)], [["ものさしが落ちた長さ（cm）", ...M.TRIES]])}`,
    cam: { target: [ST.react + 0.5, 2.4, 0], az: -14, el: 8, dist: 24 }, lit: 'nerves4', look: {}, scene: 'react',
    fig: "ボールを見てキャッチする",
  },
];

export const PLATES = {
  soil1: { text: "土は、水と根をささえている。", facts: () => [] },
  roots1: { text: `根：${M.PLANT[0][1]}。`, facts: () => [] },
  stem1: { text: `茎は${M.PLANT[1][1]}。`, facts: () => [] },
  thorns1: { text: `トゲは${M.PLANT[4][1]}。`, facts: () => [] },
  leaves1: { text: `葉は${M.PLANT[2][1]}。`, facts: () => [] },
  flower1: { text: `花は${M.PLANT[3][1]}。`, facts: () => [] },
  water1: { text: "土の中の水が、根から入り、茎をのぼって葉まで行く。", facts: () => [] },
  skin2: { text: `皮ふ：${M.OUTSIDE[0][1]}。`, facts: () => [] },
  brain2: { text: `脳は${M.ORGANS[0][1]}。`, facts: () => [] },
  lungs2: { text: `肺は${M.ORGANS[2][1]}。`, facts: () => [["図の中の呼吸", `毎分${M.perMinute(M.BREATH)}`]] },
  heart2: { text: `心臓は${M.ORGANS[1][1]}。`, facts: () => [["安静にしているおとな", `1分間に${M.HEART.lo}〜${M.HEART.hi}回`], ["図中", `毎分${M.perMinute(M.BEAT)}`]] },
  stomach2: { text: `胃は${M.ORGANS[3][1]}。`, facts: () => [] },
  table3: { text: "リンゴをのせる台。", facts: () => [] },
  lamp3: { text: "ランプは、自分で光を出す。", facts: s => [['lamp', M.lampOn(s.c) ? 'on' : 'off']] },
  apple3: { text: "リンゴは、自分では光を出さない。はね返った光で、リンゴが見える。", facts: () => [] },
  eye3: { text: "目は、リンゴからの光が目に入ったときだけ、リンゴを見る。", facts: s => [["リンゴが見える", M.lampOn(s.c) ? 'yes' : 'no']] },
  light3: { text: "ランプの光が、リンゴではね返って、目に入る。", facts: () => [['speed', `1秒間に約${k(M.LIGHT_KM_S)} km`]] },
  dark3: { text: "ランプを消すと、リンゴではね返る光がないので、何も見えない。", facts: () => [] },
  kid4: { text: "ボールをキャッチしようとしている子ども。", facts: s => [['now', M.STEP(s.c)]] },
  eyes4: { text: "目が、ボールが来るのを感じとる。", facts: () => [] },
  arms4: { text: "脳から知らせが届くと、腕と手が動く。", facts: () => [] },
  ball4: { text: "子どもに向かって投げられたボール。", facts: () => [] },
  nerves4: { text: "知らせ：目から脳へ、そして脳から腕へ。", facts: s => [['now', M.STEP(s.c)]] },
};
