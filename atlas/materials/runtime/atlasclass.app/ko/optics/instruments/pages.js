// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2) + '';
const O = M.MIC, T = M.TEL;

export const PAGES = [
  {
    kicker: "4장", title: "광학 기기", sub: "눈, 확대경, 현미경, 망원경",
    body: `
      <p class="lede">광학 기기는 몇 개의 렌즈를 배열해, 마지막 상이 눈이 쓸 수 있는 곳에 놓이도록 한 것입니다. 상은 더 크거나, 더 밝거나, 둘 다입니다.</p>
      <p>그림에서 망원경은 별에서 온 평행한 빛을 초점거리가 긴 대물렌즈에 통과시켜 한 점에 모으고, 초점거리가 짧은 접안렌즈로 내보냅니다. 빛은 다시 평행해지지만 ${Math.abs(M.TEL_M)}배만큼 더 기울어져 있습니다. 별이 하늘을 가로질러 움직이면 그 상은 같은 배수만큼 더 멀리 움직입니다.</p>
      <p>이 단원은 다른 모든 기기가 돕는 대상인 눈에서 출발해, 3단원의 렌즈로 확대경, 복합 현미경, 망원경을 만들고, 이들 모두를 제한하는 것으로 끝납니다. 얼마나 많은 빛이 들어오는지, 실제 렌즈가 그 빛을 얼마나 선명하게 모을 수 있는지입니다.</p>
    `,
    cam: { target: [ST.telescope + 6.8, 0, 0], az: 0, el: 6, dist: 54 }, lit: 'telOut', look: {}, scene: 'telescope',
    fig: "굴절 망원경",
  },
  {
    kicker: '4.1', title: "눈", sub: "굴절력이 바뀌는 렌즈",
    body: `
      <p class="lede">눈은 두 요소로 초점을 맞춥니다. 굴절의 약 3분의 2를 맡는 휜 각막과 그 뒤의 수정체입니다. 망막이 ${M.RETINA} cm 뒤에 있는 하나의 얇은 렌즈로 보면(<b>간략 눈</b>), 무한대에 초점을 맞춘 이완된 눈의 굴절력은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`P = \frac{1}{${(M.RETINA / 100).toFixed(4)}\ \text{m}} = ${M.P_RELAXED.toFixed(1)}\ \text{D}`)}</div>
      <p>상거리는 고정되어 있으므로, 더 가까운 물체에 초점을 맞추려면 눈은 수정체를 더 강하게 해야 합니다. 근육이 수정체를 둥글게 부풀리며, 이를 <b>조절</b>이라고 합니다. 표준 <b>근점</b> ${M.NEAR} cm에 초점을 맞추려면 굴절력이 1/${(M.NEAR / 100).toFixed(2)} m = ${M.ACCOMMODATION.toFixed(1)} D만큼 올라 ${M.P_NEAR.toFixed(1)} D가 되어야 합니다. 그림에서 물체는 멀리서 ${M.NEAR} cm까지 다가오고, 수정체는 상을 망막에 맺히게 하려고 두꺼워집니다.</p>
      <p>이 범위는 나이가 들수록 줄어 60세쯤에는 약 1 D가 되며, 그래서 중년에 돋보기 안경이 필요해집니다(<b>노안</b>).</p>
      <p><b>근시</b> 눈은 길이에 비해 굴절력이 너무 강해서 <b>원점</b> 너머에는 초점을 맞추지 못합니다. 원점이 ${M.MYOPE.far} cm이면, 오목 렌즈는 먼 물체가 ${M.MYOPE.far} cm 거리에 있는 것처럼 보이게 해야 하므로 <i>f</i> = ${f(M.MYOPE_F, 0)} cm, <i>P</i> = ${f(M.MYOPE_P, 1)} D입니다. 근점이 ${M.HYPER.near} cm인 <b>원시</b> 눈에는, ${M.NEAR} cm 떨어진 책의 상을 ${M.HYPER.near} cm에 맺게 하는 볼록 렌즈가 필요합니다.</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = \frac{1}{${M.NEAR}} - \frac{1}{${M.HYPER.near}} \;\Rightarrow\; f = ${M.HYPER_F.toFixed(1)}\ \text{cm},\ P = +${M.HYPER_P.toFixed(1)}\ \text{D}`)}</div>
    `,
    cam: { target: [ST.eye - 1.7, 0, 0], az: 0, el: 6, dist: 42 }, lit: 'eyeLens', look: {}, scene: 'eye',
    fig: "눈의 조절",
  },
  {
    kicker: '4.2', title: "확대경", sub: "크기가 아니라 각을 키운다",
    body: `
      <p class="lede">무언가가 얼마나 커 보이는지는 눈에서 그것이 차지하는 각으로 정해집니다. 가까이 가져가면 각이 커지지만, 눈은 ${M.NEAR} cm보다 가까이는 초점을 맞추지 못합니다. 볼록 렌즈를 쓰면 그래도 더 가까이 볼 수 있습니다.</p>
      <p>물체를 렌즈의 초점에 두면 광선이 평행하게 나옵니다. 이완된 눈은 무한대에 있는 허상을 보고, 이 허상은 <i>h</i>/${M.NEAR} cm 대신 <i>h</i>/<i>f</i>의 각을 차지합니다. <b>각배율</b>은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`m_\theta = \frac{${M.NEAR}\ \text{cm}}{f} = \frac{${M.NEAR}}{${M.MAG.f}} = ${M.MAG_INF}`)}</div>
      <p>물체를 <i>F</i> 안쪽으로 조금 옮겨 ${M.MAG_SO_NEAR.toFixed(2)} cm에 두면 허상은 눈이 초점을 맞출 수 있는 가장 가까운 거리인 ${M.NEAR} cm까지 다가오고, 배율은 1 + ${M.NEAR}/<i>f</i> = ${M.MAG_NEAR}로 오릅니다. 그림에서 물체는 ${M.MAG_SO_NEAR.toFixed(2)} cm와 ${M.MAG.far} cm 사이를 미끄러지고, 점선 광선을 거꾸로 따라가면 물체와 같은 쪽의, 렌즈에서 ${M.NEAR} cm와 ${f(-M.imageAt(M.MAG.f, M.MAG.far), 0)} cm 사이에 크고 바로 선 상이 있습니다. 물체를 <i>F</i>까지 밀면 그 상은 무한대로 멀어집니다.</p>
      <p>초점거리가 짧을수록 더 크게 확대되지만, 강한 단일 렌즈는 심하게 일그러집니다. 실제 확대경은 약 10×에서 멈춥니다. 그 이상은 렌즈 두 개가 더 낫습니다.</p>
    `,
    cam: { target: [ST.magnifier - 6.3, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'magImage', look: {}, scene: 'magnifier',
    fig: "돋보기",
  },
  {
    kicker: '4.3', title: "복합 현미경", sub: "두 단계의 확대",
    body: `
      <p class="lede">현미경의 <b>대물렌즈</b>는 초점거리가 짧은 렌즈로, 초점 바로 바깥에 놓인 시료의 크고 도립인 실상을 만듭니다. 그다음 확대경인 <b>접안렌즈</b>가 그 상을 다시 확대합니다.</p>
      <p>그림에서 대물렌즈의 <i>f</i> = ${O.fo} cm이고 시료는 ${O.so} cm에 있으므로, 첫 번째 상은 다음 위치에 생깁니다.</p>
      <div class="eq">${tex(String.raw`s_i = \frac{1}{1/${O.fo} - 1/${O.so}} = ${M.MIC_SI.toFixed(0)}\ \text{cm}, \qquad m_o = -\frac{${M.MIC_SI.toFixed(0)}}{${O.so}} = ${f(M.MIC_MO, 0)}`)}</div>
      <p>접안렌즈(<i>f</i> = ${O.fe} cm)는 그 상이 접안렌즈의 초점에 오도록, 대물렌즈에서 ${M.MIC_X.toFixed(1)} cm 떨어진 곳에 놓입니다. 그러면 빛이 평행하게 나오고, 접안렌즈는 ${M.NEAR}/${O.fe} = ${M.MIC_ME}×를 더합니다. 전체 배율은 두 배율의 곱인 ${f(M.MIC_M, 0)}입니다.</p>
      <p>실제 기기에서는 첫 번째 상이 대물렌즈 초점에서 표준 <b>경통 길이</b> <i>L</i>만큼 떨어진 곳에 생기며, 배율은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`M = -\frac{L}{f_o}\cdot\frac{${M.NEAR}\ \text{cm}}{f_e} = -\frac{${M.LAB.L}}{${M.LAB.fo}}\cdot\frac{${M.NEAR}}{${M.LAB.fe}} = ${f(M.LAB_M, 0).replace('−', '-')}`)}</div>
      <p>경통 ${M.LAB.L * 10} mm, 대물렌즈 ${M.LAB.fo * 10} mm(40×로 각인됨), 접안렌즈 ${M.LAB.fe * 10} mm(10×)일 때입니다. 약 1000×보다 더 확대해도 더 이상의 세부는 보이지 않습니다. 회절(6단원) 때문에 빛 파장의 약 절반보다 가는 것은 번집니다.</p>
    `,
    cam: { target: [ST.microscope + 7.2, 0, 0], az: 0, el: 6, dist: 44 }, lit: 'micRays', look: {}, scene: 'microscope',
    fig: "복합 현미경",
  },
  {
    kicker: '4.4', title: "망원경", sub: "각을 키운다",
    body: `
      <p class="lede">별은 사실상 무한히 멀리 있어서, 그 빛은 별의 각 θ만큼 기울어진 평행 광선으로 도착합니다. 망원경의 대물렌즈는 이 광선들을 초점면의 한 점, 축에서 <i>f</i><sub>o</sub> tan θ 떨어진 곳에 모읍니다.</p>
      <p>접안렌즈도 이 초점면을 공유하므로(경통 길이는 <i>f</i><sub>o</sub> + <i>f</i><sub>e</sub>), 빛은 접안렌즈를 나올 때 다시 평행해지며 새 각도 θ′는 tan θ′ = (<i>f</i><sub>o</sub>/<i>f</i><sub>e</sub>) tan θ를 만족합니다. 각배율은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`M = -\frac{f_o}{f_e} = -\frac{${T.fo}}{${T.fe}} = ${f(M.TEL_M, 0).replace('−', '-')}`)}</div>
      <p>마이너스 부호는 볼록 렌즈 두 개로 된 <b>케플러식</b> 망원경이 하늘을 거꾸로 보여 준다는 뜻입니다. 그림에서 별은 ${f(T.lo)}°와 ${f(T.hi)}° 사이를 움직이고, 나오는 빛은 ${f(M.telOut(T.hi))}°와 ${f(M.telOut(T.lo))}° 사이에서 흔들립니다. <b>갈릴레이식</b> 망원경은 초점 앞에 오목 접안렌즈를 놓아 오페라 글라스처럼 바로 선 상을 얻습니다.</p>
      <p>대물렌즈 ${M.SCOPE.fo} mm, 접안렌즈 ${M.SCOPE.fe} mm인 작은 굴절 망원경은 ${M.SCOPE_M}×로 확대합니다. 지름 약 ${M.MOON}°인 보름달이 시야의 ${(M.MOON * M.SCOPE_M).toFixed(0)}°를 채웁니다. 그러나 배율이 가장 중요한 것은 아닙니다. 망원경의 더 큰 역할은 빛을 모으는 것이며 이는 대물렌즈의 넓이에 따라 커지고, 세부를 분해하는 것은 지름에 따라 좋아집니다(6단원).</p>
    `,
    cam: { target: [ST.telescope + 6.8, 0, 0], az: 0, el: 6, dist: 54 }, lit: 'telImage', look: {}, scene: 'telescope',
    fig: "굴절 망원경",
  },
  {
    kicker: '4.5', title: "조리개와 수차", sub: "f 값, 그리고 렌즈 하나로는 부족한 이유",
    body: `
      <p class="lede">카메라 렌즈의 홍채나 눈의 동공 같은 <b>조리개</b>는 렌즈가 받아들이는 광선 다발을 제한합니다. 조리개의 지름 <i>D</i>가 <b>f 값</b>을 정합니다.</p>
      <div class="eq">${tex(String.raw`N = \frac{f}{D}`)}</div>
      <p>상의 각 점에 닿는 빛은 조리개의 넓이를 상의 넓이로 나눈 값에 비례하므로 <i>D</i>²/<i>f</i>², 즉 1/<i>N</i>²에 비례합니다. 카메라 조리개는 √2배씩 단계가 나뉩니다. ${M.STOPS.map(n => `<i>f</i>/${n}`).join(', ')}. 한 단계마다 빛이 반으로 줄고, <i>f</i>/2.8에서 <i>f</i>/4로 가면 (4/2.8)² = ${M.lightRatio(2.8, 4).toFixed(2)}로 줄어듭니다. 조리개가 작을수록 빛의 원뿔이 좁아져서 피사계 심도도 깊어집니다.</p>
      <p>실제 렌즈에는 <b>수차</b>가 있습니다. 가장자리 광선은 중심 광선보다 가까운 곳에 초점을 맺고(2단원의 거울처럼 구면 수차), 빛을 분산시킵니다. 1단원의 플린트 유리로 만든 렌즈 하나가 노란빛에서 <i>f</i> = ${M.AP.f} cm일 때, 파란빛은 다음 위치에 초점을 맺습니다.</p>
      <div class="eq">${tex(String.raw`f_F = f_d\,\frac{n_d - 1}{n_F - 1} = ${M.F_BLUE.toFixed(2)}\ \text{cm}`)}</div>
      <p>빨간빛은 ${M.F_RED.toFixed(2)} cm에 맺히고, 둘 사이는 ${(M.LCA * 10).toFixed(1)} mm입니다. 이것이 <b>색수차</b>이며, 모든 가장자리에 색깔 테두리가 생깁니다. 그림에서 조리개가 열리고 닫힙니다. 색마다의 초점은 그대로이지만 그 사이의 흐림은 <i>D</i>가 커질수록 커집니다. 해결책은 <b>색지움 이중 렌즈</b>로, 볼록한 크라운 유리 렌즈에 더 약한 오목 플린트 렌즈를 붙여 두 파장에서 분산이 상쇄되게 한 것입니다. 체스터 무어 홀이 1730년대에 처음 만들었고, 존 돌런드가 1758년에 특허를 받았습니다.</p>
    `,
    cam: { target: [ST.aperture + 6, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'stop', look: {}, scene: 'aperture',
    fig: "조리개와 색수차",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`, deg = x => `${f(x, 2)}°`;
