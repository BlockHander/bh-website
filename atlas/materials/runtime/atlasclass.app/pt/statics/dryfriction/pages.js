// Chapter 7 of Statics, page by page: dry friction (the Coulomb model and the angle of friction, slipping or tipping,
// a ladder, wedges, and a rope wrapped round a post). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const TI = M.TILT, TP = M.TIP, LA = M.LAD, WE = M.WED, BE = M.BELT;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 14 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const at75 = M.ladderNeeds(75);

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Atrito", sub: "uma força que só reage tanto quanto precisa",
    body: `
      <p class="lede">Apoie um bloco em uma tábua e incline a tábua. Por um tempo nada acontece: a superfície empurra de volta ao longo da rampa com a força exata para segurar o bloco. Então, de repente, ele desliza.</p>
      <p>Isso é o <b>atrito seco</b>. Enquanto o bloco se mantém, a força de atrito <i>F</i> é a que o equilíbrio exige, até um limite dado pela força normal <i>N</i>:</p>
      <div class="eq">${tex(String.raw`F \le \mu_s N \quad\text{(holding)}, \qquad F = \mu_k N \quad\text{(sliding)}`)}</div>
      <p><i>μ</i><sub>s</sub> é o <b>coeficiente de atrito estático</b>; <i>μ</i><sub>k</sub>, para uma superfície que já está deslizando, costuma ser cerca de um quarto menor. Nenhum dos dois depende da área em contato. Madeira sobre madeira fica em torno de 0.3 a 0.7.</p>
      <p>No plano, <i>F</i> = <i>W</i> sen <i>θ</i> e <i>N</i> = <i>W</i> cos <i>θ</i>. O deslizamento começa quando <i>F</i> = <i>μ</i><sub>s</sub><i>N</i>, no <b>ângulo de atrito estático</b>:</p>
      <div class="eq">${tex(String.raw`\tan\phi_s = \mu_s`)}</div>
      <p>Este bloco de ${TI.m} kg (<i>W</i> = ${f(TI.W)} N) tem <i>μ</i><sub>s</sub> = ${TI.mus}, então desliza a ${f(TI.phi, 1)}°, seja qual for o seu peso. Ali, <i>N</i> = ${f(TI.W * Math.cos(M.rad(TI.phi)))} N e <i>F</i> = ${f(TI.W * Math.sin(M.rad(TI.phi)))} N, exatamente o limite.</p>`,
    cam: cam('tilt', 1.5, { dist: 13.5 }), lit: 'tilt', scene: 'tilt', look: {},
    fig: "Um bloco em um plano que se inclina até o ângulo de atrito",
  },
  {
    kicker: '7.1', title: "Deslizar ou tombar", sub: "duas maneiras de perder o equilíbrio",
    body: `
      <p class="lede">Empurre uma caixa pela lateral e ela pode falhar de duas maneiras: pode <b>deslizar</b> ou <b>tombar</b> sobre a aresta da frente. Encontre o empurrão para cada caso, e o menor deles é o que acontece.</p>
      <p>Esta caixa pesa ${TP.W} N, tem ${TP.b} m de largura e é empurrada a ${TP.h} m de altura na lateral, com <i>μ</i><sub>s</sub> = ${TP.mus}.</p>
      <p><b>Deslizamento:</b> <i>N</i> = <i>W</i>, e o atrito atinge o limite quando</p>
      <div class="eq">${tex(String.raw`P = \mu_s W = 0.4(500) = 200\ \text{N}`)}</div>
      <p><b>Tombamento:</b> na iminência de tombar, o piso toca só a aresta da frente, então <i>N</i> e <i>F</i> atuam ali. Momentos em relação a essa aresta:</p>
      <div class="eq">${tex(String.raw`P(0.8) = 500(0.5) \;\Rightarrow\; P = 312.5\ \text{N}`)}</div>
      <p>200 N vem primeiro, então ela desliza. Observe <i>N</i>: conforme o empurrão cresce, a sua linha de ação se desloca para a frente por <i>x</i> = <i>Ph</i>/<i>W</i>, chegando a ${f(TP.Pslip * TP.h / TP.W, 2)} m em 200 N, ainda dentro da meia largura de 0.5 m.</p>
      <p>Empurre acima de ${TP.hEq} m e o empurrão de tombamento cai abaixo de 200 N: então ela tomba primeiro. É por isso que se empurra uma caixa alta por baixo.</p>`,
    cam: cam('tip', 1.1, { dist: 13 }), lit: 'tip', scene: 'tip', look: {},
    fig: "Uma caixa empurrada pela lateral",
  },
  {
    kicker: '7.2', title: "Uma escada apoiada", sub: "quão deitada antes de escorregar?",
    body: `
      <p class="lede">Uma escada de ${LA.L} m que pesa ${LA.W} N está apoiada em uma parede lisa. A parede só pode empurrar na horizontal, para fora, então só o atrito do piso impede o pé de escorregar para fora.</p>
      <p>Três equações, três incógnitas: <i>N</i><sub>A</sub> e <i>F</i><sub>A</sub> no pé, <i>N</i><sub>B</sub> na parede.</p>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ N_A = 150\ \text{N}, \qquad \Sigma M_A = 0:\ N_B\,L\sin\theta = W\,\tfrac{L}{2}\cos\theta`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ F_A = N_B = \frac{W}{2\tan\theta}`)}</div>
      <p>A 75° o pé precisa de apenas ${f(at75.F)} N dos ${f(at75.Fmax, 0)} N que o piso pode dar (<i>μ</i> = ${LA.mu}). Deite-a mais e a necessidade cresce. Ela iguala o limite quando</p>
      <div class="eq">${tex(String.raw`\tan\theta = \frac{1}{2\mu} \;\Rightarrow\; \theta_\text{min} = 59.0^\circ`)}</div>
      <p>O comprimento e o peso se cancelam: só <i>μ</i> define o ângulo. Escadas reais são colocadas perto de 75° (uma subida de 4 para 1 de avanço), bem longe dele.</p>`,
    cam: cam('ladder', 2.2, { dist: 20 }), lit: 'ladder', scene: 'ladder', look: {},
    fig: "Uma escada cada vez mais deitada até escorregar",
  },
  {
    kicker: '7.3', title: "Cunhas", sub: "um empurrão pequeno, uma elevação grande",
    body: `
      <p class="lede">Uma <b>cunha</b> transforma um empurrão lateral em uma grande elevação. Aqui, uma cunha de ${WE.a}° é cravada sob um bloco de ${WE.W} kN preso em uma guia vertical lisa, com <i>μ</i><sub>s</sub> = ${WE.mu} nas duas faces da cunha.</p>
      <p>Desenhe o bloco e a cunha separados. O atrito em cada face se opõe ao deslizamento que está prestes a acontecer. O bloco sozinho, na vertical:</p>
      <div class="eq">${tex(String.raw`N_2\cos 10^\circ - 0.25\,N_2\sin 10^\circ = 8 \;\Rightarrow\; N_2 = 8.50\ \text{kN}`)}</div>
      <p>A cunha, na vertical, dá o <i>N</i><sub>3</sub> do piso = ${f(WE.N3, 0)} kN; na horizontal, o empurrão que ela recebe:</p>
      <div class="eq">${tex(String.raw`P = N_2(\sin 10^\circ + 0.25\cos 10^\circ) + 0.25\,N_3 = 5.57\ \text{kN}`)}</div>
      <p>Com faces lisas, bastariam ${f(WE.P0, 2)} kN; o atrito custa a maior parte do esforço. Mas ele devolve o investimento: tire o empurrão e a cunha fica onde está. Para tirá-la é preciso uma tração de ${f(-WE.Pout, 2)} kN. A cunha é <b>autotravante</b>, e é por isso que um calço de porta funciona.</p>`,
    cam: cam('wedge', 1.5, { dist: 15 }), lit: 'wedge', scene: 'wedge', look: {},
    fig: "Uma cunha cravada sob um bloco em uma guia",
  },
  {
    kicker: '7.4', title: "Atrito em correias", sub: "cada volta multiplica a aderência",
    body: `
      <p class="lede">Enrole uma corda em um poste e puxe. A tração muda ao longo do enrolamento, porque o atrito segura um pouco em cada ponto. Somando essas partes, obtém-se</p>
      <div class="eq">${tex(String.raw`T_2 = T_1\,e^{\mu\beta}`)}</div>
      <p><i>T</i><sub>2</sub> é a maior tração, do lado para onde a corda está prestes a escorregar, e <i>β</i> é o ângulo de enrolamento <b>em radianos</b>. O raio do poste não aparece.</p>
      ${tbl(['wrap', "<i>β</i>", "retenção <i>T</i><sub>1</sub>"], [["meia volta", 'π', `${f(M.holdOf(Math.PI))} N`], ["uma volta", '2π', `${f(M.BELT_1)} N`], ["uma volta e meia", '3π', `${f(M.BELT_15)} N`]])}
      <p>Com uma carga de ${BE.T2} N e <i>μ</i> = ${BE.mu}, cada meia volta divide a força de retenção por <i>e</i><sup>0.3π</sup> = ${f(Math.exp(BE.mu * Math.PI), 2)}. Algumas voltas e uma mão segura um navio: é assim que funciona a cunha de amarração de um marinheiro ou o cabeço de um cais. A mesma lei define com que força uma correia pode acionar uma polia antes de escorregar.</p>`,
    cam: cam('belt', 1.8, { dist: 11 }), lit: 'belt', scene: 'belt', look: {},
    fig: "Uma corda enrolada em um poste",
  },
];

