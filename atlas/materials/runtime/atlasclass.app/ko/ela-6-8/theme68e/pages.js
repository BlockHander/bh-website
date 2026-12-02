// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The story and every line quoted come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const story = M.PARTS.map(p => q(p.lines.map(i => M.STORY[i]).join(' '))).join('');

export const PAGES = [
  {
    kicker: "2장", title: "주제와 관점", sub: "이야기가 뜻하는 것, 그리고 이야기를 들려주는 사람",
    body: `
      <p class="lede">이야기는 일어나는 일 이상을 담고 있습니다. 사건들 밑에는 <b>주제</b>가 있고, 모든 이야기는 어떤 <b>시점</b>에서 들려집니다.</p>
      <p>이 단원은 아주 짧은 이야기 “The Seed Jars” 한 편을 읽습니다.</p>
      ${story}`,
    cam: { target: [ST.theme + 0.5, 0.6, 0], az: 0, el: 6, dist: 60 }, lit: 'theme', look: {}, scene: 'theme',
    fig: "세부 내용이 올라가 주제가 된다",
  },
  {
    kicker: "2.1 · 6학년", title: "소재와 주제", sub: "한 낱말 또는 하나의 메시지",
    body: `
      <p class="lede"><b>소재</b>는 이야기가 무엇에 관한 것인지를 한두 낱말로 말한 것입니다. <b>주제</b>는 그 소재에 대해 이야기가 하는 말을 한 문장으로 나타낸 것입니다.</p>
      <p>“The Seed Jars”의 소재는 ${M.TOPIC}입니다. 주제는 너그러움에 관한 진술입니다. “${M.THEME}”</p>
      <p>이야기는 주제를 좀처럼 직접 말하지 않습니다. 세부 내용에서, 특히 무엇이 바뀌고 갈등이 어떻게 끝나는지에서 짐작해야 합니다. 여기서는 ${M.DETAILS.filter(d => d.theme).map(d => d.text).join(', ')}. “${M.DETAILS.find(d => !d.theme).text}” 같은 세부 내용은 주제 아래에 머뭅니다. 바로 이것이 요점입니다. 모든 세부 내용이 주제를 담는 것은 아닙니다.</p>
      <p>주제는 낱말 하나(“너그러움”)도 아니고 줄거리 요약(“한 남자가 씨앗을 빌려준다”)도 아닙니다. 이렇게 시험해 보세요. 이 이야기 밖의 삶에도 들어맞는가?</p>`,
    cam: { target: [ST.theme + 0.5, 0.6, 0], az: -8, el: 8, dist: 54 }, lit: 'theme', look: {}, scene: 'theme',
    fig: "주제를 담은 네 가지 세부 내용",
  },
  {
    kicker: "2.2 · 7학년", title: "주제가 발전하는 방식", sub: "처음, 중간, 끝이 저마다 더해 간다",
    body: `
      <p class="lede">주제는 글 전체의 흐름 속에서 만들어집니다. 각 부분이 제 몫을 합니다.</p>
      <p>${M.DEVELOP.map(d => `<b>${d.part}</b>은(는) ${d.adds}.`).join(' ')}</p>
      <p>주제가 어떻게 발전하는지 분석하려면 이야기가 어디서 시작하는지, 무엇이 인물들을 시험하는지, 갈등이 어떻게 풀리는지를 보세요. 결말은 처음을 확인해 주거나 뒤집는 경우가 많습니다. 비웃던 이웃들이 씨앗을 가져오는 사람들입니다.</p>`,
    cam: { target: [ST.develop, 0.4, 0], az: 0, el: 6, dist: 52 }, lit: 'growth', look: {}, scene: 'develop',
    fig: "주제, 부분마다",
  },
  {
    kicker: "2.3 · 6학년", title: "객관적인 요약", sub: "핵심 사건을 순서대로, 의견 없이",
    body: `
      <p class="lede"><b>요약</b>은 주요 사건을 순서대로 내 말로 짧게 다시 들려주는 것입니다. <b>객관적인</b> 요약에는 내 의견이 들어가지 않습니다.</p>
      <p>그림에서는 진술을 하나씩 가려 넣습니다. 핵심 사건은 들어갑니다. ${M.SORT.filter(d => d.keep).map(d => d.text).join('; ')}. 의견(“${M.SORT.filter(d => d.why === 'an opinion').map(d => d.text).join('”, “')}”)과 덜 중요한 세부 내용(“${M.SORT.find(d => d.why === 'a minor detail').text}”)은 잘라 냅니다.</p>
      <p>의견인지 가리는 시험은 이렇습니다. 누군가가 합리적으로 반대할 수 있는가? 덜 중요한 세부 내용인지 가리는 시험은 이렇습니다. 그것이 없어도 이야기가 이해되는가?</p>`,
    cam: { target: [ST.summary, 0.4, 0], az: 0, el: 8, dist: 52 }, lit: 'sumtray', look: {}, scene: 'summary',
    fig: "요약 가려 넣기",
  },
  {
    kicker: "2.4 · 6학년", title: "시점", sub: "누가 이야기를 들려주고, 얼마나 아는가",
    body: `
      <p class="lede"><b>시점</b>은 이야기를 들려주는 위치입니다.</p>
      <p><b>1인칭</b>에서는 인물이 “I”를 써서 이야기를 들려줍니다. ${M.SAMPLES.first} 우리는 그 인물이 아는 것과 생각하는 것만 알 수 있습니다.</p>
      <p><b>3인칭 제한적</b> 시점에서는 이야기 밖의 서술자가 “he,” “she,” “they”를 쓰지만, 한 인물의 생각만 따라갑니다. ${M.SAMPLES.limited}</p>
      <p><b>3인칭 전지적</b> 시점에서는 서술자가 모든 인물의 생각을, 심지어 미래까지 압니다. ${M.SAMPLES.omni}</p>
      <p>시점은 독자가 무엇을 알 수 있는지 정합니다. 1인칭 서술자는 다른 사람들에 대해 틀릴 수도 있습니다. 우리는 그들을 바깥에서만 보기 때문입니다.</p>`,
    cam: { target: [ST.pov - 1, 1.2, 0], az: 0, el: 10, dist: 50 }, lit: 'narrator', look: {}, scene: 'pov',
    fig: "세 가지 시점",
  },
  {
    kicker: "2.5 · 8학년", title: "극적 아이러니", sub: "독자가 인물보다 더 많이 알 때",
    body: `
      <p class="lede"><b>극적 아이러니</b>는 인물이 아는 것과 독자가 아는 것 사이의 틈입니다.</p>
      <p>“The Seed Jars”가 다르게 들려진다고 상상해 보세요. 가을에 독자는 ${M.IRONY.secret}라는 것을 보게 되지만, ${M.IRONY.thinks}. 이제 그의 걱정이 나오는 모든 장면이 다르게 읽힙니다. 그가 모르는 것을 우리는 알기 때문입니다.</p>
      <p>이 틈은 <b>긴장감</b>(제때 알게 될까?)이나 <b>웃음</b>(인물이 자신만만하게 틀린다)을 만들 수 있습니다. 이를 발견하면 독자에게 비밀을 알려 줌으로써 작가가 무엇을 얻는지 물어보세요.</p>`,
    cam: { target: [ST.irony, 0.6, 0], az: 24, el: 14, dist: 46 }, lit: 'secret', look: {}, scene: 'irony',
    fig: "벽 너머로",
  },
];

