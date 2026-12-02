// Chapter 5 of Statics, page by page: structural analysis (simple trusses, the method of joints, zero-force members,
// the method of sections, frames and machines). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.SOL_A, B = M.SOL_B, PL = M.PLI;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -6, el: o.el ?? 8, dist: o.dist ?? 24 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const nm = k => k.replace(/(\d)/g, '<sub>$1</sub>');
const st = v => Math.abs(v) < 1e-9 ? '0' : v > 0 ? `${f(v, 2)} kN (T)` : `${f(-v, 2)} kN (C)`;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Treliças", sub: "triângulos que sustentam uma ponte",
    body: `
      <p class="lede">Uma <b>treliça</b> é uma estrutura de barras retas unidas nas extremidades. Feita de triângulos, ela não muda de forma sem que uma barra se alongue ou se encurte, então é leve e muito rígida.</p>
      <p>A Estática a analisa com duas hipóteses: os nós são pinos sem atrito e as cargas atuam só nos nós. Então cada barra é uma barra de duas forças (4.3): ou é puxada, em <b>tração</b> (vermelho), ou é empurrada, em <b>compressão</b> (azul).</p>
      <p>Esta treliça Pratt tem vão de ${M.SPAN} m em quatro painéis de ${M.PANEL} m, ${M.DEPTH} m de altura, e carrega ${M.CASE_A.L1} kN em cada nó interno do tabuleiro. Por simetria, cada apoio recebe ${f(A.R0, 0)} kN.</p>
      <p>Ela tem <i>m</i> = ${M.MEMBERS.length} barras e <i>j</i> = ${Object.keys(M.JOINTS).length} nós. Cada nó dá duas equações, e <i>m</i> + 3 = 2<i>j</i> (${M.MEMBERS.length} + 3 = 16), então os esforços nas barras e as três reações podem ser achados só pela Estática: a treliça é determinada.</p>
      <p>Banzo inferior tracionado, banzo superior comprimido: a treliça funciona como uma viga alta (capítulo 6).</p>`,
    cam: cam('truss', 1.4), lit: 'truss', scene: 'truss', look: {},
    fig: "Uma treliça Pratt sob as cargas do tabuleiro",
  },
  {
    kicker: '5.1', title: "O método dos nós", sub: "um pino de cada vez",
    body: `
      <p class="lede">Solte um nó. Suas forças se encontram no pino, então ele é uma partícula (capítulo 2): duas equações, logo no máximo duas barras incógnitas por nó. Comece onde isso vale.</p>
      <p>Em L<sub>0</sub>, o apoio empurra para cima com ${f(M.J0.R, 0)} kN, e duas barras se encontram: o montante de extremidade a 45° L<sub>0</sub>U<sub>1</sub> e o banzo inferior L<sub>0</sub>L<sub>1</sub>. Suponha as duas em tração (puxando para longe do pino):</p>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ 30 + F_{L_0U_1}\sin 45^\circ = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ \ F_{L_0L_1} + F_{L_0U_1}\cos 45^\circ = 0`)}</div>
      <p>Então <i>F</i><sub>L0U1</sub> = ${f(M.J0.L0U1, 2)} kN: negativo, então o montante de extremidade está em <b>compressão</b>, ${f(-M.J0.L0U1, 2)} kN. Depois, <i>F</i><sub>L0L1</sub> = ${f(M.J0.L0L1, 0)} kN, em <b>tração</b>.</p>
      <p>Passe a um nó em que restem só duas incógnitas e repita. Todas as forças:</p>
      ${tbl(['member', 'force'], ['L0L1', 'L1L2', 'U1U2', 'L0U1', 'U1L1', 'U1L2', 'U2L2'].map(k => [nm(k), st(M.kN(A, k))]))}`,
    cam: cam('joints', 1.4, { dx: -0.8, dist: 9 }), lit: 'joints', scene: 'joints', look: {},
    fig: "O nó L₀ e as suas três forças",
  },
  {
    kicker: '5.2', title: "Barras de esforço nulo", sub: "identifique-as antes de calcular",
    body: `
      <p class="lede">Algumas barras não carregam nada sob uma dada carga. Duas regras as encontram por inspeção:</p>
      <p><b>1.</b> Em um nó sem carga com apenas duas barras que não são colineares, as duas são barras de esforço nulo.</p>
      <p><b>2.</b> Em um nó sem carga com três barras, duas delas colineares, a terceira é uma barra de esforço nulo.</p>
      <p>Coloque uma carga de ${M.CASE_B.L2} kN no meio do vão. Em L<sub>1</sub>, os dois banzos são colineares e nada é aplicado, então a vertical U<sub>1</sub>L<sub>1</sub> carrega zero (regra 2). O mesmo vale em L<sub>3</sub> e em U<sub>2</sub>, onde os dois banzos superiores são colineares: ${M.ZEROS_B.map(nm).join(', ')} não carregam nada.</p>
      ${tbl(['member', 'force'], ['L0U1', 'U1U2', 'U1L2', 'L1L2', 'U1L1'].map(k => [nm(k), st(M.kN(B, k))]))}
      <p>Elas não são inúteis: contraventam os banzos contra a flambagem e passam a carregar assim que a carga se move. Sob as cargas do tabuleiro da página de abertura, U<sub>1</sub>L<sub>1</sub> carrega ${f(M.kN(A, 'U1L1'), 0)} kN.</p>`,
    cam: cam('zero', 1.4), lit: 'zero', scene: 'zero', look: {},
    fig: "Barras de esforço nulo sob uma carga",
  },
  {
    kicker: '5.3', title: "O método das seções", sub: "corte e tome momentos",
    body: `
      <p class="lede">Para achar a força de uma barra no interior de uma treliça, não percorra nó por nó. Corte a treliça por essa barra (e no máximo duas outras) e trate qualquer uma das partes como um corpo rígido: três equações (capítulo 4).</p>
      <p>Corte pelo segundo painel. A parte da esquerda carrega a reação de ${f(A.R0, 0)} kN e a carga de ${M.CASE_A.L1} kN em L<sub>1</sub>. Escolha pontos de momento onde duas das três linhas incógnitas se encontram:</p>
      <div class="eq">${tex(String.raw`\Sigma M_{L_2} = 0:\ \ -30(6) + 20(3) - F_{U_1U_2}(3) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma M_{U_1} = 0:\ \ -30(3) + F_{L_1L_2}(3) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ 30 - 20 - F_{U_1L_2}\sin 45^\circ = 0`)}</div>
      ${tbl(['member', 'force'], ['U1U2', 'L1L2', 'U1L2'].map(k => [nm(k), st(M.SEC[k])]))}
      <p>Cada equação deu uma resposta direta, os mesmos valores que os nós dão. A diagonal carrega o <b>esforço cortante</b> do painel, 30 − 20 = 10 kN, então precisa de 10/sen 45° = ${f(M.SEC.U1L2, 2)} kN.</p>`,
    cam: cam('sections', 1.4, { dx: 0.6 }), lit: 'sections', scene: 'sections', look: {},
    fig: "Uma treliça cortada em um painel",
  },
  {
    kicker: '5.4', title: "Estruturas e máquinas", sub: "barras com três ou mais forças",
    body: `
      <p class="lede">Uma <b>estrutura</b> ou <b>máquina</b> contém pelo menos uma barra com forças em três ou mais pontos, ou com cargas entre as suas extremidades. Suas barras não são de duas forças, então desmonte-a e aplique as três equações a cada peça.</p>
      <p>Estruturas ficam paradas e carregam cargas; máquinas se movem e transformam uma força de entrada em uma força de saída diferente. Um alicate é uma máquina.</p>
      <p>Aperte cada cabo com ${PL.F} N, a <i>a</i> = ${PL.a * 1000} mm do pino. O parafuso fica a <i>b</i> = ${PL.b * 1000} mm do pino, do outro lado. Tome uma metade sozinha e os seus momentos em relação ao pino:</p>
      <div class="eq">${tex(String.raw`\Sigma M_\text{pin} = 0:\ \ 100(0.15) - F_\text{grip}(0.03) = 0`)}</div>
      <p>Então o aperto é de ${f(PL.grip, 0)} N, uma vantagem mecânica de <i>a</i>/<i>b</i> = ${f(PL.MA, 0)}. ΣF<sub>y</sub> = 0 na mesma metade mostra que o pino suporta ${f(PL.pin, 0)} N, a força da mão e a do parafuso juntas.</p>
      <p>As forças entre as duas metades, no pino e no parafuso, são iguais e opostas em cada uma: desenhe-as assim nos dois diagramas de corpo livre.</p>`,
    cam: cam('pliers', 1.6, { dist: 10 }), lit: 'pliers', scene: 'pliers', look: {},
    fig: "Um alicate apertando um parafuso",
  },
];

export const PLATES = {
  truss: { text: "Cada barra carrega uma tração (vermelho) ou uma compressão (azul) ao longo do seu comprimento.",
    facts: () => [["banzo superior U<sub>1</sub>U<sub>2</sub>", st(M.kN(A, 'U1U2'))], ["banzo inferior L<sub>1</sub>L<sub>2</sub>", st(M.kN(A, 'L1L2'))], ["montante de extremidade L<sub>0</sub>U<sub>1</sub>", st(M.kN(A, 'L0U1'))], ['reactions', `${f(A.R0, 0)} kN cada`]] },
  joints: { text: "Um pino e as três forças sobre ele: a reação e as forças das duas barras, que se equilibram.",
    facts: () => [['reaction', `${f(M.J0.R, 0)} kN`], ["L<sub>0</sub>U<sub>1</sub>", st(M.J0.L0U1)], ["L<sub>0</sub>L<sub>1</sub>", st(M.J0.L0L1)]] },
  zero: { text: "Sob uma carga no meio do vão, as três verticais não carregam nada.",
    facts: () => [['zero-force', M.ZEROS_B.map(nm).join(', ')], ["U<sub>1</sub>L<sub>2</sub>", st(M.kN(B, 'U1L2'))]] },
  sections: { text: "A parte da esquerda, solta, se equilibra sob a reação, uma carga e as forças das três barras cortadas.",
    facts: () => ['U1U2', 'L1L2', 'U1L2'].map(k => [nm(k), st(M.SEC[k])]) },
  pliers: { text: "Cada metade é uma alavanca em torno do pino: uma força pequena no cabo longo, uma grande na mandíbula curta.",
    facts: () => [['hand', `${PL.F} N`], ['grip', `${f(PL.grip, 0)} N`], ['pin', `${f(PL.pin, 0)} N`], ['advantage', `${f(PL.MA, 0)}×`]] },
};