export const PLATES = {
  tilt: { text: "O atrito (vermelho) cresce com a inclinação até atingir o seu limite μsN, no ângulo de atrito.",
    facts: s => { const p = M.tiltAt(M.T(s, 'tilt')); return [["<i>θ</i>", `${f(p.th)}°`], ["<i>F</i> necessária", `${f(p.F)} N`], ["<i>μ</i><sub>s</sub><i>N</i>", `${f(p.Fmax)} N`], ["desliza em", `${f(TI.phi)}°`]]; } },
  tip: { text: "Conforme o empurrão cresce, a força normal se desloca para a aresta da frente. O atrito se esgota primeiro.",
    facts: s => { const p = M.tipAt(M.T(s, 'tip')); return [["<i>P</i>", `${f(p.P)} N`], ["<i>x</i>", `${f(p.x, 2)} m`], ["desliza em", `${f(TP.Pslip, 0)} N`], ["extremidades a", `${f(TP.Ptip)} N`]]; } },
  ladder: { text: "O atrito de que o pé precisa (vermelho) contra o limite μN (a marca). Eles se encontram em 59°.",
    facts: s => { const th = M.ladderAt(M.T(s, 'ladder')), r = M.ladderNeeds(th); return [["<i>θ</i>", `${f(th)}°`], ["<i>F</i><sub>A</sub> necessária", `${f(r.F)} N`], ["<i>μN</i><sub>A</sub>", `${f(r.Fmax, 0)} N`], ["<i>θ</i><sub>mín</sub>", `${f(LA.thMin)}°`]]; } },
  wedge: { text: "O bloco e a cunha, com o atrito nas três faces de deslizamento se opondo ao movimento.",
    facts: () => [["<i>N</i><sub>2</sub>", `${f(WE.N2, 2)} kN`], ["<i>P</i>", `${f(WE.P, 2)} kN`], ['smooth', `${f(WE.P0, 2)} kN`], ["para retirar", `${f(-WE.Pout, 2)} kN`]] },
  belt: { text: "A corda, o poste e a carga. Cada radiano de enrolamento reduz a força de retenção por e^(−0.3).",
    facts: s => { const b = M.beltAt(M.T(s, 'belt')); return [["<i>β</i>", `${f(b / Math.PI, 2)}π`], ["<i>T</i><sub>2</sub>", `${BE.T2} N`], ["<i>T</i><sub>1</sub>", `${f(M.holdOf(b))} N`]]; } },
};
