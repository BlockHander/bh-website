// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const yn = b => b ? 'yes' : 'no';

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "A matéria e suas transformações", sub: "partículas, propriedades e substâncias novas",
    body: `
      <p class="lede"><b>Matéria</b> é tudo o que tem peso e ocupa espaço. A água, o açúcar, o ar e você são matéria.</p>
      <p>Toda matéria é feita de <b>partículas</b> pequenas demais para ver. Na figura, o açúcar é misturado na água. O açúcar parece sumir, mas a balança mostra que ele continua lá: ${M.WATER_G} g de água e ${M.SUGAR_G} g de açúcar pesam ${M.SOLUTION_G} g juntos.</p>`,
    cam: { target: [ST.dissolve, 1.4, 0], az: -12, el: 14, dist: 22 }, lit: 'sugar2', look: {}, scene: 'dissolve',
    fig: "Açúcar na água, sobre uma balança",
  },
  {
    kicker: "8.1 · 5º ano", title: "Partículas pequenas demais para ver", sub: "o ar também é matéria",
    body: `
      <p class="lede">Você não vê o ar, mas ele é feito de partículas. Bombeie ar em um balão, e as partículas empurram a borracha por dentro. O balão cresce.</p>
      <p>O ar também tem peso. Cerca de ${M.AIR_G_PER_L} g de ar enchem cada litro. Então um balão de ${M.BALLOON_L} litros (um tamanho inventado) tem cerca de ${M.BALLOON_AIR_G} g de ar.</p>
      <p>Cada bola vermelha na figura representa muitas, muitas partículas de verdade. As reais são pequenas demais para ver, até com uma lupa.</p>`,
    cam: { target: [ST.air, 2.6, 0], az: -10, el: 10, dist: 26 }, lit: 'air1', look: {}, scene: 'air',
    fig: "Um balão se enchendo de ar",
  },
  {
    kicker: "8.2 · 5º ano", title: "Dissolução", sub: "o açúcar continua lá",
    body: `
      <p class="lede">Quando o açúcar se <b>dissolve</b>, ele se divide em partículas pequenas demais para ver. Elas se espalham entre as partículas da água.</p>
      <p>Você não vê mais o açúcar, mas sente o gosto dele. E a balança mostra que ele continua lá (quantidades inventadas):</p>
      ${rows(['', 'weight'], [['water', `${M.WATER_G} g`], ['sugar', `${M.SUGAR_G} g`], ["água com açúcar", `${M.SOLUTION_G} g`]])}
      <p>Deixe a água secar, e o açúcar fica para trás no copo.</p>`,
    cam: { target: [ST.dissolve, 1.4, 0], az: 8, el: 12, dist: 20 }, lit: 'scale2', look: {}, scene: 'dissolve',
    fig: "Açúcar se espalhando pela água",
  },
  {
    kicker: "8.3 · 5º ano", title: "Mudar de forma mantém o peso", sub: "fusão, congelamento e fervura",
    body: `
      <p class="lede">A matéria pode mudar de forma: o gelo <b>derrete</b> e vira água, a água <b>congela</b> e vira gelo, e a água ferve e vira gás.</p>
      <p>Quando a matéria muda de forma, o peso continua o mesmo. Um cubo de gelo de ${M.ICE_G} g (inventado) derrete e vira ${M.ICE_G} g de água. Nenhuma partícula foi colocada ou tirada. Elas só se movem de outro jeito.</p>
      <p>Isso vale para toda mudança: o peso total da matéria é <b>conservado</b> (continua o mesmo).</p>`,
    cam: { target: [ST.melt, 1, 0], az: -10, el: 16, dist: 18 }, lit: 'ice3', look: {}, scene: 'melt',
    fig: "Um cubo de gelo derretendo sobre uma balança",
  },
  {
    kicker: "8.4 · 5º ano", title: "Propriedades dos materiais", sub: "como distinguir um material de outro",
    body: `
      <p class="lede">Uma <b>propriedade</b> é algo que você pode observar ou testar em um material. As propriedades ajudam a identificá-lo.</p>
      ${rows(['material', ...M.PROPS], M.OBJECTS.map(o => [o[1], ...o.slice(2).map(yn)]))}
      <p>Na figura, um ímã passa sobre cada objeto. Ele puxa apenas o prego de aço. O cobre e o alumínio também são metais, mas o ímã não os puxa.</p>
      <p>Outras propriedades: cor, dureza e se o material é sólido, líquido ou gasoso.</p>`,
    cam: { target: [ST.props, 1, 0], az: -6, el: 16, dist: 34 }, lit: 'magnet4', look: {}, scene: 'props',
    fig: "Um ímã sobre seis materiais",
  },
  {
    kicker: "8.5 · 5º ano", title: "Misturar para fazer algo novo", sub: "substâncias novas e o mesmo peso",
    body: `
      <p class="lede">Às vezes, misturar duas substâncias faz uma <b>substância nova</b> com propriedades novas.</p>
      <p>O bicarbonato de sódio (um pó) e o vinagre (um líquido) fazem efervescência quando misturados. Eles produzem um gás, o dióxido de carbono, que não existia antes. Em um saco fechado, o gás infla o saco.</p>
      <p>Nada entrou nem saiu do saco, então o peso continua o mesmo (quantidades inventadas):</p>
      ${rows(['', 'weight'], [["bicarbonato de sódio", `${M.BAG.soda} g`], ['vinegar', `${M.BAG.vinegar} g`], ['bag', `${M.BAG.bag} g`], ["antes e depois", `${M.BAG_G} g`]])}
      <p>Nem toda mistura faz algo novo. Areia e limalha de ferro formam uma <b>mistura</b>. Cada uma mantém as próprias propriedades, então um ímã consegue tirar o ferro de volta.</p>`,
    cam: { target: [ST.react, 1.3, 0], az: 12, el: 14, dist: 20 }, lit: 'gas5', look: {}, scene: 'react',
    fig: "Bicarbonato de sódio e vinagre em um saco fechado",
  },
];

