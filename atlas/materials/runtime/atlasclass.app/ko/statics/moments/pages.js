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
    kicker: "3장", title: "모멘트", sub: "힘의 회전 효과",
    body: `
      <p class="lede">힘은 물체를 밀어 움직일 수도 있고 돌릴 수도 있다. 힘이 물체를 점 O에 대해 돌리려는 경향이 O에 대한 <b>모멘트</b>이다.</p>
      <div class="eq">${tex(String.raw`M_O = F\,d`)}</div>
      <p><i>d</i>는 <b>모멘트 팔</b>로, O에서 힘의 <i>작용선</i>까지의 수직 거리이다. 힘이 가해지는 점까지의 거리가 아니다. 모멘트의 단위는 N·m이고, 정역학에서는 반시계 방향을 양으로 센다.</p>
      <p>볼트에서 ${M.WR.r} m 떨어진 렌치를 ${M.WR.F} N으로 당길 때, 손잡이와 수직이면 ${f(M.WR.M90, 0)} N·m이다. 손잡이와 30°가 되게 돌리면 작용선이 볼트에 더 가까이 지나간다. <i>d</i> = ${M.WR.r} sin 30° = ${f(M.WR.r * 0.5, 3)} m이고 <i>M</i> = ${f(M.WR.F * M.WR.r * 0.5, 0)} N·m이다.</p>
      <p>작용선이 O를 지나는 힘은 아무리 커도 O에 대한 모멘트가 전혀 없다.</p>`,
    cam: cam('wrench', 1.7, { dx: 0.2, dist: 14 }), lit: 'wrench', scene: 'wrench', look: {},
    fig: "렌치에 작용하는 힘과 그 모멘트 팔",
  },
  {
    kicker: '3.1', title: "바리뇽의 정리", sub: "성분으로 구하는 모멘트",
    body: `
      <p class="lede">한 점에 대한 힘의 모멘트는 그 점에 대한 힘의 성분들의 모멘트의 합과 같다. <i>d</i>를 구하기는 흔히 어렵지만 성분을 구하기는 좀처럼 어렵지 않다.</p>
      <p>핀 O에서 오른쪽으로 ${VR.x} m, 위로 ${VR.y} m인 A에서 브래킷에 ${VR.F} N 힘이 3-4-5 경사를 따라 작용한다. <i>F</i><sub>x</sub> = ${f(VR.Fx, 0)} N, <i>F</i><sub>y</sub> = ${f(VR.Fy, 0)} N이다.</p>
      <div class="eq">${tex(String.raw`M_O = xF_y - yF_x`)}</div>
      ${tbl(['component', 'arm', 'moment'], [["<i>F</i><sub>y</sub> = 300 N 위쪽", `${VR.x} m`, `+${f(VR.MFy, 0)} N·m`], ["<i>F</i><sub>x</sub> = 400 N 오른쪽", `${VR.y} m`, `${f(VR.MFx, 0)} N·m`], ["<b>합계</b>", '', `<b>+${f(VR.M, 0)} N·m</b>`]])}
      <p>위쪽 성분은 브래킷을 반시계 방향으로, 오른쪽 성분은 시계 방향으로 돌린다. 합계는 반시계 방향으로 ${f(VR.M, 0)} N·m이므로 이 힘 자체의 모멘트 팔은 ${f(VR.M, 0)}/${VR.F} = ${f(VR.d, 1)} m이어야 한다.</p>`,
    cam: cam('varignon', 1.4, { dx: -0.2, dist: 14 }), lit: 'varignon', scene: 'varignon', look: {},
    fig: "브래킷에 작용하는 힘과 그 두 성분",
  },
  {
    kicker: '3.2', title: "외적", sub: "3차원에서의 M = r × F",
    body: `
      <p class="lede">3D에서 모멘트는 벡터이다. <b>M</b><sub>O</sub> = <b>r</b> × <b>F</b>이며, <b>r</b>은 O에서 힘의 작용선 위의 임의의 점까지 이어진다. 오른손 법칙에 따라, 힘이 물체를 돌리려는 축의 방향을 가리킨다.</p>
      <div class="eq">${tex(String.raw`\mathbf M_O = \begin{vmatrix}\mathbf i & \mathbf j & \mathbf k\\ r_x & r_y & r_z\\ F_x & F_y & F_z\end{vmatrix}`)}</div>
      <p>힘 <b>F</b> = ${vec(CR.F)} N이 굽은 파이프의 끝에 작용하며, 벽의 O에서 <b>r</b> = (${CR.r.join(', ')}) m이다.</p>
      ${tbl(['', 'expansion', 'N·m'], [["<i>M</i><sub>x</sub>", "<i>r</i><sub>y</sub><i>F</i><sub>z</sub> − <i>r</i><sub>z</sub><i>F</i><sub>y</sub>", f(CR.M[0], 0)], ["<i>M</i><sub>y</sub>", "<i>r</i><sub>z</sub><i>F</i><sub>x</sub> − <i>r</i><sub>x</sub><i>F</i><sub>z</sub>", f(CR.M[1], 0)], ["<i>M</i><sub>z</sub>", "<i>r</i><sub>x</sub><i>F</i><sub>y</sub> − <i>r</i><sub>y</sub><i>F</i><sub>x</sub>", f(CR.M[2], 0)]])}
      <p>따라서 <b>M</b><sub>O</sub> = {${CR.M.map(c => f(c, 0)).join(', ')}} N·m이고 크기는 ${f(CR.Mm)} N·m이다. 벽은 이 모멘트에 저항해야 한다. 모멘트는 파이프를 <i>x</i>축에 대해 비틀고 <i>y</i>, <i>z</i>축에 대해 휘게 한다. 순서가 중요하다. <b>F</b> × <b>r</b>은 반대 방향의 벡터가 된다.</p>`,
    cam: cam('cross', 1.5, { az: -34, el: 16, dist: 14 }), lit: 'cross', scene: 'cross', look: {},
    fig: "굽은 파이프에 작용하는 힘과 그 모멘트 r × F",
  },
  {
    kicker: '3.3', title: "축에 대한 모멘트", sub: "M_a = u · (r × F)",
    body: `
      <p class="lede">문은 경첩선을 축으로만 돌 수 있다. 중요한 것은 한 점에 대한 전체 모멘트가 아니라 그 축 방향 성분이다.</p>
      <div class="eq">${tex(String.raw`M_a = \mathbf u_a\cdot(\mathbf r\times\mathbf F)`)}</div>
      <p>밀기 <b>F</b> = ${vec(AX.F)} N이 아래쪽 경첩에서 <b>r</b> = (${AX.r.join(', ')}) m인 손잡이에 작용하고, 경첩선은 <i>z</i>축이며 <b>u</b> = <b>k</b>이다. 경첩 점에 대한 전체 모멘트는 <b>r</b> × <b>F</b> = ${vec(AX.MO)} N·m이지만, 문을 돌리는 것은 <i>z</i> 성분뿐이다.</p>
      <div class="eq">${tex(String.raw`M_z = r_xF_y - r_yF_x = 0.9(-200) - 0(100) = -180\ \text{N}\cdot\text{m}`)}</div>
      <p>이는 문에 수직인 미는 힘의 <i>F</i><sub>y</sub> 성분에 경첩에서 손잡이까지의 0.9 m를 곱한 값이다. <i>F</i><sub>x</sub>는 경첩선을 곧장 향하고 <i>F</i><sub>z</sub>는 경첩선과 평행하여, 둘 다 문을 돌릴 수 없다. <b>r</b> × <b>F</b>의 나머지 두 성분은 경첩에 하중을 줄 뿐이다.</p>`,
    cam: cam('axis', 1.8, { az: -40, el: 14, dist: 13 }), lit: 'axis', scene: 'axis', look: {},
    fig: "문을 미는 힘과 경첩에 대한 모멘트",
  },
  {
    kicker: '3.4', title: "우력", sub: "순수한 회전 효과",
    body: `
      <p class="lede"><b>우력</b>은 크기가 같고 방향이 반대이며 작용선이 평행한, 거리 <i>d</i>만큼 떨어진 두 힘이다. 두 힘의 합은 0이므로 우력은 물체를 움직일 수 없고 돌리기만 한다.</p>
      <div class="eq">${tex(String.raw`M = F\,d`)}</div>
      <p>지름 ${M.CPL.D} m의 핸들에서 두 손이 각각 ${M.CPL.F} N으로 서로 반대 방향으로 민다. <i>M</i> = ${M.CPL.F} × ${M.CPL.D} = ${f(M.CPL.M)} N·m이다.</p>
      <p>어느 점에 대해 모멘트를 구하든 답은 같다. 우력의 모멘트는 어디에서 재느냐에 달려 있지 않다. 이를 <b>자유 벡터</b>라고 한다. 그림에서는 손이 테두리를 따라 한 바퀴 돌아도 모멘트는 변하지 않는다.</p>
      <p>그래서 우력은 효과를 바꾸지 않고 물체 위 어디로든 옮길 수 있으며, 다음 페이지에서 이를 이용한다.</p>`,
    cam: cam('couple', 1.6), lit: 'couple', scene: 'couple', look: {},
    fig: "핸들 위의 두 손: 우력",
  },
  {
    kicker: '3.5', title: "등가계", sub: "많은 힘, 하나의 합력",
    body: `
      <p class="lede">물체에 작용하는 어떤 힘의 집합이든, 물체가 받는 효과를 바꾸지 않고 점 O에서의 힘 하나 <b>F</b><sub>R</sub>과 우력 하나 <b>M</b><sub>O</sub>로 바꿀 수 있다.</p>
      <div class="eq">${tex(String.raw`F_R = \Sigma F, \qquad M_O = \Sigma M_O`)}</div>
      ${tbl(['load', 'at', "O에 대한 모멘트"], [...EQ.loads.map(l => [`${f(Math.abs(l.P), 0)} kN ${l.P < 0 ? 'down' : 'up'}`, `${l.x} m`, `${f(l.x * l.P)} kN·m`]), ["<b>합</b>", '', `<b>${f(EQ.MO)} kN·m</b>`]])}
      <p>따라서 <i>F</i><sub>R</sub> = −4 − 6 + 2 = ${f(EQ.FR, 0)} kN(아래로 ${f(-EQ.FR, 0)} kN)이고 <i>M</i><sub>O</sub> = ${f(EQ.MO, 0)} kN·m(시계 방향)이다.</p>
      <p>평행한 힘이면 우력을 없앨 수 있다. <b>F</b><sub>R</sub>을 보를 따라 옮겨서 O에 대한 자신의 모멘트가 <i>M</i><sub>O</sub>와 같아지게 하면 된다. 이는 O에서 <i>d</i> = ${f(-EQ.MO, 0)}/${f(-EQ.FR, 0)} = ${f(EQ.d, 3)} m인 곳이다. 그곳의 ${f(-EQ.FR, 0)} kN 힘 하나가 세 하중과 똑같은 일을 한다.</p>`,
    cam: cam('equiv', 1.3, { dist: 17 }), lit: 'equiv', scene: 'equiv', look: {},
    fig: "하나의 힘으로 바뀐 세 하중",
  },
  {
    kicker: '3.6', title: "분포하중", sub: "넓이와 도심",
    body: `
      <p class="lede">지붕 위의 눈, 댐에 가해지는 물, 바닥 자체의 무게처럼 보를 따라 퍼진 하중은 kN/m 단위의 세기 <i>w</i>(<i>x</i>)로 나타낸다.</p>
      <p>합력은 전체 하중, 곧 하중 곡선 아래의 <b>넓이</b>이며, 그 넓이의 <b>도심</b>을 지나 작용한다.</p>
      <div class="eq">${tex(String.raw`F_R = \int_0^L w\,dx, \qquad \bar x = \frac{\int_0^L x\,w\,dx}{\int_0^L w\,dx}`)}</div>
      <p>이 하중은 ${DL.L} m 보에서 0으로부터 <i>w</i><sub>0</sub> = ${DL.w0} kN/m까지 커지는 삼각형이다. 넓이는 ½(${DL.w0})(${DL.L}) = ${f(DL.F)} kN이고, 삼각형의 도심은 높은 쪽 끝을 향해 3분의 2 지점인 ${f(DL.xbar, 0)} m에 있다.</p>
      <p>지지 반력을 구할 때는 이 ${f(DL.F)} kN 힘 하나면 충분하다. (보 내부에서 일어나는 일을 볼 때는 6장에서 하중을 퍼진 채로 둔다.)</p>`,
    cam: cam('distributed', 1.4, { dist: 15 }), lit: 'distributed', scene: 'distributed', look: {},
    fig: "삼각형 하중과 그 합력",
  },
];

