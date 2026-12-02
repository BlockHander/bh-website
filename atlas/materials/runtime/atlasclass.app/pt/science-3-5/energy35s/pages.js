// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const best = M.DESIGNS.find(d => d[0] === M.BEST);

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Energia", sub: "movimento, colisões, circuitos e recursos",
    body: `
      <p class="lede"><b>Energia</b> é o que faz as coisas se moverem, acenderem, esquentarem e fazerem som. Ela nunca se acaba: passa de um lugar para outro e muda de forma.</p>
      <p>Na figura, duas bolas descem por duas rampas e batem em dois copos de papel. A bola solta de mais alto está mais rápida lá embaixo, por isso empurra o copo dela mais longe.</p>`,
    cam: { target: [ST.ramp - 3, 1.2, 0], az: -22, el: 18, dist: 34 }, lit: 'high1', look: {}, scene: 'ramp',
    fig: "Duas bolas, duas rampas",
  },
  {
    kicker: "4.1 · 4º ano", title: "Velocidade e energia", sub: "quanto mais rápido se move, mais energia tem",
    body: `
      <p class="lede">Um objeto em movimento tem <b>energia de movimento</b>. Quanto mais rápido ele se move, mais energia tem.</p>
      <p>Uma bola solta mais alto na rampa está mais rápida quando chega embaixo. Ela tem mais energia para dar, então empurra o copo mais longe. Uma turma fez este teste (resultados inventados):</p>
      ${rows(["solta de", "o copo deslizou"], M.RAMP_TEST.map(([h, d]) => [`${h} cm de altura`, `${d} cm`]))}
      <p>Veja o padrão: a cada ${M.RAMP_TEST[1][0] - M.RAMP_TEST[0][0]} cm mais alto, o copo desliza ${M.PER10} cm mais longe.</p>`,
    cam: { target: [ST.ramp - 3, 1, 0], az: 0, el: 26, dist: 32 }, lit: 'cupHigh1', look: {}, scene: 'ramp',
    fig: "Solta de 30 cm e de 10 cm",
  },
  {
    kicker: "4.2 · 4º ano", title: "Energia numa colisão", sub: "quando objetos batem, a energia passa de um para o outro e muda",
    body: `
      <p class="lede">Quando dois objetos <b>colidem</b>, a energia passa de um para o outro.</p>
      <p>A bola vermelha rola e bate na bola azul. A bola vermelha para. A bola azul sai rolando: a energia passou para ela.</p>
      <p>Você também ouve um toc. Um pouco da energia virou <b>som</b>, e um pouco virou <b>calor</b>. As barras contam isso em unidades inventadas: a bola vermelha tinha ${M.E_BEFORE}. Depois da batida, a bola azul tem ${M.E_AFTER}, e ${M.E_LOST} foram para o som e o calor. Nada disso desaparece.</p>`,
    cam: { target: [ST.crash - 1, 1, -1.2], az: -10, el: 22, dist: 30 }, lit: 'sound2', look: {}, scene: 'crash',
    fig: "Uma bola bate em uma bola parada",
  },
  {
    kicker: "4.3 · 4º ano", title: "Energia em movimento", sub: "som, luz, calor e corrente elétrica",
    body: `
      <p class="lede">A energia vai de um lugar a outro. Ela pode viajar como <b>som</b>, <b>luz</b>, <b>calor</b> e <b>corrente elétrica</b>.</p>
      <p>A figura é um <b>circuito</b>: uma pilha, fios, um interruptor e uma lâmpada em um só laço. Quando o interruptor está fechado, o laço está completo. A corrente leva energia da pilha até a lâmpada, e a lâmpada solta luz e calor.</p>
      <p>Quando o interruptor está aberto, o laço está interrompido. A corrente para, e a lâmpada apaga.</p>
      <p>Os fios levam energia das usinas de energia até as casas da mesma forma.</p>`,
    cam: { target: [ST.circuit, 0.6, 0], az: -14, el: 46, dist: 22 }, lit: 'current3', look: {}, scene: 'circuit',
    fig: "Uma pilha, um interruptor e uma lâmpada",
  },
  {
    kicker: "4.4 · 4º ano", title: "Mudando a energia", sub: "projetando um aparelho que transforma energia",
    body: `
      <p class="lede">Muitos aparelhos mudam a energia de uma forma para outra. Um ventilador transforma energia elétrica em movimento. Uma lâmpada a transforma em luz.</p>
      <p>Uma turma projeta um ventilador que funciona com a luz do Sol. O <b>painel solar</b> transforma luz em energia elétrica, e o <b>motor</b> transforma essa energia em movimento. O critério e a restrição deles (números inventados):</p>
      <ul class="rules">
        <li>Critério: o ventilador gira pelo menos ${M.NEED.turns} vezes por minuto ao sol.</li>
        <li>Restrição: o painel custa no máximo US$ ${M.NEED.cost}.</li>
      </ul>
      ${rows(['design', 'panel', "voltas por minuto", 'cost'], M.DESIGNS.map(([n, p, t, c]) => [n, p, String(t), `$${c}`]))}
      <p>Só o modelo ${M.BEST} atende ao critério e à restrição.</p>`,
    cam: { target: [ST.device - 1, 2, 0], az: -12, el: 12, dist: 24 }, lit: 'fan4', look: {}, scene: 'device',
    fig: "Um painel solar faz um ventilador girar",
  },
  {
    kicker: '4.5 · Grade 4', title: "Recursos de energia", sub: "renováveis e não renováveis",
    body: `
      <p class="lede">A energia que usamos vem de <b>recursos naturais</b>.</p>
      <ul class="rules">
        <li>Os recursos <b>não renováveis</b> acabam. O petróleo, o gás natural e o carvão são <b>combustíveis fósseis</b>: formaram-se de plantas e animais antigos ao longo de milhões de anos. O combustível das usinas nucleares é extraído de rochas.</li>
        <li>Os recursos <b>renováveis</b> são repostos pela natureza: a luz do Sol, o vento, a água em movimento, a madeira e outras plantas.</li>
      </ul>
      ${rows(['source', "parcela da energia dos EUA, 2023"], M.SOURCES.map(S => [S.name, `${S.pct}%`]))}
      <p>Os combustíveis fósseis forneceram cerca de ${M.FOSSIL}% da energia que o país usou. Queimá-los joga fumaça e gases no ar, e extraí-los muda a paisagem. A energia renovável polui menos, mas também muda a terra onde é instalada.</p>
      <p class="small">Porcentagens do Departamento de Informações sobre Energia dos EUA (U.S. Energy Information Administration), arredondadas, por isso não somam exatamente 100%.</p>`,
    cam: { target: [ST.sources, 3, 0], az: 0, el: 8, dist: 32 }, lit: 'renew5', look: {}, scene: 'sources',
    fig: "De onde veio a energia dos EUA, 2023",
  },
];

