// Chapter 4 of Statics, page by page: equilibrium of a rigid body (conditions, supports and their reactions, free-body
// diagrams and the three equations in 2D, two- and three-force members, equilibrium in 3D, and constraints and
// statical determinacy). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const SB = M.SB, BR = M.BR, PT = M.PLT;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 15 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Equilíbrio de um corpo rígido", sub: "forças e momentos se equilibram",
    body: `
      <p class="lede">Uma partícula só precisa que as suas forças se equilibrem. Um corpo real também pode girar, então precisa de mais uma condição: os momentos também devem se equilibrar.</p>
      <div class="eq">${tex(String.raw`\Sigma \mathbf F = \mathbf 0, \qquad \Sigma \mathbf M_O = \mathbf 0`)}</div>
      <p>Em um plano, são três equações: Σ<i>F</i><sub>x</sub> = 0, Σ<i>F</i><sub>y</sub> = 0 e Σ<i>M</i><sub>O</sub> = 0 em relação a qualquer ponto O que você quiser.</p>
      <p>Uma carga de ${M.BM.P} kN está sobre uma viga de ${M.BM.L} m com um apoio fixo em A e um móvel em B. Tome momentos em relação a A, de modo que as incógnitas do próprio A desapareçam:</p>
      <div class="eq">${tex(String.raw`\Sigma M_A = 0:\ \ 6B_y - 12a = 0 \ \Rightarrow\ B_y = 2a`)}</div>
      <p>Com a carga a ${M.A_TEXT} m de A, <i>B</i><sub>y</sub> = ${f(M.R_TEXT.By, 0)} kN e Σ<i>F</i><sub>y</sub> = 0 deixa <i>A</i><sub>y</sub> = ${f(M.R_TEXT.Ay, 0)} kN. Faça a carga rolar, como na figura, e o apoio mais próximo dela sempre sustenta mais.</p>`,
    cam: cam('beam', 1.0, { dist: 19 }), lit: 'beam', scene: 'beam', look: {},
    fig: "Uma carga rolando ao longo de uma viga",
  },
  {
    kicker: '4.1', title: "Apoios e reações", sub: "um apoio reage nas direções em que impede o movimento",
    body: `
      <p class="lede">Um apoio exerce uma força em cada direção em que impede o corpo de se mover, e um momento se impede a rotação. Essas são as <b>reações</b>, as incógnitas do diagrama de corpo livre.</p>
      ${tbl(['support', 'unknowns', "o que ele pode exercer"], M.SUPPORTS.map(s => [s.name, s.n, s.what]))}
      <p>Um <b>apoio móvel</b> impede o movimento só para dentro da sua superfície, então dá uma força normal a ela. Um <b>apoio fixo</b> impede o deslizamento em todas as direções, mas deixa o elemento girar: duas componentes de força. Um <b>engaste</b> impede também a rotação, então acrescenta um momento. Um <b>cabo</b> ou uma biela articulada nas pontas puxa ao longo da sua própria linha.</p>
      <p>O sentido em que você desenha uma incógnita não importa: uma resposta negativa só significa que ela atua no sentido contrário. O que importa é desenhar todas as reações que o apoio pode dar, e nenhuma que ele não pode.</p>`,
    cam: cam('supports', 1.3, { dx: -0.8, dist: 24 }), lit: 'supports', scene: 'supports', look: {},
    fig: "Quatro apoios e as suas reações",
  },
  {
    kicker: '4.2', title: "Resolvendo em duas dimensões", sub: "corpo livre e depois três equações",
    body: `
      <p class="lede">A receita: solte o corpo, substitua cada apoio pelas suas reações, decomponha cada carga e, então, escreva as três equações, escolhendo um ponto de momentos que elimine o maior número possível de incógnitas.</p>
      <p>Esta viga carrega uma carga de ${SB.P} kN em uma rampa 3-4-5 a ${SB.xP} m (<i>F</i><sub>x</sub> = ${f(SB.Px, 0)} kN, <i>F</i><sub>y</sub> = ${f(SB.Py, 0)} kN) e ${SB.w} kN/m ao longo dos seus últimos 3 m, que atua como ${f(SB.W, 0)} kN a ${SB.xW} m (3.6).</p>
      <div class="eq">${tex(String.raw`\Sigma M_A = 0:\ \ 6B_y - 12(2) - 12(4.5) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ A_y + B_y - 12 - 12 = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ \ A_x - 9 = 0`)}</div>
      ${tbl(['reaction', 'value'], [["<i>B</i><sub>y</sub>", `${f(SB.By, 0)} kN para cima`], ["<i>A</i><sub>y</sub>", `${f(SB.Ay, 0)} kN para cima`], ["<i>A</i><sub>x</sub>", `${f(SB.Ax, 0)} kN para a direita`]])}
      <p>Confira com uma quarta equação, momentos em relação a B: −11(6) + 12(4) + 12(1.5) = −66 + 48 + 18 = 0. Equilibra.</p>`,
    cam: cam('solve', 1.3, { dist: 19 }), lit: 'solve', scene: 'solve', look: {},
    fig: "Uma viga solta e as suas reações",
  },
  {
    kicker: '4.3', title: "Barras de duas forças", sub: "iguais, opostas, ao longo da barra",
    body: `
      <p class="lede">Uma barra carregada apenas em dois pontos, sem carga entre eles, é uma <b>barra de duas forças</b>. Para que ela se equilibre, as duas forças devem ser iguais, opostas e ao longo da reta que passa pelos dois pontos.</p>
      <p>Então a sua direção é conhecida sem nenhuma conta, e resta só uma incógnita: o seu valor. Escoras, bielas e barras de treliça são barras de duas forças.</p>
      <p>A escora CD escora uma viga de suporte de ${BR.L} m que carrega ${BR.P} kN na sua extremidade. A escora está a 45°, então ela empurra a viga em D ao longo dessa linha. Momentos em relação ao pino A na viga:</p>
      <div class="eq">${tex(String.raw`\Sigma M_A = 0:\ \ F_{CD}\sin 45^\circ(2) - 6(3) = 0`)}</div>
      <p>dá <i>F</i><sub>CD</sub> = ${f(BR.F, 2)} kN, em compressão. A escora suporta mais que o dobro da carga porque está presa mais perto da parede do que a carga.</p>`,
    cam: cam('twoforce', 1.6, { dx: -0.3, dist: 16 }), lit: 'twoforce', scene: 'twoforce', look: {},
    fig: "Um suporte escorado por uma escora de duas forças",
  },
  {
    kicker: '4.4', title: "Barras de três forças", sub: "três forças se encontram em um ponto",
    body: `
      <p class="lede">Se um corpo se equilibra sob exatamente três forças, as suas linhas de ação devem passar todas por um ponto (ou ser todas paralelas). Caso contrário, a terceira força teria um momento em relação ao ponto de encontro das outras duas.</p>
      <p>A viga de suporte AB é uma barra de três forças: a carga de ${BR.P} kN, a força da escora em D e a força do pino em A. A linha da carga (<i>x</i> = 3 m) e a linha da escora (<i>y</i> = <i>x</i> − 2) se encontram em K (${BR.K.map(v => f(v, 0)).join(', ')}) m. Então a força do pino em A deve apontar ao longo de AK, uma inclinação de 1 para 3.</p>
      <p>As equações concordam: na viga, Σ<i>F</i><sub>x</sub> = 0 dá <i>A</i><sub>x</sub> = ${f(BR.Ax, 0)} kN e Σ<i>F</i><sub>y</sub> = 0 dá <i>A</i><sub>y</sub> = 6 − 9 = ${f(BR.Ay, 0)} kN. Isso dá ${f(BR.A, 2)} kN, puxando A para dentro e para baixo, ao longo da linha de 3 para 1 que passa por K.</p>
      <p>O pino puxa para baixo porque a escora empurra para cima com mais força do que a carga empurra para baixo.</p>`,
    cam: cam('threeforce', 1.8, { dx: -0.2, dist: 16 }), lit: 'threeforce', scene: 'threeforce', look: {},
    fig: "Três linhas de ação se encontrando em K",
  },
  {
    kicker: '4.5', title: "Equilíbrio em três dimensões", sub: "seis equações",
    body: `
      <p class="lede">No espaço, ΣF = 0 e ΣM = 0 são três equações cada: seis ao todo. Um corpo apoiado em vínculos mais gerais (rótulas esféricas, mancais, dobradiças) pode precisar de todas as seis.</p>
      <p>Uma laje de ${PT.a} m × ${PT.b} m repousa sobre colunas em A (0, 0), B (${PT.a}, 0) e C (0, ${PT.b}) m, e carrega ${PT.P} kN em (${PT.x}, ${PT.y}) m. Todas as forças são verticais, então só três equações são úteis: Σ<i>F</i><sub>z</sub> e os momentos em relação aos eixos <i>x</i> e <i>y</i>, que passam por A.</p>
      <div class="eq">${tex(String.raw`\Sigma M_x = 0:\ \ 3C_z - 30(1.2) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma M_y = 0:\ \ 30(2) - 4B_z = 0`)}</div>
      ${tbl(['column', 'reaction'], [['C', `${f(PT.C, 0)} kN`], ['B', `${f(PT.B, 0)} kN`], ['A', `${PT.P} − ${f(PT.B, 0)} − ${f(PT.C, 0)} = ${f(PT.A, 0)} kN`]])}
      <p>Mova a carga para além da linha BC e <i>A</i><sub>z</sub> sairia negativa: a coluna A teria de puxar a laje para baixo, e uma coluna que só empurra deixaria a laje tombar.</p>`,
    cam: cam('plate', 1.4, { dx: -0.2, az: -30, el: 22, dist: 16 }), lit: 'plate', scene: 'plate', look: {},
    fig: "Uma laje sobre três colunas",
  },
  {
    kicker: '4.6', title: "Vínculos e determinação", sub: "apoios suficientes, e os certos",
    body: `
      <p class="lede">Três equações podem achar três incógnitas. Se as reações podem ser achadas só pela Estática depende de quantas são e de como estão dispostas.</p>
      ${tbl(['beam', 'reactions', 'verdict'], M.DET.map(d => [d.name, d.r, d.verdict]))}
      <p><b>Estaticamente indeterminada</b>: mais reações que equações. Os apoios extras são <b>redundantes</b>; achar a sua parcela exige a rigidez da viga (resistência dos materiais), não a Estática.</p>
      <p><b>Vinculação inadequada</b>: reações suficientes, mas todas paralelas (ou todas passando por um ponto), então não conseguem resistir a todos os movimentos. Três apoios móveis em uma superfície plana dão três forças verticais e nada que impeça a viga de rolar para o lado, como mostra o empurrão na figura.</p>
      <p>Antes de resolver, conte as incógnitas e verifique se as suas linhas conseguem resistir ao deslizamento nos dois sentidos e à rotação.</p>`,
    cam: cam('determinacy', 2.1, { dist: 18 }), lit: 'determinacy', scene: 'determinacy', look: {},
    fig: "Três vigas, três tipos de apoio",
  },
];