export const PLATES = {
  wrench: { text: "모멘트 팔은 힘의 작용선에 수직으로 잰다. 힘이 손잡이 쪽으로 돌아가면 팔과 모멘트가 줄어든다.",
    facts: s => { const w = M.wrenchAt(M.T(s, 'wrench')); return [['force', `${M.WR.F} N`], ["손잡이와 이루는 각", `${f(w.th, 0)}°`], ["팔 <i>d</i>", `${f(w.d, 3)} m`], ["<i>M</i><sub>O</sub>", `${f(w.M)} N·m`]]; } },
  varignon: { text: "힘과 그 두 성분. 각 성분의 모멘트 팔은 A의 단순한 좌표이다.",
    facts: () => [["<i>xF</i><sub>y</sub>", `${f(VR.MFy, 0)} N·m`], ["−<i>yF</i><sub>x</sub>", `${f(VR.MFx, 0)} N·m`], ["<i>M</i><sub>O</sub>", `${f(VR.M, 0)} N·m`]] },
  cross: { text: "모멘트 벡터는 r과 F에 모두 수직이며, 힘이 파이프를 돌리려는 축을 따른다.",
    facts: () => [["<b>r</b>", `(${CR.r.join(', ')}) m`], ["<b>F</b>", `${vec(CR.F)} N`], ["<b>M</b><sub>O</sub>", `${vec(CR.M)} N·m`], ["|<b>M</b><sub>O</sub>|", `${f(CR.Mm)} N·m`]] },
  axis: { text: "경첩선에서 떨어진 곳에서 문에 수직인 미는 힘의 성분만이 문을 돌린다.",
    facts: () => [["<b>r</b> × <b>F</b>", `${vec(AX.MO)} N·m`], ["경첩선에 대해", `${f(AX.Ma, 0)} N·m`]] },
  couple: { text: "크기가 같고 방향이 반대이며 작용선이 평행한 힘. 손이 어디에 있든 모멘트는 F에 두 힘 사이의 거리를 곱한 값이다.",
    facts: () => [["각 손", `${M.CPL.F} N`], ["<i>d</i>", `${M.CPL.D} m`], ["<i>M</i>", `${f(M.CPL.M)} N·m`]] },
  equiv: { text: "세 하중, 하나의 합력: 전체 힘과 O에 대한 모멘트가 같다.",
    facts: () => [["<i>F</i><sub>R</sub>", `아래로 ${f(-EQ.FR, 0)} kN`], ["<i>M</i><sub>O</sub>", `${f(EQ.MO, 0)} kN·m`], ["작용 위치", `${f(EQ.d, 3)} m`]] },
  distributed: { text: "보를 따라 퍼진 하중. 합력은 그 아래 넓이이며 넓이의 도심을 지난다.",
    facts: () => [["<i>w</i><sub>0</sub>", `${DL.w0} kN/m`], ["<i>F</i><sub>R</sub> = ½<i>w</i><sub>0</sub><i>L</i>", `${f(DL.F)} kN`], ["<i>x̄</i> = ⅔<i>L</i>", `${f(DL.xbar, 0)} m`]] },
};
