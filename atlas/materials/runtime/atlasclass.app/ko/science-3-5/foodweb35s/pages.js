// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "9장", title: "먹이 그물과 물질 순환", sub: "식물, 동물, 분해자",
    body: `
      <p class="lede">살아 있는 모든 것은 몸을 만들 <b>물질</b>과 살아갈 <b>에너지</b>가 필요합니다.</p>
      <p>식물은 공기, 물, 햇빛으로 양분을 만듭니다. 동물은 식물이나 다른 동물을 먹어서 물질과 에너지를 얻습니다. 생물이 죽으면 분해자가 그 몸을 분해하고, 물질은 다시 흙과 공기로 돌아가 또 쓰입니다.</p>`,
    cam: { target: [ST.web, 3.8, 0], az: 0, el: 6, dist: 38 }, lit: 'matter3', look: {}, scene: 'web',
    fig: "먹이 그물",
  },
  {
    kicker: "9.1 · 5학년", title: "식물은 공기와 물로 만들어진다", sub: "흙에서가 아니라",
    body: `
      <p class="lede">나무의 목재는 어디에서 올까요? 흙이 아니라 대부분 <b>공기</b>와 <b>물</b>에서 옵니다.</p>
      <p>약 400년 전에 얀 밥티스타 판 헬몬트는 말린 흙 ${M.WILLOW.soil} lb가 담긴 화분에 ${M.WILLOW.start} lb짜리 버드나무를 심었습니다. 빗물만 주었습니다. ${M.WILLOW.years}년 뒤 나무의 무게는 약 ${M.WILLOW.end} lb가 되었습니다. 흙은 약 ${M.WILLOW.lostOz} 온스만 줄었습니다.</p>
        ${rows(['', "시작 시점", `${M.WILLOW.years}년 후`], [['willow', `${M.WILLOW.start} lb`, `약 ${M.WILLOW.end} lb`], ['soil', `${M.WILLOW.soil} lb`, `${M.WILLOW.lostOz} oz 줄어듦`]])}
      <p>판 헬몬트는 모두 물 덕분이라고 생각했습니다. 오늘날 우리는 잎이 공기 중의 기체인 <b>이산화 탄소</b>도 받아들인다는 것을 압니다. 식물은 햇빛을 이용해 이산화 탄소와 물로 몸을 만듭니다.</p>`,
    cam: { target: [ST.willow, 2.4, 0], az: -8, el: 10, dist: 28 }, lit: 'air1', look: {}, scene: 'willow',
    fig: "판 헬몬트의 버드나무",
  },
  {
    kicker: "9.2 · 5학년", title: "태양에서 온 에너지", sub: "음식 속 에너지는 원래 햇빛이었다",
    body: `
      <p class="lede">식물은 햇빛에서 에너지를 붙잡아 자기가 만든 양분에 저장합니다. 모든 동물이 먹는 음식 속 에너지는 원래 태양에서 온 에너지였습니다.</p>
      <p><b>먹이 사슬</b>은 누가 누구를 먹는지 보여 줍니다. ${M.CHAIN.join(' → ')}. 화살표는 에너지가 가는 방향, 곧 먹히는 것에서 먹는 것으로 향합니다.</p>
      <p>동물은 먹은 에너지의 대부분을 움직이고, 자라고, 체온을 유지하는 데 씁니다. 다음에 먹는 동물에게는 약 십분의 일만 전해집니다(어림 규칙이며, 양은 가상입니다).</p>
        ${rows(['', 'energy'], M.CHAIN.slice(1).map((n, i) => [n, `${M.ENERGY[i]} units`]))}`,
    cam: { target: [ST.chain - 0.4, 2.2, 0], az: -6, el: 10, dist: 36 }, lit: 'energy2', look: {}, scene: 'chain',
    fig: "먹이 사슬",
  },
  {
    kicker: "9.3 · 5학년", title: "먹이 그물", sub: "여러 사슬이 이어진 것",
    body: `
      <p class="lede">대부분의 동물은 한 가지보다 많은 먹이를 먹습니다. 여러 먹이 사슬을 이으면 <b>먹이 그물</b>이 됩니다.</p>
      <ul class="rules">
        <li><b>생산자</b>는 스스로 양분을 만듭니다. 여기서는 ${Object.keys(M.NODES).filter(n => M.NODES[n] === 'producer').join(' and ')}입니다.</li>
        <li><b>소비자</b>는 다른 생물을 먹습니다. 토끼는 식물을 먹고, 여우와 올빼미는 다른 동물을 먹습니다.</li>
      </ul>
      <p>이 그물에서 생쥐는 ${M.eatenBy('mouse').join(', the ')}에게 먹힙니다. 생쥐가 사라지면 그 동물들은 먹이가 줄어듭니다.</p>
      <p>빨간 점은 한 길을 따라갑니다. ${M.PATH3.join(' → ')}.</p>`,
    cam: { target: [ST.web, 3.8, 0], az: 8, el: 4, dist: 38 }, lit: 'links3', look: {}, scene: 'web',
    fig: "누가 누구를 먹나",
  },
  {
    kicker: "9.4 · 5학년", title: "분해자와 물질의 순환", sub: "버려지는 것은 없다",
    body: `
      <p class="lede">지렁이, 버섯, 세균 같은 <b>분해자</b>는 죽은 식물, 죽은 동물, 배설물을 먹고 삽니다.</p>
      <p>분해자는 이것들을 아주 작은 조각으로 분해합니다. 무기물은 흙으로 돌아가고 기체는 공기로 돌아갑니다. 식물이 그것을 다시 받아들입니다.</p>
      <p>그래서 물질은 고리를 따라 돕니다. ${M.CYCLE.join(' → ')} → 다시 식물.</p>
      <p>분해자가 없으면 죽은 잎이 쌓이고, 흙에는 식물에게 필요한 것이 바닥날 것입니다.</p>`,
    cam: { target: [ST.cycle, 0.8, 0], az: 0, el: 40, dist: 30 }, lit: 'decomp4', look: {}, scene: 'cycle',
    fig: "물질의 고리",
  },
];