const fx = (s, k, fn) => fn(M.T(s, k));
export const PLATES = {
  globe: { text: `간략 눈으로 그린 눈: 렌즈 하나와 그 뒤 ${M.RETINA} cm에 있는 망막.`, facts: () => [["렌즈에서 망막까지", cm(M.RETINA)]] },
  retina: { text: "눈 뒤쪽의 빛에 민감한 층인 망막. 상이 선명하려면 여기에 맺혀야 합니다.", facts: () => [["상거리", cm(M.RETINA)]] },
  eyeLens: { text: "각막과 수정체를 합한 눈의 초점 맞추는 힘. 근육이 수정체를 둥글게 해서 가까운 물체를 위한 굴절력을 더합니다.", facts: s => fx(s, 'eye', c => { const V = M.eyeV(c); return [['object', Number.isFinite(M.eyeS(V)) ? cm(M.eyeS(V)) : "멀리"], ['power', `${(M.P_RELAXED + V).toFixed(1)} D`]]; }) },
  eyeRays: { text: "바로 앞의 한 점에서 나온 광선. 점이 가까울수록 도착할 때 더 많이 퍼지고, 렌즈는 그만큼 더 꺾어야 합니다.", facts: s => fx(s, 'eye', c => [["퍼짐(버전스)", `${M.eyeV(c).toFixed(2)} D`]]) },
  magLens: { text: `돋보기, f = +${M.MAG.f} cm.`, facts: () => [['f', cm(M.MAG.f)], ["∞에 상", `${M.MAG_INF}×`], ["25 cm에 상", `${M.MAG_NEAR}×`]] },
  magObject: { text: `키 ${M.MAG.h} cm인 물체가 F와 ${M.MAG_SO_NEAR.toFixed(2)} cm 사이를 미끄러집니다.`, facts: s => fx(s, 'magnifier', c => [["<i>s</i><sub>o</sub>", cm(M.magSo(c))]]) },
  magImage: { text: "허상: 바로 서 있고, 확대되었으며, 눈이 초점을 맞출 수 있을 만큼 멀리 있습니다.", facts: s => fx(s, 'magnifier', c => { const so = M.magSo(c), si = M.imageAt(M.MAG.f, so); return [["<i>s</i><sub>i</sub>", Math.abs(si) > 1e4 ? '∞' : cm(si)], ["각배율", `${(M.NEAR / M.MAG.f + (Math.abs(si) > 1e4 ? 0 : M.NEAR / Math.abs(si))).toFixed(2)}×`]]; }) },
  magRays: { text: "끝에서 나온 두 광선: 하나는 축에 평행하게 가서 먼 쪽 F를 지나고, 하나는 중심을 곧장 지납니다. 거꾸로 따라가면 허상에서 만납니다.", facts: () => [] },
  objective: { text: `대물렌즈, f = ${O.fo} cm. 시료의 크고 도립인 실상을 만듭니다.`, facts: () => [["<i>f</i><sub>o</sub>", cm(O.fo)], ["<i>m</i><sub>o</sub>", f(M.MIC_MO, 0)]] },
  eyepiece: { text: `접안렌즈, f = ${O.fe} cm, 대물렌즈에서 ${M.MIC_X.toFixed(1)} cm: 첫 번째 상을 위한 확대경.`, facts: () => [["<i>f</i><sub>e</sub>", cm(O.fe)], ["<i>m</i><sub>e</sub>", `${M.MIC_ME}×`]] },
  specimen: { text: `시료는 대물렌즈 앞 ${O.so} cm, 초점 바로 바깥에 있습니다.`, facts: () => [["<i>s</i><sub>o</sub>", cm(O.so)]] },
  micImage: { text: "첫 번째 실상은 접안렌즈의 초점에 있습니다.", facts: () => [['at', cm(M.MIC_SI)], ['size', `시료의 ${Math.abs(M.MIC_MO)}×, 도립`]] },
  micRays: { text: "시료 윗부분에서 나온 세 광선. 첫 번째 상에서 교차하고, 이완된 눈을 위해 접안렌즈에서 평행하게 나옵니다.", facts: () => [['total', `${f(M.MIC_M, 0)}×`]] },
  telObjective: { text: `대물렌즈, f = ${T.fo} cm.`, facts: () => [["<i>f</i><sub>o</sub>", cm(T.fo)]] },
  telEyepiece: { text: `접안렌즈, f = ${T.fe} cm, 대물렌즈 뒤 ${T.fo + T.fe} cm.`, facts: () => [["<i>f</i><sub>e</sub>", cm(T.fe)], ['M', f(M.TEL_M, 0)]] },
  telImage: { text: "별의 상: 두 렌즈가 공유하는 초점면 위의 한 점.", facts: s => fx(s, 'telescope', c => [['height', cm(T.fo * Math.tan(M.telA(c) * Math.PI / 180))]]) },
  telIn: { text: "먼 별에서 온 평행한 빛이 작은 각으로 도착합니다.", facts: s => fx(s, 'telescope', c => [['θ', deg(M.telA(c))]]) },
  telOut: { text: "접안렌즈를 나오는 빛은 다시 평행하며 축의 반대쪽에서 더 큰 각을 이룹니다. 상은 거꾸로 보입니다.", facts: s => fx(s, 'telescope', c => [['θ′', deg(-M.telOut(M.telA(c)))], ["tan θ′ / tan θ", f(M.TEL_M, 0)]]) },
  apLens: { text: `밀도가 큰 플린트 유리로 된 렌즈 하나, 노란빛에서 f = ${M.AP.f} cm.`, facts: () => [["f (파랑)", cm(M.F_BLUE)], ["f (빨강)", cm(M.F_RED)]] },
  stop: { text: "조리개. 지름 D로 열면 D²에 비례해, 즉 1/N²에 비례해 빛이 들어옵니다.", facts: s => fx(s, 'aperture', c => { const D = M.apD(c); return [['D', cm(D)], ['N', `f/${M.fNumber(D).toFixed(1)}`]]; }) },
  apRed: { text: "빨간빛. 유리가 가장 적게 꺾으므로 가장 멀리에 초점이 맺힙니다.", facts: () => [['focus', cm(M.F_RED)]] },
  apBlue: { text: "파란빛. 유리가 가장 많이 꺾으므로 가장 가까이에 초점이 맺힙니다.", facts: () => [['focus', cm(M.F_BLUE)], ["빨강 − 파랑", cm(M.LCA)]] },
};