export const PLATES = {
  story: { text: "“The Seed Jars”를 줄마다 나타냈습니다. 세부 내용은 여기서 나옵니다.", facts: () => [['lines', `${M.STORY.length}`]] },
  theme: { text: "주제: 이야기가 소재에 대해 하는 말을 한 문장으로 나타냈습니다.", facts: () => [['topic', M.TOPIC], ['theme', M.THEME]] },
  details: { text: "이야기에서 뽑은 세부 내용입니다. 네 가지는 주제를 담고 하나는 담지 않습니다.", facts: () => [["주제를 담음", `${M.DETAILS.filter(d => d.theme).length} of ${M.DETAILS.length}`]] },
  parts: { text: "이야기의 처음, 중간, 끝입니다.", facts: () => [['parts', M.PARTS.map(p => p.name).join(', ')]] },
  growth: { text: "각 부분 뒤에 주제가 얼마나 완성되었는지(읽은 느낌)입니다.", facts: s => { const p = M.developAt(M.U(s, 'develop')); const d = M.DEVELOP[Math.min(2, Math.floor(p))]; return [['part', d.part], ['adds', d.adds]]; } },
  sumtray: { text: "요약: 핵심 사건만 순서대로입니다.", facts: () => [['kept', `${M.SORT.filter(d => d.keep).length}`]] },
  cutbin: { text: "객관적인 요약이 빼는 것입니다.", facts: () => [['cut', `${M.SORT.filter(d => !d.keep).length}`]] },
  items: { text: "이야기에 대한 진술을 하나씩 가려 넣습니다.", facts: s => { const d = M.SORT[M.sortAt(M.U(s, 'summary'))]; return [["이것", d.text], ['is', d.why]]; } },
  cast: { text: "이야기의 인물들입니다.", facts: () => [['characters', M.CAST.join(', ')]] },
  narrator: { text: "서술자: 이야기를 들려주는 목소리입니다.", facts: s => [["시점", M.POVS[M.povAt(M.U(s, 'pov'))].name]] },
  view: { text: "서술자가 볼 수 있는 것: 이야기가 들어갈 수 있는 마음들입니다.", facts: s => { const P = M.POVS[M.povAt(M.U(s, 'pov'))]; return [["들어간 마음", P.sees.map(i => M.CAST[i]).join(', ')]]; } },
  wall: { text: "인물과 진실 사이에 서 있는 것입니다.", facts: () => [] },
  secret: { text: "독자는 알고 인물은 모르는 것입니다.", facts: () => [['secret', M.IRONY.secret]] },
  character: { text: "벽의 가까운 쪽에 있는 Mr. Abara입니다.", facts: () => [['thinks', M.IRONY.thinks.replace('Mr. Abara thinks ', '')]] },
  reader: { text: "벽 너머를 볼 수 있는 독자입니다.", facts: () => [] },
};
