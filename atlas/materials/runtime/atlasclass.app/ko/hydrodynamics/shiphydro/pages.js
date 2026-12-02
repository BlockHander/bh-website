// Chapter 3, page by page: bodies moving through water (ship waves, resistance, model tests, cavitation). Every
// number comes from model.js; the boundary layer and drag themselves are Fluids' and are only used here.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample } from '../flow.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e}</sup>`; };
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const K = M.KELVIN, HL = M.HULL, SP = M.SHIP, MD = M.MODEL, PR = M.PROP;
const deg = r => f(r * 180 / Math.PI, 2);

export const PAGES = [
  {
    kicker: "3장", title: "물속의 물체", sub: "선박, 모형, 프로펠러",
    body: `
      <p class="lede">물속을 움직이는 물체는 이중으로 대가를 치른다. 공기 속의 물체처럼 표면에 경계층을 끌고 다닌다(유체 단원). 그런데 수면에서는 <b>파도</b>도 만들고, 뒤에 남기는 파도마다 엔진이 공급해야 했던 에너지가 실려 있다.</p>
      <p>그림은 ${K.V} m/s로 가는 배를 위에서 내려다보며, 배와 같은 좌표계에서 본 모습이다. 물은 스쳐 지나가고 항적은 가만히 서 있다. 마루들은 ${f(K.L, 1)} m 간격이고 모두 반각 ${deg(K.half)}°의 쐐기 안에 있으며, 배의 속력과 상관없다.</p>
      <p>이 단원에서는 그 쐐기, 배수량형 선체가 ‘선체 속도’라는 벽에 부딪히는 이유, 수조의 40 cm 모형으로 실제 배의 저항을 예측하는 방법, 그리고 빠른 프로펠러가 왜 거품을 일으키는지를 설명한다.</p>`,
    cam: cam('wake', 25, { el: 40, dx: -0.6 }), lit: 'wedge', look: {}, scene: 'wake',
    fig: "위에서 본 배의 항적파",
  },
  {
    kicker: '3.1', title: "켈빈 항적파", sub: "모든 배에 같은 각",
    body: `
      <p class="lede">배는 물을 끊임없이 교란하여 모든 방향으로 심해파를 내보낸다. 배와 보조를 맞추는 파만 정상 무늬로 살아남는다. 항로에 대해 각 θ로 나아가는 파의 위상 속력은 <i>V</i> cos θ여야 한다.</p>
      <p>바로 뒤(θ = 0)는 <b>횡파</b>이며 <i>c</i> = <i>V</i>이므로, 2장에서 본 대로</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{2\pi V^2}{g} = ${f(K.L, 1)}\text{ m}`)}</div>
      <p>θ가 큰 파는 더 짧고, 옆쪽의 <b>발산파</b>를 이룬다. 에너지는 군속도, 곧 심해에서 위상 속력의 절반으로 움직이므로 이 무늬는 다음 반각의 쐐기를 채운다.</p>
      <div class="eq">${tex(String.raw`\sin^{-1}\tfrac13 = ${deg(K.half)}^\circ`)}</div>
      <p>켈빈 경이 1887년에 이를 알아냈다. 오리와 화물선이 같은 각을 만들고, 달라지는 것은 파장뿐이며 <i>V</i>²에 따라 변한다.</p>`,
    cam: cam('wake', 21, { el: 55, dx: -1.2 }), lit: 'crests', look: {}, scene: 'wake',
    fig: "쐐기 안의 횡파와 발산파 마루",
  },
  {
    kicker: '3.2', title: "선체 속도", sub: "자기 파도에 갇히다",
    body: `
      <p class="lede">배수량형 선체는 선수에 마루를, 그 뒤에 횡파를 만든다. 속력을 올리면 파장이 <i>V</i>²에 따라 길어진다. 파장이 선체 길이만큼 되면 선미는 다음 마루에 걸리고 선체는 둘 사이의 골에 놓인다. 이 속력이 <b>선체 속도</b>이다.</p>
      <div class="eq">${tex(String.raw`V_h = \sqrt{\frac{gL}{2\pi}}, \qquad \mathrm{Fn} = \frac{V_h}{\sqrt{gL}} = \frac{1}{\sqrt{2\pi}} = ${f(HL.Fn, 3)}`)}</div>
      <p>수선 길이 ${HL.L} m에서 <i>V</i><sub>h</sub> = ${f(HL.Vh)} m/s = ${f(HL.kn, 1)} 노트이다(선원들의 경험식 1.34√<i>L</i><sub>ft</sub>는 ${f(HL.rule, 1)}를 준다). 이보다 빨리 가려면 선수파를 타고 올라야 한다. 조파 저항이 가파르게 늘어서 이런 배가 좀처럼 이 속도를 넘지 못하고, 활주형 선체가 물 위로 떠오르는 이유이다.</p>
      <p><i>V</i>/√(<i>gL</i>)은 다시 <b>프루드 수</b>이며, 이번에는 선체 길이를 쓴다.</p>`,
    cam: cam('hull', 23, { az: -6, el: 4 }), lit: 'ownwave', look: {}, scene: 'hull',
    fig: "선체와 그 자신의 파도",
  },
  {
    kicker: '3.3', title: "저항", sub: "마찰과 조파",
    body: `
      <p class="lede">배의 저항은 윌리엄 프루드를 따라, 레이놀즈 수에 따르는 <b>마찰 저항</b>과 프루드 수에 따르는 <b>잔여 저항</b>(대부분 조파)으로 나뉜다.</p>
      <div class="eq">${tex(String.raw`R = \tfrac12 \rho V^2 S\,(C_F + C_R)`)}</div>
      <p><i>S</i>는 젖은 표면적이다. <i>C</i><sub>F</sub>에는 조선공학자들이 ITTC 1957 상관선을 쓴다. 여유를 둔 평판 법칙이다.</p>
      <div class="eq">${tex(String.raw`C_F = \frac{0.075}{(\log_{10}\mathrm{Re} - 2)^2}`)}</div>
      <p>해수에서 ${SP.L} m 선체가 ${SP.V} m/s로 갈 때 Re = ${sci(SP.Re)}, <i>C</i><sub>F</sub> = ${f(SP.CF, 5)}이고, <i>S</i> = ${SP.S} m²이면 마찰은 ${f(SP.RF, 0)} N, 추진 동력으로 약 ${f(SP.PF / 1000, 2)} kW이다. 마찰은 <i>V</i>²보다 조금 느리게 커지고, 저속에서는 작던 조파 저항이 선체 속도 부근에서 이를 앞지른다.</p>`,
    cam: cam('resist', 24, { az: -6, el: 4 }), lit: 'friction', look: {}, scene: 'resist',
    fig: "속력에 따른 마찰 저항",
  },
  {
    kicker: '3.4', title: "모형 시험", sub: "예인 수조에서의 프루드 상사",
    body: `
      <p class="lede">배의 파도를 예측하려면 같은 프루드 수로 모형을 끈다. 그러면 파도의 모양은 같고 크기만 작다. 1 : ${MD.scale}이면 ${SP.L} m 배는 ${f(MD.L * 100, 0)} cm 모형이 되고,</p>
      <div class="eq">${tex(String.raw`V_m = \frac{V_s}{\sqrt{${MD.scale}}} = ${f(MD.V, 2)}\text{ m/s}`)}</div>
      <p>배의 파장은 ${f(MD.Lw, 2)} m, 모형은 ${f(MD.Lwm * 100, 1)} cm로 정확히 1/${MD.scale}이다. 조파력은 배수량에 비례하므로 ${MD.scale}³ = ${MD.force.toLocaleString('en-US')}배이다.</p>
      <p>문제는 레이놀즈 수를 동시에 맞출 수 없다는 점이다. 모형의 레이놀즈 수는 ${sci(MD.Re)}로 배보다 약 ${f(MD.reRatio, 0)}배 작아서, 마찰 계수가 더 크다(${f(MD.CFm, 5)} 대 ${f(SP.CF, 5)}). <b>프루드의 방법</b>이 이를 해결한다. 모형의 전체 저항을 재고, ITTC 선으로 구한 마찰을 빼고, 나머지를 프루드 법칙으로 확대한 다음, 실제 배의 마찰을 다시 더한다.</p>`,
    cam: cam('ship', 21, { az: -4, el: 4, dy: -1.3 }), lit: 'model', look: {}, scene: 'scale',
    fig: "배와 1 : 25 모형, 같은 파도",
  },
  {
    kicker: '3.5', title: "캐비테이션", sub: "물이 차가운 채로 끓을 때",
    body: `
      <p class="lede">프로펠러 날개 위에서 물이 빨라지면 베르누이의 말대로 압력이 떨어진다. 압력이 <b>증기압</b>(20 °C에서 ${f(M.P_VAP / 1000, 2)} kPa)까지 내려가면 물은 바닷물 온도에서 끓는다. 증기 기포가 생겼다가 조금 더 가서 격렬하게 터지며 금속을 패이게 하고 굉음을 낸다.</p>
      <p><b>캐비테이션 수</b>는 증기압 위의 압력 여유를 동압과 비교한다.</p>
      <div class="eq">${tex(String.raw`\sigma = \frac{p - p_v}{\tfrac12 \rho V^2}`)}</div>
      <p>날개 위의 압력 계수가 −σ 아래로 떨어지는 곳에서 캐비테이션이 시작된다. 날개 끝이 ${PR.depth} m 깊이(<i>p</i> = ${f(PR.p / 1000, 1)} kPa)에서 ${PR.V} m/s의 물을 만나면 σ = ${f(PR.sigma, 3)}이다. 이 단면의 예시용 압력 곡선에서 흡입 정점은 ${f(M.CP_PEAK, 2)}이므로 약 ${f(PR.Vi, 1)} m/s 이상에서 캐비테이션이 생긴다.</p>
      <p>더 깊은 물(더 높은 <i>p</i>)이나 더 느린 날개 끝(더 낮은 <i>V</i>)은 σ를 키운다. 크고 느린 프로펠러, 그리고 수면에서 충분히 깊이 잠긴 프로펠러가 조용한 이유이다.</p>`,
    cam: cam('cav', 21, { az: -6, el: 4 }), lit: 'sigma', look: {}, scene: 'cav',
    fig: "흡입 정점과 낮아지는 σ",
  },
];

export const PLATES = {
  crests: { text: `이 무늬는 배의 좌표계에서 정상이다. 각 마루선은 켈빈의 해로 그렸다. 바로 뒤에는 횡파 호가, 옆으로는 쐐기의 첨점까지 뻗는 발산파 마루가 있다.`,
    facts: () => [['V', `${K.V} m/s`], ["횡파 λ = 2πV²/g", `${f(K.L, 2)} m`], ["첨점을 따르는 파는", `항로에 대해 ${deg(K.cusp)}°`]] },
  wedge: { text: `쐐기의 반각은 심해의 군속도가 위상 속도의 절반이라는 데서 나온다. 모든 속력에서 같다.`,
    facts: () => [['sin⁻¹(1/3)', `${deg(K.half)}°`], ["항적파 전체 각", `${deg(2 * K.half)}°`]] },
  boat: { text: `위에서 본 배. 배의 좌표계에서 물은 배의 속력으로 스쳐 지나간다.`,
    facts: () => [['V', `${K.V} m/s`], ["k₀ = g/V²", `${f(K.k0, 4)} 1/m`]] },
  hull: { text: `${HL.L} m 배수량형 선체. 선수가 마루를 밀어 올리고, 횡파가 그 뒤를 따른다.`,
    facts: () => [['L', `${HL.L} m`], ["선체 속도 √(gL/2π)", `${f(HL.Vh, 2)} m/s`], ["노트로", f(HL.kn, 2)], ["선체 속도에서의 Fn", f(HL.Fn, 3)]] },
  ownwave: { text: `빨간 구간은 선체가 만드는 파도의 한 파장 2πV²/g이다. 선체 속도에서 선체 길이와 같아진다.`,
    facts: () => [["0.6 V_h에서의 λ", `${f(M.waveLen(0.6 * HL.Vh), 2)} m`], ["V_h에서의 λ", `${f(M.waveLen(HL.Vh), 2)} m`], ["1.25 V_h에서의 λ", `${f(M.waveLen(1.25 * HL.Vh), 2)} m`]] },
  friction: { text: `ITTC 선으로 구한 마찰 저항. Re가 커지면 C_F가 천천히 줄어들어, R_F는 V²보다 조금 느리게 커진다.`,
    facts: () => [["1 m/s에서", `${f(M.friction(1), 0)} N`], ["3 m/s에서", `${f(M.friction(3), 0)} N`], ["6 m/s에서", `${f(M.friction(6), 0)} N`], ["3 m/s에서의 C_F", f(SP.CF, 5)]] },
  hullspeed: { text: `${HL.L} m 선체의 선체 속도. 이보다 낮으면 저항의 대부분이 마찰이고, 높으면 조파 저항이 우세하다.`,
    facts: () => [['V_h', `${f(HL.Vh, 2)} m/s`], ["Fn", f(HL.Fn, 3)]] },
  ship: { text: `실물 크기의 배. 파도는 Fn에, 마찰은 Re에 달려 있다.`,
    facts: () => [["L, V", `${SP.L} m, ${SP.V} m/s`], ["Fn", f(MD.FnShip, 4)], ["Re", `${f(SP.Re / 1e7, 3)} × 10⁷`]] },
  model: { text: `같은 프루드 수의 모형. 파도 무늬는 배의 것을 25배 줄인 것이다.`,
    facts: () => [["L, V", `${f(MD.L, 2)} m, ${f(MD.V, 2)} m/s`], ["Fn", f(MD.Fn, 4)], ["Re", `${f(MD.Re / 1e5, 3)} × 10⁵`], ["C_F (모형, 배)", `${f(MD.CFm, 5)}, ${f(SP.CF, 5)}`]] },
  foil: { text: `날개 단면(실제보다 두 배 두껍게 그림). 물은 휘어진 흡입면 위에서 빨라진다.`,
    facts: () => [["날개 끝 깊이", `${PR.depth} m`], ["그곳의 압력", `${f(PR.p / 1000, 1)} kPa`], ["증기압", `${f(M.P_VAP / 1000, 2)} kPa`]] },
  cp: { text: `날개 표면의 압력이 ½ρV² 단위로 자유 흐름 압력보다 얼마나 낮은지. 예시이며, 실제 단면처럼 앞전 근처에서 정점을 이룬다.`,
    facts: () => [["최대 −C_p", f(M.CP_PEAK, 3)]] },
  sigma: { text: `σ는 물이 끓기 전까지 가진 압력 여유이며 ½ρV² 단위이다. 흡입이 이를 넘는 곳에 공동이 생긴다.`,
    facts: () => [["25 m/s, 3 m에서의 σ", f(PR.sigma, 3)], ["발생 속도", `${f(PR.Vi, 1)} m/s`]] },
};
