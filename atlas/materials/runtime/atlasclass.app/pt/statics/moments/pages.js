// Chapter 3 of Statics, page by page: force system resultants (the moment of a force in scalar and vector form,
// Varignon's theorem, the moment about an axis, couples, equivalent systems and distributed loads). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const VR = M.VAR, CR = M.CR, AX = M.AX, EQ = M.EQ, DL = M.DL;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 12 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const vec = v => `(${v.map(c => f(c, 0)).join(', ')})`;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Momentos", sub: "o efeito de rotação de uma força",
    body: `
      <p class="lede">Uma força pode empurrar um corpo e também pode girá-lo. A sua tendência de girar o corpo em torno de um ponto O é o seu <b>momento</b> em relação a O.</p>
      <div class="eq">${tex(String.raw`M_O = F\,d`)}</div>
      <p><i>d</i> é o <b>braço de alavanca</b>: a distância perpendicular de O à <i>linha de ação</i> da força, e não a distância até o ponto onde a força é aplicada. Momentos são dados em N·m, e na Estática o sentido anti-horário é positivo.</p>
      <p>Uma força de ${M.WR.F} N em uma chave de boca a ${M.WR.r} m do parafuso dá ${f(M.WR.M90, 0)} N·m quando está perpendicular ao cabo. Girada a 30° do cabo, a sua linha de ação passa mais perto do parafuso: <i>d</i> = ${M.WR.r} sen 30° = ${f(M.WR.r * 0.5, 3)} m e <i>M</i> = ${f(M.WR.F * M.WR.r * 0.5, 0)} N·m.</p>
      <p>Uma força cuja linha passa por O não tem nenhum momento em relação a O, por maior que seja.</p>`,
    cam: cam('wrench', 1.7, { dx: 0.2, dist: 14 }), lit: 'wrench', scene: 'wrench', look: {},
    fig: "Uma força em uma chave de boca e o seu braço de alavanca",
  },
  {
    kicker: '3.1', title: "O teorema de Varignon", sub: "momentos pelas componentes",
    body: `
      <p class="lede">O momento de uma força em relação a um ponto é igual à soma dos momentos das suas componentes em relação a esse ponto. Achar <i>d</i> costuma ser difícil; achar componentes raramente é.</p>
      <p>Uma força de ${VR.F} N atua em um suporte em A, a ${VR.x} m à direita e ${VR.y} m acima do pino O, ao longo de uma rampa 3-4-5: <i>F</i><sub>x</sub> = ${f(VR.Fx, 0)} N, <i>F</i><sub>y</sub> = ${f(VR.Fy, 0)} N.</p>
      <div class="eq">${tex(String.raw`M_O = xF_y - yF_x`)}</div>
      ${tbl(['component', 'arm', 'moment'], [["<i>F</i><sub>y</sub> = 300 N para cima", `${VR.x} m`, `+${f(VR.MFy, 0)} N·m`], ["<i>F</i><sub>x</sub> = 400 N para a direita", `${VR.y} m`, `${f(VR.MFx, 0)} N·m`], ["<b>total</b>", '', `<b>+${f(VR.M, 0)} N·m</b>`]])}
      <p>A parte para cima gira o suporte no sentido anti-horário, a parte para a direita, no sentido horário. O total é ${f(VR.M, 0)} N·m anti-horário, então o braço de alavanca da própria força deve ser ${f(VR.M, 0)}/${VR.F} = ${f(VR.d, 1)} m.</p>`,
    cam: cam('varignon', 1.4, { dx: -0.2, dist: 14 }), lit: 'varignon', scene: 'varignon', look: {},
    fig: "Uma força em um suporte e as suas duas componentes",
  },
  {
    kicker: '3.2', title: "O produto vetorial", sub: "M = r × F em três dimensões",
    body: `
      <p class="lede">Em 3D o momento é um vetor: <b>M</b><sub>O</sub> = <b>r</b> × <b>F</b>, em que <b>r</b> vai de O a qualquer ponto da linha da força. Ele aponta ao longo do eixo em torno do qual a força tende a girar o corpo, pela regra da mão direita.</p>
      <div class="eq">${tex(String.raw`\mathbf M_O = \begin{vmatrix}\mathbf i & \mathbf j & \mathbf k\\ r_x & r_y & r_z\\ F_x & F_y & F_z\end{vmatrix}`)}</div>
      <p>Uma força <b>F</b> = ${vec(CR.F)} N atua na extremidade de um tubo dobrado, <b>r</b> = (${CR.r.join(', ')}) m a partir da parede em O:</p>
      ${tbl(['', 'expansion', 'N·m'], [["<i>M</i><sub>x</sub>", "<i>r</i><sub>y</sub><i>F</i><sub>z</sub> − <i>r</i><sub>z</sub><i>F</i><sub>y</sub>", f(CR.M[0], 0)], ["<i>M</i><sub>y</sub>", "<i>r</i><sub>z</sub><i>F</i><sub>x</sub> − <i>r</i><sub>x</sub><i>F</i><sub>z</sub>", f(CR.M[1], 0)], ["<i>M</i><sub>z</sub>", "<i>r</i><sub>x</sub><i>F</i><sub>y</sub> − <i>r</i><sub>y</sub><i>F</i><sub>x</sub>", f(CR.M[2], 0)]])}
      <p>Logo, <b>M</b><sub>O</sub> = {${CR.M.map(c => f(c, 0)).join(', ')}} N·m, com módulo ${f(CR.Mm)} N·m. A parede precisa resistir a esse momento: ele torce o tubo em torno de <i>x</i> e o flete em torno de <i>y</i> e <i>z</i>. A ordem importa: <b>F</b> × <b>r</b> dá o vetor oposto.</p>`,
    cam: cam('cross', 1.5, { az: -34, el: 16, dist: 14 }), lit: 'cross', scene: 'cross', look: {},
    fig: "Uma força em um tubo dobrado e o seu momento r × F",
  },
  {
    kicker: '3.3', title: "Momento em relação a um eixo", sub: "M_a = u · (r × F)",
    body: `
      <p class="lede">Uma porta só pode girar em torno da linha das dobradiças. O que importa não é o momento total em relação a um ponto, mas a sua parte ao longo desse eixo.</p>
      <div class="eq">${tex(String.raw`M_a = \mathbf u_a\cdot(\mathbf r\times\mathbf F)`)}</div>
      <p>Um empurrão <b>F</b> = ${vec(AX.F)} N atua na maçaneta em <b>r</b> = (${AX.r.join(', ')}) m a partir da dobradiça de baixo; a linha das dobradiças é o eixo <i>z</i>, <b>u</b> = <b>k</b>. O momento total em relação ao ponto da dobradiça é <b>r</b> × <b>F</b> = ${vec(AX.MO)} N·m, mas só a sua parte em <i>z</i> gira a porta:</p>
      <div class="eq">${tex(String.raw`M_z = r_xF_y - r_yF_x = 0.9(-200) - 0(100) = -180\ \text{N}\cdot\text{m}`)}</div>
      <p>É a parte <i>F</i><sub>y</sub> do empurrão, transversal à porta, vezes os 0.9 m da maçaneta às dobradiças. <i>F</i><sub>x</sub> aponta direto para a linha das dobradiças e <i>F</i><sub>z</sub> é paralela a ela: nenhuma das duas pode girar a porta. As outras duas partes de <b>r</b> × <b>F</b> apenas carregam as dobradiças.</p>`,
    cam: cam('axis', 1.8, { az: -40, el: 14, dist: 13 }), lit: 'axis', scene: 'axis', look: {},
    fig: "Um empurrão em uma porta e o seu momento em relação às dobradiças",
  },
  {
    kicker: '3.4', title: "Binários", sub: "um efeito de rotação puro",
    body: `
      <p class="lede">Um <b>binário</b> são duas forças de mesmo módulo, sentidos opostos e linhas paralelas, separadas por uma distância <i>d</i>. A soma delas é força nula, então um binário não pode empurrar um corpo; só pode girá-lo.</p>
      <div class="eq">${tex(String.raw`M = F\,d`)}</div>
      <p>Duas mãos empurram com ${M.CPL.F} N cada, em sentidos opostos, em um volante de ${M.CPL.D} m de diâmetro: <i>M</i> = ${M.CPL.F} × ${M.CPL.D} = ${f(M.CPL.M)} N·m.</p>
      <p>Tome momentos em relação a qualquer ponto e a resposta é a mesma: o momento de um binário não depende de onde você o mede. Ele é um <b>vetor livre</b>. Na figura, as mãos dão a volta inteira no aro, e o momento nunca muda.</p>
      <p>É por isso que um binário pode ser movido para qualquer lugar de um corpo sem mudar o seu efeito, o que a próxima página usa.</p>`,
    cam: cam('couple', 1.6), lit: 'couple', scene: 'couple', look: {},
    fig: "Duas mãos em um volante: um binário",
  },
  {
    kicker: '3.5', title: "Sistemas equivalentes", sub: "muitas forças, uma resultante",
    body: `
      <p class="lede">Qualquer conjunto de forças em um corpo pode ser substituído por uma força <b>F</b><sub>R</sub> em um ponto O mais um binário <b>M</b><sub>O</sub>, sem mudar o que o corpo sente:</p>
      <div class="eq">${tex(String.raw`F_R = \Sigma F, \qquad M_O = \Sigma M_O`)}</div>
      ${tbl(['load', 'at', "momento em relação a O"], [...EQ.loads.map(l => [`${f(Math.abs(l.P), 0)} kN ${l.P < 0 ? 'down' : 'up'}`, `${l.x} m`, `${f(l.x * l.P)} kN·m`]), ["<b>soma</b>", '', `<b>${f(EQ.MO)} kN·m</b>`]])}
      <p>Então <i>F</i><sub>R</sub> = −4 − 6 + 2 = ${f(EQ.FR, 0)} kN (${f(-EQ.FR, 0)} kN para baixo) e <i>M</i><sub>O</sub> = ${f(EQ.MO, 0)} kN·m (horário).</p>
      <p>Para forças paralelas, o binário pode sumir: deslize <b>F</b><sub>R</sub> ao longo da viga até que o seu próprio momento em relação a O seja igual a <i>M</i><sub>O</sub>. Isso acontece em <i>d</i> = ${f(-EQ.MO, 0)}/${f(-EQ.FR, 0)} = ${f(EQ.d, 3)} m de O. Uma única força de ${f(-EQ.FR, 0)} kN ali faz exatamente o que as três cargas fazem.</p>`,
    cam: cam('equiv', 1.3, { dist: 17 }), lit: 'equiv', scene: 'equiv', look: {},
    fig: "Três cargas reduzidas a uma força",
  },
  {
    kicker: '3.6', title: "Cargas distribuídas", sub: "área e centroide",
    body: `
      <p class="lede">Neve em um telhado, água em uma barragem, o peso próprio de um piso: cargas espalhadas ao longo de uma viga, descritas por uma intensidade <i>w</i>(<i>x</i>) em kN/m.</p>
      <p>A sua resultante é a carga total, a <b>área</b> sob a curva de carga, e atua pelo <b>centroide</b> dessa área:</p>
      <div class="eq">${tex(String.raw`F_R = \int_0^L w\,dx, \qquad \bar x = \frac{\int_0^L x\,w\,dx}{\int_0^L w\,dx}`)}</div>
      <p>Esta carga sobe de zero até <i>w</i><sub>0</sub> = ${DL.w0} kN/m ao longo da viga de ${DL.L} m: um triângulo. A sua área é ½(${DL.w0})(${DL.L}) = ${f(DL.F)} kN, e o centroide de um triângulo fica a dois terços do caminho em direção à sua extremidade alta, em ${f(DL.xbar, 0)} m.</p>
      <p>Para achar as reações de apoio, essa única força de ${f(DL.F)} kN é tudo de que você precisa. (Para o que acontece dentro da viga, o capítulo 6 mantém a carga distribuída.)</p>`,
    cam: cam('distributed', 1.4, { dist: 15 }), lit: 'distributed', scene: 'distributed', look: {},
    fig: "Uma carga triangular e a sua resultante",
  },
];

