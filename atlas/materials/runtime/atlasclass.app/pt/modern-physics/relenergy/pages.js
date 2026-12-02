// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const MV = M.MEV;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Energia relativística", sub: "quantidade de movimento, E = mc² e reações de partículas",
    body: `
      <p class="lede">Se o espaço e o tempo mudam entre referenciais, a quantidade de movimento e a energia também precisam mudar, ou a conservação da quantidade de movimento valeria em um referencial e falharia em outro. A correção é pequena em velocidades cotidianas e enorme perto de <i>c</i>.</p>
      <p>Seu centro é a figura: um triângulo retângulo. Um cateto é a energia de repouso da partícula, <i>mc</i><sup>2</sup>, que nunca muda. O outro é sua quantidade de movimento vezes <i>c</i>, que cresce conforme ela acelera. A hipotenusa é sua energia total <i>E</i>. Um fóton, sem massa, é o triângulo achatado: <i>E</i> = <i>pc</i>.</p>
      <p>Daí vêm a energia guardada na massa, a massa que falta em sistemas ligados como os núcleos e a contabilidade de todo decaimento e colisão de partículas.</p>`,
    cam: { target: [ST.triangle - 0.8, -0.8, 0], az: 0, el: 4, dist: 32 }, lit: 'total', look: {}, scene: 'triangle',
    fig: "E² = (pc)² + (mc²)²",
  },
  {
    kicker: '3.1', title: "Quantidade de movimento relativística", sub: "p = γmv",
    body: `
      <p class="lede">A quantidade de movimento de Newton, <i>mv</i>, não se conserva em colisões vistas de referenciais diferentes quando se usa a transformação de Lorentz das velocidades. A grandeza que se conserva em todo referencial é</p>
      <div class="eq">${tex(String.raw`\vec p = \gamma m \vec v = \frac{m\vec v}{\sqrt{1 - v^2/c^2}}`)}</div>
      <p>Aqui <i>m</i> é a massa da partícula, a mesma em todo referencial. Em baixa velocidade, γ ≈ 1 e esta é a <i>mv</i> de Newton. Perto de <i>c</i>, a quantidade de movimento cresce sem limite enquanto a velocidade fica abaixo de <i>c</i>.</p>
      <p><b>Exemplo.</b> Um elétron a ${M.EX1.beta}<i>c</i> tem γ = ${f(M.EX1_RATIO, 2)}, então sua quantidade de movimento é ${f(M.EX1_RATIO, 2)} vezes o valor de Newton:</p>
      <div class="eq">${tex(String.raw`p = (${M.EX1_RATIO.toFixed(2)})(9.109\times 10^{-31})(${M.EX1.beta})(${(M.C / 1e8).toFixed(3)}\times 10^{8}) = ${ts(M.EX1_P)}\ \text{kg}\cdot\text{m/s}`)}</div>
      <p>A segunda lei de Newton sobrevive como <i>F</i> = <i>dp</i>/<i>dt</i>. Uma força constante faz <i>p</i> crescer de modo constante, mas cada unidade extra de quantidade de movimento rende menos velocidade. No gráfico da direita, uma força constante age a partir do repouso: a velocidade de Newton passa de <i>c</i>; a real se aproxima dela e nunca chega. Por isso nenhuma partícula com massa pode ser empurrada até a velocidade da luz.</p>`,
    cam: { target: [ST.momentum - 0.2, -0.6, 0], az: 0, el: 4, dist: 38 }, lit: 'prel', look: {}, scene: 'momentum',
    fig: "Quantidade de movimento sem limite, velocidade abaixo de c",
  },
  {
    kicker: '3.2', title: "Energia e massa", sub: "E = γmc², e a energia de repouso mc²",
    body: `
      <p class="lede">O trabalho realizado para acelerar uma partícula a partir do repouso, usando <i>F</i> = <i>dp</i>/<i>dt</i> com <i>p</i> = γ<i>mv</i>, é sua energia cinética:</p>
      <div class="eq">${tex(String.raw`K = (\gamma - 1)\,mc^2`)}</div>
      <p>Isso sugere separá-la como <i>K</i> = γ<i>mc</i><sup>2</sup> − <i>mc</i><sup>2</sup>: uma <b>energia total</b> <i>E</i> = γ<i>mc</i><sup>2</sup> menos uma <b>energia de repouso</b> <i>E</i><sub>0</sub> = <i>mc</i><sup>2</sup> que a partícula tem mesmo em repouso. Em baixa velocidade, (γ − 1)<i>mc</i><sup>2</sup> ≈ ½<i>mv</i><sup>2</sup>, o valor de Newton. Perto de <i>c</i>, ela cresce sem limite.</p>
      <p><b>Exemplo.</b> Um elétron (<i>mc</i><sup>2</sup> = ${MV.e} MeV) é acelerado a partir do repouso por ${f(M.EX2.K, 2)} MV, ganhando <i>K</i> = ${f(M.EX2.K, 2)} MeV:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\gamma &= 1 + \frac{K}{mc^2} = 1 + \frac{${M.EX2.K.toFixed(2)}}{${MV.e}} = ${M.EX2_G.toFixed(3)} \\ \frac{v}{c} &= \sqrt{1 - 1/\gamma^2} = ${M.EX2_B.toFixed(3)}\end{aligned}`)}</div>
      <p>Sua energia total é ${f(M.EX2_E, 3)} MeV. A ½<i>mv</i><sup>2</sup> = <i>K</i> de Newton daria <i>v</i> = ${f(M.EX2_BCL, 2)}<i>c</i>, mais rápido que a luz.</p>
      <p>A energia de repouso é grande: um grama de qualquer coisa tem <i>mc</i><sup>2</sup> = (10<sup>−3</sup> kg)(${(M.C / 1e8).toFixed(3)} × 10<sup>8</sup> m/s)<sup>2</sup> = ${sci(M.GRAM_J)} J, a energia de cerca de ${f(M.GRAM_TNT / 1000, 0)} mil toneladas de TNT. Os físicos de partículas medem massas em MeV/<i>c</i><sup>2</sup>: o elétron tem ${MV.e} MeV/<i>c</i><sup>2</sup>, o próton, ${MV.p}.</p>`,
    cam: { target: [ST.energy - 1.6, -0.8, 0], az: 0, el: 4, dist: 33 }, lit: 'krel', look: {}, scene: 'energy',
    fig: "Energia cinética sem limite quando v → c",
  },
  {
    kicker: '3.3', title: "Energia e quantidade de movimento juntas", sub: "E² = (pc)² + (mc²)²",
    body: `
      <p class="lede">Eliminando <i>v</i> entre <i>E</i> = γ<i>mc</i><sup>2</sup> e <i>p</i> = γ<i>mv</i>, obtém-se a relação que os físicos mais usam:</p>
      <div class="eq">${tex(String.raw`E^2 = (pc)^2 + (mc^2)^2, \qquad \frac{v}{c} = \frac{pc}{E}`)}</div>
      <p>É o triângulo retângulo da figura. Seu valor está em não precisar da velocidade: as quantidades de movimento são medidas pela curvatura das trajetórias em um campo magnético, e as energias, em calorímetros. A quantidade de movimento é dada em MeV/<i>c</i>, então <i>pc</i> fica em MeV.</p>
      <p><b>Exemplo.</b> Um próton tem quantidade de movimento ${(M.EX3.p / 1000).toFixed(2)} GeV/<i>c</i> = ${M.EX3.p} MeV/<i>c</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= \sqrt{${M.EX3.p}^2 + ${MV.p}^2} = ${M.EX3_E.toFixed(0)}\ \text{MeV} \\ K &= E - mc^2 = ${M.EX3_K.toFixed(0)}\ \text{MeV} \\ v &= \frac{pc}{E}\,c = ${M.EX3_B.toFixed(3)}c\end{aligned}`)}</div>
      <p>Para uma partícula sem massa, como o fóton, <i>E</i> = <i>pc</i> e <i>v</i>/<i>c</i> = <i>pc</i>/<i>E</i> = 1: ela precisa se mover a <i>c</i>. Quando <i>pc</i> ≫ <i>mc</i><sup>2</sup>, qualquer partícula tem <i>E</i> ≈ <i>pc</i> e se move quase a <i>c</i>: ela é <b>ultrarrelativística</b>.</p>
      <p>A energia de repouso é a mesma em todo referencial; <i>E</i> e <i>p</i> mudam, mas <i>E</i><sup>2</sup> − (<i>pc</i>)<sup>2</sup> não muda, assim como o intervalo.</p>`,
    cam: { target: [ST.triangle - 0.8, -0.8, 0], az: 0, el: 4, dist: 32 }, lit: 'pc', look: {}, scene: 'triangle',
    fig: "O triângulo energia–quantidade de movimento",
  },
  {
    kicker: '3.4', title: "Massa e energia de ligação", sub: "um sistema ligado pesa menos que suas partes",
    body: `
      <p class="lede">A energia tem massa: a massa de um sistema é sua energia total no próprio referencial de repouso, dividida por <i>c</i><sup>2</sup>. Quando as partes se ligam e liberam energia, o sistema ligado tem menos massa do que as partes tinham separadas. A diferença, vezes <i>c</i><sup>2</sup>, é a <b>energia de ligação</b>: o que é preciso para separar o sistema de novo.</p>
      <p><b>Exemplo.</b> Um próton e um nêutron se capturam para formar um dêuteron, o núcleo do hidrogênio pesado, e emitem um raio gama. Em MeV/<i>c</i><sup>2</sup>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}m_p + m_n &= ${MV.p} + ${MV.n} = ${(MV.p + MV.n).toFixed(3)} \\ m_d &= ${MV.d} \\ E_B &= ${(MV.p + MV.n).toFixed(3)} - ${MV.d} = ${M.D_B.toFixed(3)}\ \text{MeV}\end{aligned}`)}</div>
      <p>Isso é ${f(M.D_FRAC * 100, 2)}% da massa, e o raio gama a leva embora. Incidir um raio gama de pelo menos ${f(M.D_B, 2)} MeV sobre um dêuteron pode separá-lo de novo.</p>
      <p>O mesmo vale para um átomo, mas é pequeno demais para se notar: a ligação de 13.6 eV do hidrogênio é ${sci(M.H_FRAC)} da sua massa. A ligação de um núcleo é cerca de um milhão de vezes maior por partícula, e é por isso que as reações nucleares liberam milhões de vezes mais energia que as químicas (capítulo 6).</p>`,
    cam: { target: [ST.binding + 0.6, -0.6, 0], az: 0, el: 4, dist: 30 }, lit: 'massbars', look: {}, scene: 'binding',
    fig: "O dêuteron é mais leve que suas partes",
  },
  {
    kicker: '3.5', title: "Decaimentos de partículas", sub: "energia e quantidade de movimento, ambas conservadas",
    body: `
      <p class="lede">Em um decaimento ou em uma colisão, a energia total (inclusive a de repouso) e a quantidade de movimento total se conservam. A massa não: a energia de repouso pode virar energia cinética e voltar.</p>
      <p><b>Exemplo.</b> Um píon positivo em repouso (${MV.pi} MeV/<i>c</i><sup>2</sup>) decai em um múon (${MV.mu} MeV/<i>c</i><sup>2</sup>) e um neutrino (tomado como sem massa). O píon não tinha quantidade de movimento, então os dois saem com quantidades de movimento <i>p</i> iguais e opostas. Conservação da energia:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}m_\pi c^2 &= \sqrt{(pc)^2 + (m_\mu c^2)^2} + pc \\ pc &= \frac{(m_\pi c^2)^2 - (m_\mu c^2)^2}{2\,m_\pi c^2} = ${M.PI_P.toFixed(1)}\ \text{MeV}\end{aligned}`)}</div>
      <p>A energia do múon é √(${M.PI_P.toFixed(1)}<sup>2</sup> + ${MV.mu}<sup>2</sup>) = ${M.PI_EMU.toFixed(1)} MeV, então sua energia cinética é de apenas ${f(M.PI_KMU, 2)} MeV e ele se move a <i>pc</i>/<i>E</i> = ${f(M.PI_BMU, 3)}<i>c</i>. O neutrino leva ${M.PI_ENU.toFixed(1)} MeV a quase <i>c</i>. Os ${f(M.PI_Q, 1)} MeV de energia de repouso perdidos são divididos, mas de modo muito desigual: quantidades de movimento iguais significam que a partícula leve fica com a maior parte da energia.</p>
      <p>Um decaimento em repouso só é possível se a energia de repouso da partícula original for pelo menos a energia de repouso total dos produtos. A mesma contabilidade define a energia de <b>limiar</b> de que os aceleradores precisam para criar novas partículas.</p>`,
    cam: { target: [ST.decay + 0.6, 0.3, 0], az: 0, el: 4, dist: 28 }, lit: 'muon', look: {}, scene: 'decay',
    fig: "Quantidades de movimento iguais, energias desiguais",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  rest: { text: "A energia de repouso mc²: a energia que uma partícula tem em seu próprio referencial de repouso. Todo observador concorda com ela.", facts: () => [['electron', `${MV.e} MeV`], ['proton', `${MV.p} MeV`]] },
  pc: { text: "Quantidade de movimento vezes c. Cresce sem limite quando a velocidade se aproxima de c.", facts: s => { const p = M.triP(s.c); return [['p', `${p.toFixed(2)} mc`], ['v', `${(p / Math.hypot(p, 1)).toFixed(3)}c`]]; } },
  total: { text: "A energia total E, a hipotenusa. A parte esmaecida além do comprimento de mc² é a energia cinética.", facts: s => { const p = M.triP(s.c), e = Math.hypot(p, 1); return [['E', `${e.toFixed(3)} mc²`], ['K', `${(e - 1).toFixed(3)} mc²`], ["γ = E/mc²", e.toFixed(3)]]; } },
  photon: { text: "Um fóton não tem energia de repouso: seu triângulo não tem cateto vertical, e E = pc exatamente.", facts: () => [['mc²', '0'], ['v', 'c']] },
  prel: { text: "p = γmv em função de v. É igual à mv de Newton em baixa velocidade e cresce sem limite em direção a c.", facts: s => { const b = M.momBeta(s.c); return [['v', `${b.toFixed(2)}c`], ['p', `${M.pRel(b).toFixed(2)} mc`], ['γ', M.gamma(b).toFixed(3)]]; } },
  pcl: { text: "A quantidade de movimento de Newton, mv. Chegaria a mc em v = c e continuaria subindo.", facts: () => [] },
  push: { text: "Velocidade sob força constante a partir do repouso: v/c = (Ft/mc)/√(1 + (Ft/mc)²). A reta de Newton passa por c em Ft = mc.", facts: s => { const t = 4 * M.phase(s.c, M.MOM.run) / M.MOM.run; return [['Ft/mc', t.toFixed(2)], ['v', `${M.vOfT(t).toFixed(3)}c`]]; } },
  krel: { text: "K = (γ − 1)mc² em função de v. Coincide com ½mv² em baixa velocidade e cresce sem limite perto de c.", facts: s => { const b = M.eneBeta(s.c); return [['v', `${b.toFixed(2)}c`], ['K', `${M.kRel(b).toFixed(3)} mc²`], ['½mv²', `${M.kCl(b).toFixed(3)} mc²`]]; } },
  kcl: { text: "A ½mv² de Newton. Em v = c seria apenas ½mc².", facts: () => [] },
  ebar: { text: "A energia total γmc² como uma barra: a energia de repouso (cinza) e, por cima, a energia cinética (vermelho).", facts: s => { const b = M.eneBeta(s.c); return [['E', `${M.gamma(b).toFixed(3)} mc²`], ['K', `${M.kRel(b).toFixed(3)} mc²`]]; } },
  nucleons: { text: "Um próton (cinza) e um nêutron (branco). Separados e em repouso, suas massas simplesmente se somam.", facts: () => [["mp + mn", `${(MV.p + MV.n).toFixed(3)} MeV/c²`]] },
  gammaray: { text: "O raio gama liberado quando eles se ligam. Leva embora a energia de ligação e, com ela, a massa que faltou.", facts: () => [['E', `${M.D_B.toFixed(3)} MeV`]] },
  massbars: { text: "Massa antes e depois, a partir de 1874.5 MeV/c². A fatia vermelha é a massa que saiu como raio gama.", facts: () => [['before', `${(MV.p + MV.n).toFixed(3)} MeV/c²`], ['deuteron', `${MV.d} MeV/c²`], ["energia de ligação", `${M.D_B.toFixed(3)} MeV`]] },
  pion: { text: "Um píon positivo em repouso, prestes a decair. Tem energia, mas não tem quantidade de movimento.", facts: () => [['mπc²', `${MV.pi} MeV`], ['p', '0']] },
  muon: { text: "O múon. Pesado, então sua quantidade de movimento rende pouca velocidade: a maior parte da sua energia é energia de repouso.", facts: () => [['p', `${M.PI_P.toFixed(2)} MeV/c`], ['E', `${M.PI_EMU.toFixed(2)} MeV`], ['K', `${M.PI_KMU.toFixed(2)} MeV`], ['v', `${M.PI_BMU.toFixed(3)}c`]] },
  neutrino: { text: "O neutrino, quase sem massa: a mesma quantidade de movimento do múon, E = pc, a quase c.", facts: () => [['p', `${M.PI_P.toFixed(2)} MeV/c`], ['E', `${M.PI_ENU.toFixed(2)} MeV`]] },
};
