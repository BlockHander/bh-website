// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Luz e som", sub: "balance para ouvir, ilumine para ver",
    body: `
      <p class="lede">Bata num tambor. A pele dele treme. Você ouve um som.</p>
      <p>Ponha um pouco de arroz em cima. O arroz pula cada vez que você bate.</p>
      <p>A tremedeira faz o som. E o som pode fazer as coisas tremerem.</p>`,
    cam: cam('open', 22, { dy: 2.0, dx: 0.6 }), lit: 'grains0', look: {}, scene: 'open',
    fig: "Um tambor e arroz pulando",
  },
  {
    kicker: "4.1 · 1º ano", title: "Tremer faz som", sub: "uma corda puxada",
    body: `
      <p class="lede">Puxe uma corda esticada. Ela treme para lá e para cá bem rápido.</p>
      <p>Enquanto ela treme, você ouve. Quando ela para de tremer, o som para.</p>
      <p>Tremer rápido para lá e para cá se chama <b>vibrar</b>. Os sons vêm de coisas que vibram.</p>
      <p>Toque na garganta e cantarole. Você sente o zumbido?</p>`,
    cam: cam('string', 22, { dy: 2.0 }), lit: 'string1', look: {}, scene: 'string',
    fig: "Uma corda dedilhada",
  },
  {
    kicker: '4.2 · Grade 1', title: "Vemos com a luz", sub: "uma bola numa caixa escura",
    body: `
      <p class="lede">Uma bola está dentro de uma caixa fechada. Lá dentro é escuro. Você não consegue ver a bola.</p>
      <p>Acenda uma lanterna. A luz ilumina a bola. A luz bate na bola e vai para os seus olhos.</p>
      <p>Agora você vê a bola. Só podemos ver as coisas quando há <b>luz</b>.</p>`,
    cam: cam('see', 22, { dy: 2.0, dx: -0.4 }), lit: 'light2', look: {}, scene: 'see',
    fig: "Escuro, depois luz",
  },
  {
    kicker: "4.3 · 1º ano", title: "Passa ou fica bloqueada", sub: "transparente, translúcido e opaco",
    body: `
      <p class="lede">Aponte uma luz para uma parede. Ponha uma folha no caminho.</p>
      <ul class="rules">${M.SHEETS3.map(s => `<li><b>${s.name}</b> é ${s.kind}: ${s.pass === 1 ? "quase toda a luz passa" : s.pass > 0 ? "um pouco de luz passa" : "nenhuma luz passa"}.</li>`).join('')}</ul>
      <p>Quando a luz é bloqueada, fica uma mancha escura atrás. Essa mancha escura é a <b>sombra</b>.</p>`,
    cam: cam('block', 25, { dy: 1.8 }), lit: 'sheet3', look: {}, scene: 'block',
    fig: "Três folhas num feixe",
  },
  {
    kicker: "4.4 · 1º ano", title: "Espelhos", sub: "a luz reflete",
    body: `
      <p class="lede">A luz bate num espelho e volta.</p>
      <p>Com o espelho de frente para a luz, ele a manda direto de volta. Gire o espelho um pouco. A luz segue por um novo caminho.</p>
      <p>Gire na posição certa, e a luz chega ao alvo.</p>`,
    cam: cam('mirror', 25, { dy: 2.0, dx: -0.4 }), lit: 'mirror4', look: {}, scene: 'mirror',
    fig: "Um espelho dirige a luz",
  },
  {
    kicker: "4.5 · 1º ano", title: "Conversar de longe", sub: "enviar uma mensagem com som ou luz",
    body: `
      <p class="lede">Fale num copo. Sua voz faz o barbante tremer. A tremedeira vai pelo barbante até o outro copo.</p>
      <p>Seu amigo ouve você, lá longe.</p>
      <p>Você também pode enviar uma mensagem com luz. Pisque uma lanterna ${M.BLINKS5} vezes. Isso pode querer dizer “Estou aqui”.</p>
      <p>As pessoas criaram muitas ferramentas para conversar de longe, como telefones e luzes nos navios.</p>`,
    cam: cam('phone', 26, { dy: 1.1 }), lit: 'phone5', look: {}, scene: 'phone',
    fig: "Um telefone de copo e um sinal de lanterna",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  drum0: { text: "Bata nele, e a pele dele treme.", facts: s => [['skin', M.shake0(s.c) > 0.1 ? 'shaking' : 'still']] },
  stick0: { text: "A baqueta bate no tambor.", facts: () => [["bate em ciclo", `${M.HITS0}`]] },
  grains0: { text: "O arroz na pele pula quando ela treme.", facts: s => [['rice', M.jump0(s.c) > 0.05 ? 'jumping' : 'resting']] },
  posts1: { text: "Os suportes seguram a corda esticada.", facts: () => [] },
  string1: { text: "Puxada, ela vibra e faz um som.", facts: s => [['sound', M.sounding1(s.c) ? 'yes' : 'no']] },
  box2: { text: "Fechada, fica escuro lá dentro.", facts: s => [['inside', M.on2(s.c) > 0.5 ? 'lit' : 'dark']] },
  ball2: { text: "Você a vê quando a luz bate nela e vai para o seu olho.", facts: s => [["você consegue ver?", M.on2(s.c) > 0.5 ? 'yes' : 'no']] },
  light2: { text: "Uma lanterna produz luz.", facts: s => [['flashlight', M.on2(s.c) > 0.5 ? 'on' : 'off']] },
  torch3: { text: "A luz ilumina a parede.", facts: () => [] },
  wall3: { text: "Claro onde a luz chega; escuro na sombra.", facts: s => [['spot', M.passNow3(s.c) > 0.9 ? 'bright' : M.passNow3(s.c) > 0.2 ? 'dim' : 'shadow']] },
  sheet3: { text: "Algumas folhas deixam a luz passar. Outras bloqueiam.", facts: s => [['sheet', M.SHEETS3[M.which3(s.c)].name], ["é", M.SHEETS3[M.which3(s.c)].kind]] },
  torch4: { text: "A luz ilumina o espelho.", facts: () => [] },
  mirror4: { text: "A luz reflete. Gire o espelho para mirar.", facts: s => [['turned', `${Math.round(-M.TURN4(s.c))}°`]] },
  target4: { text: "A luz chega ao alvo quando o espelho está na posição certa.", facts: s => [['hit?', M.onTarget4(s.c) ? 'yes' : 'no']] },
  phone5: { text: "Sua voz faz o barbante tremer. Seu amigo a ouve.", facts: s => [['string', M.talk5(s.c) > 0.1 ? 'shaking' : 'still']] },
  lamp5: { text: "As piscadas de luz levam uma mensagem.", facts: s => [['blinks', `${M.blinksSeen5(s.c)} of ${M.BLINKS5}`]] },
};