export const PLATES = {
  beam: { text: "A viga solta: a carga e as duas reações de apoio. As suas forças e os seus momentos se equilibram.",
    facts: s => { const a = M.beamA(M.T(s, 'beam')), r = M.reactions(a); return [["carga em", `${f(a, 2)} m`], ["<i>A</i><sub>y</sub>", `${f(r.Ay, 2)} kN`], ["<i>B</i><sub>y</sub>", `${f(r.By, 2)} kN`]]; } },
  supports: { text: "Apoio móvel, apoio fixo, engaste e cabo, cada um com as reações que pode dar.",
    facts: () => M.SUPPORTS.map(s => [s.name, `${s.n} unknown${s.n > 1 ? 's' : ''}`]) },
  solve: { text: "Os apoios substituídos pelas suas reações: três incógnitas, três equações.",
    facts: () => [["<i>A</i><sub>x</sub>", `${f(SB.Ax, 0)} kN`], ["<i>A</i><sub>y</sub>", `${f(SB.Ay, 0)} kN`], ["<i>B</i><sub>y</sub>", `${f(SB.By, 0)} kN`]] },
  twoforce: { text: "A escora retirada: uma força em cada pino, iguais e opostas, ao longo de CD.",
    facts: () => [["<i>F</i><sub>CD</sub>", `${f(BR.F, 2)} kN (compressão)`], ['angle', '45°']] },
  threeforce: { text: "As três forças da viga: a carga, o empurrão da escora e a tração do pino passam todas por K.",
    facts: () => [['K', `(${BR.K.map(v => f(v, 0)).join(', ')}) m`], ["<i>A</i><sub>x</sub>, <i>A</i><sub>y</sub>", `${f(BR.Ax, 0)}, ${f(BR.Ay, 0)} kN`], ["|<i>F</i><sub>A</sub>|", `${f(BR.A, 2)} kN`]] },
  plate: { text: "Uma laje com uma carga e três reações de colunas, todas verticais.",
    facts: () => [["<i>A</i><sub>z</sub>", `${f(PT.A, 0)} kN`], ["<i>B</i><sub>z</sub>", `${f(PT.B, 0)} kN`], ["<i>C</i><sub>z</sub>", `${f(PT.C, 0)} kN`]] },
  determinacy: { text: "Três vigas: três reações bem dispostas, cinco reações e três reações todas paralelas.",
    facts: () => M.DET.map(d => [d.name, `${d.r} reactions`]) },
};