const critter = n => ({ text: M.NODES[n] === 'producer' ? `${cap(n)}: 생산자. 공기, 물, 햇빛으로 스스로 양분을 만든다.` : `${cap(n)}: 소비자.`,
  facts: () => [['eats', M.foodOf(n).join(', ') || "없음: 양분을 만든다"], ["먹히는 대상", M.eatenBy(n).join(', ') || "여기에는 없음"]] });
export const PLATES = {
  pot1: { text: "말린 흙이 담긴 화분을 심기 전과 후에 무게를 쟀다.", facts: () => [["처음의 흙", `${M.WILLOW.soil} lb`], ['lost', `약 ${M.WILLOW.lostOz} oz`]] },
  tree1: { text: "버드나무. 작은 묘목에서 어린 나무로 자랐다.", facts: s => [['year', String(M.year(s.c))], ["심었을 때", `${M.WILLOW.start} lb`], [`${M.WILLOW.years}년 후`, `약 ${M.WILLOW.end} lb`]] },
  air1: { text: "공기 중의 이산화 탄소를 잎이 받아들인다. 나무가 새로 얻은 물질의 대부분은 여기서 왔다.", facts: () => [["나무가 늘어난 무게", `약 ${M.GAIN} lb`]] },
  water1: { text: "빗물이 흙에 스며들고, 뿌리가 그 물을 나무로 끌어올린다.", facts: () => [] },
  bars1: { text: "무게를 잰 결과: 나무는 많이 늘었고, 흙은 거의 변하지 않았다.", facts: () => [['tree', `${M.WILLOW.start} lb → ${M.WILLOW.end} lb`], ['soil', `${M.WILLOW.soil} lb → ${M.WILLOW.lostOz} oz 줄어듦`]] },
  ground2: { text: "풀밭.", facts: () => [] },
  sun2: { text: "태양: 모든 먹이 사슬 속 에너지의 근원.", facts: () => [] },
  grass2: { text: "풀은 햇빛을 붙잡아 에너지를 자기가 만든 양분에 저장한다.", facts: () => [['energy', `${M.ENERGY[0]} 단위(가상)`]] },
  rabbit2: { text: "토끼는 풀을 먹고 풀의 에너지 일부를 얻는다.", facts: () => [['energy', `${M.ENERGY[1]} units`]] },
  fox2: { text: "여우는 토끼를 먹고 토끼의 에너지 일부를 얻는다.", facts: () => [['energy', `${M.ENERGY[2]} units`]] },
  arrows2: { text: "화살표는 먹히는 것에서 먹는 것으로 향한다. 에너지가 가는 방향이다.", facts: () => [] },
  energy2: { text: "태양에서 온 에너지가 사슬을 따라 전해진다. 단계마다 전해지는 양이 줄어든다.", facts: () => [["단계마다 전해짐", `약 1/${M.TENTH}`]] },
  board3: { text: "먹이 그물: 여러 먹이 사슬이 이어진 것.", facts: () => [] },
  ...Object.fromEntries(Object.keys(M.NODES).map(n => [`${n}3`, critter(n)])),
  links3: { text: "화살표는 모두 먹히는 것에서 먹는 것으로 향한다.", facts: () => [['links', String(M.EATS.length)]] },
  matter3: { text: "물질과 에너지를 싣고 그물을 따라 움직이는 먹이.", facts: () => [['path', M.PATH3.join(' → ')]] },
  ground4: { text: "죽은 잎이 떨어져 썩는 숲 바닥.", facts: () => [] },
  plant4: { text: "식물은 공기, 물, 흙 속의 무기물로 몸을 만든다.", facts: () => [] },
  animal4: { text: "동물은 식물을 먹고, 식물의 물질이 동물의 몸이 된다.", facts: () => [] },
  waste4: { text: "떨어진 잎, 배설물, 죽은 몸: 분해자의 먹이.", facts: () => [] },
  decomp4: { text: "분해자(지렁이, 버섯, 세균)는 남은 것을 분해해 흙과 공기로 돌려보낸다.", facts: () => [] },
  soil4: { text: "분해자가 돌려보낸 무기물이 담긴 흙.", facts: () => [] },
  loop4: { text: "물질이 지나가는 고리.", facts: s => [["현재 위치", M.stage4(s.c)]] },
  matter4: { text: "도는 물질: 같은 물질이 거듭 쓰인다.", facts: s => [["현재 위치", M.stage4(s.c)]] },
};
