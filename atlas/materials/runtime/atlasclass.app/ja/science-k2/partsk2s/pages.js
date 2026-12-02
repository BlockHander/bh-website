// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });

export const PAGES = [
  {
    kicker: "第5章", title: "植物と動物のからだの部分", sub: "生きるために役立つからだの部分",
    body: `
      <p class="lede">植物には、からだの部分がある。動物にも、ある。</p>
      <p>それぞれの部分には、はたらきがある。必要なものを手に入れたり、身を守ったりするのに役立つ。</p>
      <p>植物が育つようすを見よう。${M.PARTS.length}つの部分を見つけてみよう：${M.PARTS.map(p => p.name.toLowerCase()).join(', ')}。</p>`,
    cam: cam('open', 23, { dy: 0.9 }), lit: 'plant0', look: {}, scene: 'open',
    fig: "植物と、そのからだの部分",
  },
  {
    kicker: '5.1 · Grade 1', title: "植物の部分", sub: "それぞれの部分のはたらき",
    body: `
      <p class="lede">植物のそれぞれの部分には、はたらきがある。</p>
      <ul class="rules">${M.PARTS.map(p => `<li><b>${p.name}</b> ${p.job}.</li>`).join('')}</ul>
      <p>水を見よう。水は、根から入り、くきをのぼって、葉まで行く。</p>`,
    cam: cam('plant', 23, { dy: 0.9 }), lit: 'water1', look: {}, scene: 'plant',
    fig: "水が植物の中をのぼる",
  },
  {
    kicker: '5.2 · Grade 1', title: "動物のからだの部分", sub: "動く、感じる、身を守る",
    body: `
      <p class="lede">動物には、生きるために役立つからだの部分がある。</p>
      <p>ウサギには、とんだり走ったりするための強い<b>足</b>がある。見るための<b>目</b>と、聞くための長い<b>耳</b>もある。</p>
      <p>カメには、かたい<b>こうら</b>がある。きけんがくると、頭をこうらの中にひっこめる。</p>
      <p>つばさ、ひれ、つめ、毛は、ほかの動物の役に立つ。</p>`,
    cam: cam('animal', 26, { dy: 1.0 }), lit: 'turtle2', look: {}, scene: 'animal',
    fig: "ウサギとカメ",
  },
  {
    kicker: "5.3 · 1年生", title: "自然をまねる", sub: "植物や動物から生まれたアイデア",
    body: `
      <p class="lede">イガは、小さなかぎ針でおおわれた、たねの入れもの。</p>
      <p>かぎ針は、動物の毛にひっかかる。そうして、たねは遠くまで運ばれる。</p>
      <p>${M.IDEA_YEAR3}年、ジョルジュ・デ・メストラルという人が、犬をつれて散歩から帰ってきた。犬の毛じゅうに、イガがくっついていた。</p>
      <p>彼は、一方に小さなかぎ針、もう一方にわっかがついたテープを作った。これを<b>面ファスナー</b>という。みなさんのくつについているかもしれない！</p>`,
    cam: cam('burr', 26, { dy: 0.8 }), lit: 'burr3', look: {}, scene: 'burr',
    fig: "イガと面ファスナー",
  },
  {
    kicker: "5.4 · 1年生", title: "親は子を助ける", sub: "鳴く、えさをあげる",
    body: `
      <p class="lede">ひなの鳥は、まだ自分でえさをとれない。</p>
      <p>${M.CHICKS4}羽のひなが、くちばしを開けて鳴く。親はその声を聞く。えさをもって、巣に飛んでくる。</p>
      <p>多くの親は、子にえさをあげ、あたためて、守る。子の動物は、助けがほしいとき、鳴いたり、よんだりする。</p>`,
    cam: cam('nest', 24, { dy: 2.2, dx: 0.4 }), lit: 'parent4', look: {}, scene: 'nest',
    fig: "親の鳥が、ひなにえさをあげる",
  },
  {
    kicker: "5.5 · 1年生", title: "親に似ている", sub: "似ているけれど、そっくりではない",
    body: `
      <p class="lede">子の動物は、親によく似ている。</p>
      <p>この${M.PUPS5}ひきの子は、親と同じかたちをしている。足が4本、しっぽが1本、耳が2つある。</p>
      <p>でも、そっくりではない。毛が黒いものもいる。耳がたれているものもいる。大きさも、親より小さい。</p>
      <p>植物の子も、親の植物と同じように似ている。</p>`,
    cam: cam('family', 25, { dy: 1.0, dx: -0.4 }), lit: 'young5', look: {}, scene: 'family',
    fig: "親と子",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  soil0: { text: "根は、土の中へ下にのびる。", facts: () => [['roots', M.PARTS[0].job]] },
  plant0: { text: "どの部分にも、はたらきがある。", facts: s => [['part', M.PARTS[M.showPart0(s.c)].name], ['job', M.PARTS[M.showPart0(s.c)].job]] },
  roots1: { text: "根は、土から水をすいとる。", facts: () => [['job', M.PARTS[0].job]] },
  plant1: { text: "くき、葉、花。", facts: () => M.PARTS.slice(1).map(p => [p.name.toLowerCase(), p.job]) },
  water1: { text: "水は、根から葉へのぼっていく。", facts: () => [['path', "根、くき、葉"]] },
  animal2: { text: "足で動く。目で見る。耳で聞く。", facts: () => [['legs', '4'], ['ears', "2つ、長い"]] },
  turtle2: { text: "かたいこうらが身を守る。", facts: s => [['head', M.hide2(s.c) > 0.5 ? 'inside' : 'out']] },
  fur3: { text: "やわらかい毛。かぎ針がひっかかる。", facts: () => [] },
  burr3: { text: "小さなかぎ針のついた、たねの入れもの。", facts: s => [['stuck?', M.stick3(s.c) > 0.9 ? 'yes' : 'no']] },
  tape3: { text: "一方にかぎ針、もう一方にわっか。", facts: () => [['idea', `${M.IDEA_YEAR3}、イガから`]] },
  nest4: { text: "ひなは、巣の中にいる。", facts: () => [['chicks', `${M.CHICKS4}`]] },
  chicks4: { text: "くちばしを開けて鳴く。", facts: s => [['now', M.beg4(s.c) ? 'calling' : 'fed']] },
  parent4: { text: "親が、えさを運んでくる。", facts: () => [['food', "ミミズ"]] },
  parent5: { text: "大人の動物。", facts: () => [['size', 'big']] },
  young5: { text: "親に似ているが、そっくりではない。", facts: () => M.LITTER5.map((p, i) => [`young ${i + 1}`, `${p.coat === 'dark' ? 'dark' : 'light'}の毛、耳は${p.ears === 'up' ? 'up' : 'flopped'}`]) },
};