const obj = o => ({ text: `${o[1][0].toUpperCase() + o[1].slice(1)}.`, facts: () => M.PROPS.map((p, i) => [p, yn(o[2 + i])]) });
export const PLATES = {
  stand1: { text: "Uma bomba empurrando ar para dentro do balão.", facts: () => [] },
  balloon1: { text: "O balão cresce porque o ar lá dentro ocupa espaço.", facts: s => [['filled', `${Math.round(M.fillB(s.c) * 100)}%`]] },
  air1: { text: "Partículas de ar: pequenas demais para ver, mas elas empurram o balão e têm peso.", facts: () => [["1 litro de ar", `cerca de ${M.AIR_G_PER_L} g`], [`${M.BALLOON_L} liters`, `cerca de ${M.BALLOON_AIR_G} g`]] },
  scale2: { text: "A balança marca o mesmo antes e depois de o açúcar se dissolver.", facts: () => [["água + açúcar", `${M.WATER_G} g + ${M.SUGAR_G} g`], ["água com açúcar", `${M.SOLUTION_G} g`]] },
  glass2: { text: "Um copo de água. As partículas dela (azuis) estão sempre se movendo.", facts: () => [['water', `${M.WATER_G} g`]] },
  sugar2: { text: "As partículas de açúcar (vermelhas) se espalham entre as partículas da água. São pequenas demais para ver, mas continuam lá.", facts: s => [['sugar', `${M.SUGAR_G} g`], ['looks', M.spread(s.c) > 0.5 ? 'dissolved' : "um torrão"]] },
  scale3: { text: "A balança marca o mesmo enquanto o gelo derrete.", facts: () => [['weight', `${M.ICE_G} g`]] },
  ice3: { text: "Gelo: água sólida. Quando esquenta, derrete e vira líquido.", facts: s => [['melted', `${Math.round(M.melt(s.c) * 100)}%`]] },
  melt3: { text: "A água derretida: as mesmas partículas, agora um líquido.", facts: () => [['weight', `${M.ICE_G} g`]] },
  table4: { text: "Seis objetos feitos de seis materiais.", facts: () => [] },
  magnet4: { text: "Um ímã. Ele puxa ferro e aço, então, desses seis, pega só o prego.", facts: () => [['pulled', M.MAGNETIC.join(', ')]] },
  nail4: obj(M.OBJECTS[0]), coin4: obj(M.OBJECTS[1]), foil4: obj(M.OBJECTS[2]), marble4: obj(M.OBJECTS[3]), spoon4: obj(M.OBJECTS[4]), salt4: obj(M.OBJECTS[5]),
  scale5: { text: "A balança marca o mesmo antes e depois da efervescência.", facts: () => [['weight', `${M.BAG_G} g`]] },
  bag5: { text: "Um saco fechado: nada pode entrar nem sair.", facts: s => [['bag', M.fizz(s.c) > 0.3 ? "inflado" : 'flat']] },
  vinegar5: { text: "Vinagre, um líquido.", facts: () => [['weight', `${M.BAG.vinegar} g`]] },
  soda5: { text: "Bicarbonato de sódio, um pó branco. Ele se transforma em substâncias novas enquanto faz efervescência.", facts: () => [['weight', `${M.BAG.soda} g`]] },
  gas5: { text: "Gás dióxido de carbono: uma substância nova feita pela mistura.", facts: () => [["peso total", `${M.BAG_G} g, sem mudar`]] },
};