export const PLATES = {
  wrench: { text: "O braço de alavanca é medido perpendicularmente à linha de ação da força. À medida que a força gira em direção ao cabo, o braço e o momento diminuem.",
    facts: s => { const w = M.wrenchAt(M.T(s, 'wrench')); return [['force', `${M.WR.F} N`], ["ângulo com o cabo", `${f(w.th, 0)}°`], ["braço <i>d</i>", `${f(w.d, 3)} m`], ["<i>M</i><sub>O</sub>", `${f(w.M)} N·m`]]; } },
  varignon: { text: "A força e as suas duas componentes. O braço de alavanca de cada componente é uma simples coordenada de A.",
    facts: () => [["<i>xF</i><sub>y</sub>", `${f(VR.MFy, 0)} N·m`], ["−<i>yF</i><sub>x</sub>", `${f(VR.MFx, 0)} N·m`], ["<i>M</i><sub>O</sub>", `${f(VR.M, 0)} N·m`]] },
  cross: { text: "O vetor momento é perpendicular a r e a F, ao longo do eixo em torno do qual a força giraria o tubo.",
    facts: () => [["<b>r</b>", `(${CR.r.join(', ')}) m`], ["<b>F</b>", `${vec(CR.F)} N`], ["<b>M</b><sub>O</sub>", `${vec(CR.M)} N·m`], ["|<b>M</b><sub>O</sub>|", `${f(CR.Mm)} N·m`]] },
  axis: { text: "Só a parte do empurrão transversal à porta, a uma distância da linha das dobradiças, gira a porta.",
    facts: () => [["<b>r</b> × <b>F</b>", `${vec(AX.MO)} N·m`], ["em torno da linha das dobradiças", `${f(AX.Ma, 0)} N·m`]] },
  couple: { text: "Forças iguais e opostas com linhas paralelas. Onde quer que estejam as mãos, o momento é F vezes a distância entre elas.",
    facts: () => [["cada mão", `${M.CPL.F} N`], ["<i>d</i>", `${M.CPL.D} m`], ["<i>M</i>", `${f(M.CPL.M)} N·m`]] },
  equiv: { text: "Três cargas, uma resultante: a mesma força total e o mesmo momento em relação a O.",
    facts: () => [["<i>F</i><sub>R</sub>", `${f(-EQ.FR, 0)} kN para baixo`], ["<i>M</i><sub>O</sub>", `${f(EQ.MO, 0)} kN·m`], ["atua em", `${f(EQ.d, 3)} m`]] },
  distributed: { text: "Uma carga espalhada ao longo da viga. A sua resultante é a área sob ela, pelo centroide da área.",
    facts: () => [["<i>w</i><sub>0</sub>", `${DL.w0} kN/m`], ["<i>F</i><sub>R</sub> = ½<i>w</i><sub>0</sub><i>L</i>", `${f(DL.F)} kN`], ["<i>x̄</i> = ⅔<i>L</i>", `${f(DL.xbar, 0)} m`]] },
};