export const PLATES = {
  floor1: { text: "Um chão plano. Os copos deslizam por ele depois de serem atingidos.", facts: () => [] },
  high1: { text: `A bola solta de ${M.HIGH[0]} cm de altura. Ela está mais rápida lá embaixo.`, facts: s => [["velocidade agora", `${M.lane(s.c, M.HIGH[0] / 10, M.HIGH[1] / 5).v.toFixed(1)} (unidades da figura)`]] },
  low1: { text: `A bola solta de ${M.LOW[0]} cm de altura. Ela está mais lenta lá embaixo.`, facts: s => [["velocidade agora", `${M.lane(s.c, M.LOW[0] / 10, M.LOW[1] / 5).v.toFixed(1)} (unidades da figura)`]] },
  cupHigh1: { text: "O copo atingido pela bola mais rápida. Mais energia o empurra mais longe.", facts: () => [['slid', `${M.HIGH[1]} cm`]] },
  cupLow1: { text: "O copo atingido pela bola mais lenta. Ele desliza uma distância menor.", facts: () => [['slid', `${M.LOW[1]} cm`]] },
  floor2: { text: "Um chão liso. As bolas rolam em linha reta.", facts: () => [] },
  ballA2: { text: "A bola que rola. Ela tem energia de movimento até bater.", facts: s => [['energy', `${M.bars2(s.c)[0]} units`]] },
  ballB2: { text: "A bola que é atingida. A energia passa para ela, e ela sai rolando.", facts: s => [['energy', `${M.bars2(s.c)[1]} units`]] },
  sound2: { text: "O toc. Um pouco da energia virou som, e um pouco virou calor.", facts: () => [["som e calor", `${M.E_LOST} unit`]] },
  bars2: { text: "Energia em unidades inventadas. O total é o mesmo antes e depois.", facts: s => { const [a, b, l] = M.bars2(s.c); return [["bola que rola", String(a)], ["bola atingida", String(b)], ["som e calor", String(l)], ['total', String(a + b + l)]]; } },
  board3: { text: "Uma tábua que segura o circuito.", facts: () => [] },
  battery3: { text: "A pilha guarda energia e empurra a corrente pelo laço.", facts: () => [] },
  wires3: { text: "Os fios: um caminho para a corrente, por todo o laço.", facts: () => [] },
  switch3: { text: "O interruptor fecha o laço ou o interrompe.", facts: s => [['switch', M.isOn(s.c) ? 'closed' : 'open']] },
  bulb3: { text: "A lâmpada. A corrente esquenta o fio fino dela até brilhar.", facts: s => [['bulb', M.isOn(s.c) ? 'on' : 'off']] },
  light3: { text: "Luz e calor: a energia saindo da lâmpada.", facts: () => [] },
  current3: { text: "A corrente só passa quando o laço está fechado.", facts: s => [['current', M.isOn(s.c) ? 'flowing' : 'stopped']] },
  table4: { text: "A mesa onde a turma testa seu ventilador.", facts: () => [] },
  sun4: { text: "O Sol, a fonte da energia da luz.", facts: () => [] },
  rays4: { text: "A luz do Sol leva energia até o painel.", facts: () => [] },
  panel4: { text: "O painel solar transforma energia da luz em energia elétrica.", facts: () => [['design', `${M.BEST}, ${best[1]}`]] },
  wire4: { text: "O fio leva a corrente até o motor.", facts: () => [] },
  motor4: { text: "O motor transforma energia elétrica em movimento.", facts: () => [] },
  fan4: { text: `O ventilador, girando. O modelo ${M.BEST} gira ${best[2]} vezes por minuto.`, facts: () => [["voltas por minuto", String(best[2])], ['cost', `$${best[3]}`]] },
  base5: { text: "Cada barra é a parcela de uma fonte em toda a energia que os EUA usaram em 2023.", facts: () => [["de combustíveis fósseis", `${M.FOSSIL}%`]] },
  ...Object.fromEntries(M.SOURCES.map(S => [`${S.key}5`, { text: `${S.name[0].toUpperCase() + S.name.slice(1)}: ${S.kind}.`, facts: () => [['share', `${S.pct}%`]] }])),
};
