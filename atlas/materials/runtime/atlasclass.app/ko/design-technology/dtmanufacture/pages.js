// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, k = M.k, Tn = M.TURN, P = M.PRINT, I = M.INJ, G = M.GLUE, C = M.CNC, Co = M.COST, Tk = M.TAKT, D = M.DFA;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "8장", title: "제조와 생산", sub: "설계가 제품이 되는 과정",
    body: `
      <p class="lede">모든 제품은 세 가지의 조합으로 만들어집니다. 재료를 깎아 내거나, 더하거나, 모양으로 성형한 다음 부품을 접합합니다.</p>
      <p>이 단원은 이러한 <b>제조 기법</b>을 살펴봅니다. <b>제거</b>(선삭, 밀링, 드릴링), <b>적층</b>(3D 프린팅), <b>성형</b>(주조, 사출 성형, 진공 성형, 압출), <b>접합</b>, 그리고 <b>CNC</b> 기계와 <b>CAD/CAM</b>이 컴퓨터 모델을 기계와 어떻게 연결하는지를 다룹니다.</p>
      <p>이어서 <b>생산 시스템</b>을 다룹니다. 개별 생산, 배치 생산, 대량 생산, 연속 생산, 수량이 늘수록 단위당 비용이 내려가는 방식과 계산으로 구하는 <b>손익분기</b>, <b>린</b> 생산, <b>적시 생산</b>(JIT), <b>자동화</b>입니다. 마지막은 <b>제조를 위한 설계</b>로, 만들고 조립하기 쉽고 싼 제품을 설계하는 일입니다.</p>`,
    cam: { target: [ST.wasting, 2.6, 0], az: 24, el: 16, dist: 48 }, lit: 'tool', look: {}, scene: 'wasting',
    fig: "선반에서 깎는 막대",
  },
  {
    kicker: "A4.1 · IB 디자인 기술 HL", title: "제거 가공", sub: "재료를 깎아 내기",
    body: `
      <p class="lede"><b>제거</b>(절삭) 가공은 재료를 덜어 내어 모양을 만듭니다. 톱질, 드릴링, 선반의 <b>선삭</b>, <b>밀링</b>, 라우팅, 레이저 절단이 있습니다.</p>
      ${tbl(['process', "깎는 방법", 'makes'], [["<b>선삭</b>", "공작물이 돌고 공구가 그 위를 따라 이동합니다", "둥근 부품: 축, 핀, 손잡이"], ["<b>밀링</b>", "이가 여러 개인 커터가 회전하며 고정된 가공물 위를 움직입니다", "평평한 면, 홈, 포켓"], ["<b>드릴링</b>", "회전하는 드릴 날이 파고듭니다", 'holes'], ["<b>레이저 절단</b>", "집속된 빔이 선을 따라 녹이거나 태웁니다", "판재에서 평면 윤곽 만들기"]])}
      <p>지름 ${Tn.D0} mm 알루미늄 봉을 ${Tn.L} mm 길이에 걸쳐 ${Tn.D1} mm로 깎아 내리면 손실은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`V = \frac{\pi}{4}(${Tn.D0}^2 - ${Tn.D1}^2)\times${Tn.L} = ${k(Tn.Vcut)}\ \text{mm}^3`)}</div>
      <p>그 길이의 봉에서 ${r0(Tn.frac * 100)}%가 <b>절삭 부스러기</b>가 됩니다. ${Tn.n} rpm에서 표면이 공구를 지나는 속도는 π × ${Tn.D0 / 1000} m × ${Tn.n} = ${r0(Tn.v)} m/min이며, 이것이 절삭 속도입니다.</p>
      <p>제거 가공은 정확하고, 마감이 곱고, 쉽게 살 수 있는 소재라면 거의 모든 고체 재료에 쓸 수 있습니다. 하지만 복잡한 모양에는 느리고 재료가 낭비됩니다(금속 부스러기는 적어도 재활용할 수 있습니다).</p>`,
    cam: { target: [ST.wasting, 2.8, 0], az: 16, el: 12, dist: 40 }, lit: 'swarf', look: {}, scene: 'wasting',
    fig: "막대를 깎아 가늘게 하기",
  },
  {
    kicker: "A4.1 · IB 디자인 기술 HL", title: "첨가", sub: "층층이 쌓아 올리기",
    body: `
      <p class="lede"><b>적층 제조</b>(3D 프린팅)는 CAD 모델로부터 부품이 필요한 곳에만 재료를 놓으며 한 번에 얇은 한 층씩 쌓아 올립니다.</p>
      ${tbl(['process', "작동 방식", 'materials'], [["<b>FDM</b>", "가열된 노즐이 플라스틱 실을 압출합니다", "PLA, ABS, PETG"], ["<b>SLA</b>", "레이저나 빛이 액체 수지를 경화시킵니다", "광중합 수지"], ["<b>SLS</b>", "레이저가 분말 층을 녹여 붙입니다", "나일론, 금속 분말"]])}
      <p>출력 시간은 주로 층의 수로 정해집니다. 높이 ${P.h} mm 부품을 층 두께 ${P.layer} mm로 출력하면 ${P.h} ÷ ${P.layer} = ${P.layers}층이 필요하고, 한 층에 약 ${P.perLayer} s가 걸리면 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`t = ${P.layers}\times${P.perLayer}\ \text{s} = ${k(P.layers * P.perLayer)}\ \text{s} = ${f(P.time, 1)}\ \text{h}`)}</div>
      <p>층 두께를 절반으로 줄이면 시간은 두 배가 되지만 곡면의 계단 자국이 매끄러워집니다.</p>
      <p>적층에는 공구가 필요 없으므로 부품마다 달라도 됩니다. 시제품, 한 개짜리, 깎거나 성형할 수 없는 복잡한 내부 모양에 이상적입니다. 부품당 느리고, 층 때문에 층을 가로지르는 방향으로 약하며, 마감은 절삭이나 성형보다 거칩니다.</p>`,
    cam: { target: [ST.additive, 3.2, 0], az: 24, el: 18, dist: 38 }, lit: 'printed', look: {}, scene: 'additive',
    fig: "층층이 출력된 부품",
  },
  {
    kicker: "A4.1 · IB 디자인 기술 HL", title: "주조와 성형", sub: "액체 재료를 굳혀 모양 만들기",
    body: `
      <p class="lede"><b>성형</b> 가공은 재료를 덜어 내지 않고 모양을 만듭니다. 재료를 녹여 금형에서 굳히거나, 부드럽게 만들어 눌러 붙이거나 불거나 끌어당겨 모양을 잡습니다.</p>
      ${tbl(['process', 'how', 'examples'], M.PROCESSES.slice(0, 4).map(([n, h, e]) => [`<b>${n}</b>`, h, e]))}
      <p>그림은 <b>사출 성형</b> 한 주기를 보여 줍니다. 금형이 닫히고, 스크루가 녹은 플라스틱을 밀어 넣고, 부품이 식어 굳고, 금형이 열리면 핀이 부품을 밀어냅니다. 주기 ${I.cycle} s에 캐비티가 ${I.cavities}개인 금형이면 생산량은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\frac{3600\ \text{s}}{${I.cycle}\ \text{s}}\times${I.cavities} = ${k(I.perHour)}\ \text{parts an hour}`)}</div>
      <p>강철 금형은 정밀하지만 비싸서(수천에서 수십만 달러) 사출 성형은 대량일 때만 수지가 맞습니다. 그다음부터는 부품이 싸고, 정확하며, 금형에서 바로 마감되고, 클립이나 보스 같은 특징을 따로 조립할 필요가 없습니다.</p>`,
    cam: { target: [ST.molding - 3, 3, 0], az: 14, el: 12, dist: 50 }, lit: 'melt', look: {}, scene: 'molding',
    fig: "사출 성형 주기",
  },
  {
    kicker: "A4.1 · IB 디자인 기술 HL", title: "진공 성형과 압출", sub: "판재와 형재",
    body: `
      ${tbl(['process', 'how', 'examples'], M.PROCESSES.slice(4).map(([n, h, e]) => [`<b>${n}</b>`, h, e]))}
      <p><b>진공 성형</b>: 열가소성 시트(HIPS, PETG, 아크릴)를 고정하고 부드러워질 때까지 가열한 다음 <b>형</b>이 그 안으로 올라오며, 아래쪽 공기를 빨아내 시트가 형 위에 팽팽하게 붙습니다. 부품을 떼어 낼 수 있도록 형에는 <b>구배</b>(비스듬한 옆면)와 둥근 모서리가 필요하고, 깊은 모양은 시트를 얇게 만듭니다. 틀이 싸서(나무나 MDF도 가능) 트레이, 포장, 덮개의 소량 생산에 알맞습니다.</p>
      <p><b>압출</b>은 재료를 모양 있는 <b>다이</b>에 밀어 넣어, 치약을 짜내듯 길이 내내 단면이 같은 긴 부품을 만듭니다. 플라스틱 관, 창틀, 알루미늄 형재, 고무 패킹은 압출한 뒤 길이에 맞춰 자릅니다. 연속적이어서 분당 ${M.EXT.speed} m이면 한 라인이 시간당 ${M.EXT.perHour} m를 만듭니다.</p>
      <p><b>굽힘</b>과 <b>프레스</b>도 시트를 성형하며, 열 없이 하기도 하고(금속) 열을 쓰기도 합니다(아크릴의 라인 벤딩).</p>`,
    cam: { target: [ST.vacuum - 0.5, 3, 0], az: 18, el: 14, dist: 52 }, lit: 'sheet', look: {}, scene: 'vacuum',
    fig: "진공 성형과 압출",
  },
  {
    kicker: "A4.1 · IB 디자인 기술 HL", title: "접합", sub: "영구 접합과 임시 접합",
    body: `
      ${tbl(['method', 'type', 'notes'], M.JOINS.map(([n, t, d]) => [`<b>${n}</b>`, t, d]))}
      <p><b>영구</b> 접합은 손상 없이 분해할 수 없고, <b>임시</b> 접합은 유지보수, 업그레이드, 제품 수명이 끝났을 때의 재활용을 위해 분해할 수 있습니다. 그래서 설계자들은 접착제보다 나사와 클립을 점점 더 많이 고릅니다.</p>
      <p>접착 이음은 접착제가 넓은 면적에서 <b>전단</b>으로 작용하도록 설계합니다. ${G.w} × ${G.l} mm가 겹치고 전단에서 약 ${G.tau} MPa를 견디는 에폭시를 쓴 겹치기 이음은 다음 힘을 버팁니다.</p>
      <div class="eq">${tex(String.raw`F = \tau A = ${G.tau}\ \text{N/mm}^2\times(${G.w}\times${G.l})\ \text{mm}^2 = ${k(G.F)}\ \text{N}`)}</div>
      <p>겹치는 면적을 두 배로 하면 힘도 두 배가 됩니다. 접착제는 <b>박리</b>에 약하므로 이음은 박리를 피하는 모양으로 만듭니다.</p>`,
    cam: { target: [ST.joining, 2.4, 0], az: 16, el: 18, dist: 50 }, lit: 'glue', look: {}, scene: 'joining',
    fig: "리벳, 볼트, 접착 접합",
  },
  {
    kicker: "A4.1 · IB 디자인 기술 HL", title: "CNC와 CAD/CAM", sub: "모델에서 기계로",
    body: `
      <p class="lede"><b>CAD</b>(컴퓨터 지원 설계)는 부품을 모델링합니다. <b>CAM</b>(컴퓨터 지원 제조) 소프트웨어는 모델을 <b>공구 경로</b>로 바꾸고 이를 <b>G 코드</b>, 곧 <b>CNC</b>(컴퓨터 수치 제어) 기계가 따르는 번호 붙은 이동으로 씁니다. 라우터, 밀링 머신, 선반, 레이저 절단기, 3D 프린터가 CNC 기계입니다.</p>
      <p><code>G01 X200 Y0 Z−2 F${C.feed}</code> 같은 줄은 이런 뜻입니다. X = 200, Y = 0 mm로 직선 이동하고, 깊이는 2 mm, 이송 속도는 분당 ${C.feed} mm입니다.</p>
      <p>그림은 ${C.w} × ${C.h} mm 직사각형을 깊이 ${C.depth} mm까지 ${C.step} mm씩 나눠서 라우팅합니다. 한 번 지날 때마다 둘레 ${C.per} mm를 이동합니다.</p>
      <div class="eq">${tex(String.raw`t = \frac{${C.depth}}{${C.step}}\times\frac{${C.per}\ \text{mm}}{${C.feed}\ \text{mm/min}} = ${C.passes}\times${f(C.per / C.feed, 1)} = ${f(C.time, 1)}\ \text{min}`)}</div>
      <p>CNC는 정확하고 <b>반복 가능</b>합니다. 백 번째 부품이 첫 번째와 같습니다. 프로그램을 고쳐서 다시 쓸 수 있고, 한 명이 기계 여러 대를 돌릴 수 있으며, 복잡한 모양에 별도의 기술이 필요하지 않습니다. 기계가 비싸고 준비와 프로그래밍에 시간이 들기 때문에, 단순한 부품의 아주 짧은 생산은 여전히 손으로 하기도 합니다.</p>`,
    cam: { target: [ST.cnc, 1.6, 0], az: 18, el: 40, dist: 40 }, lit: 'groove', look: {}, scene: 'cnc',
    fig: "여러 번 나누어 깎는 CNC 라우터",
  },
  {
    kicker: "B4.1 · IB 디자인 기술 HL", title: "생산 규모", sub: "단품, 배치, 대량, 연속",
    body: `
      ${tbl(['scale', "정의", 'examples'], M.SCALES.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>규모가 커질수록 공구, 기계, 준비 작업의 고정비를 더 많은 제품이 나누어 지므로 제품 하나당 비용은 내려갑니다. 하지만 시스템은 덜 유연해집니다.</p>
      <ul>
        <li><b>개별 생산</b>: 숙련 노동, 범용 공구, 높은 개당 비용, 고객이 원하는 그대로.</li>
        <li><b>배치 생산</b>: 지그, 템플릿, 금형이 묶음마다 작업을 빠르게 하며, 묶음 사이에 라인을 다시 설정하느라 가동이 멈추는 비용이 듭니다.</li>
        <li><b>대량 생산</b>: 전용 기계, 생산 라인, 반숙련 또는 자동화된 작업. 막대한 투자, 아주 낮은 개당 비용.</li>
        <li><b>연속 생산</b>: 용광로나 제지 기계는 멈췄다 다시 켜는 비용이 매우 크므로 공장이 멈추지 않고 돌아갑니다.</li>
      </ul>`,
    cam: { target: [ST.scales - 1, 3.6, 0], az: 0, el: 12, dist: 54 }, lit: 's_mass', look: {}, scene: 'scales',
    fig: "네 가지 생산 규모",
  },
  {
    kicker: "B4.1 · IB 디자인 기술 HL", title: "비용과 생산량", sub: "손익 분기 그래프",
    body: `
      <p class="lede">모든 공정에는 한 번 내는 <b>고정비</b>(공구, 준비)와 부품마다 내는 <b>변동비</b>(재료, 기계 시간, 노동)가 있습니다. 부품당 비용은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\text{cost per part} = \frac{\text{fixed cost}}{n} + \text{variable cost}`)}</div>
      <p>플라스틱 하우징을 예로 듭니다(가상의 수치). <b>3D 프린팅</b>: 준비에 약 $${Co.fdm[0]}, 부품당 $${Co.fdm[1]}. <b>사출 성형</b>: $${k(Co.inj[0])}짜리 금형에 부품당 $${f(Co.inj[1], 2)}. 부품 100개에서는 총비용이 $${f(M.perUnit(Co.fdm, 100), 2)}와 $${f(M.perUnit(Co.inj, 100), 2)}씩이고, 5,000개에서는 $${f(M.perUnit(Co.fdm, 5000), 2)}와 $${f(M.perUnit(Co.inj, 5000), 2)}입니다. 총비용이 같아지는 지점이 손익분기입니다.</p>
      <div class="eq">${tex(String.raw`${Co.fdm[0]} + ${Co.fdm[1]}n = ${Co.inj[0]} + ${Co.inj[1]}n \;\Rightarrow\; n = \frac{${Co.inj[0]} - ${Co.fdm[0]}}{${Co.fdm[1]} - ${Co.inj[1]}} \approx ${k(Co.n)}`)}</div>
      <p>부품당 약 $${f(Co.c, 2)}입니다. 약 ${k(Co.n)}개보다 적으면 프린팅이 싸고, 그보다 많으면 성형이 이기며, 금형 비용이 더 널리 나뉠수록 더 싸집니다. 그래서 시제품과 소량은 프린팅하거나 절삭 가공하고, 대량 생산 부품은 성형합니다.</p>`,
    cam: { target: [ST.breakeven, 4.6, 0], az: 0, el: 4, dist: 52 }, lit: 'beven', look: {}, scene: 'breakeven',
    fig: "생산량에 따른 부품당 비용",
  },
  {
    kicker: "B4.1 · IB 디자인 기술 HL", title: "린, JIT, 자동화", sub: "생산을 효율적으로 만들기",
    body: `
      <p class="lede">도요타 생산 방식에서 나온 <b>린 생산</b>은 가치를 더하지 않으면서 비용만 늘리는 모든 것을 없앱니다. 일곱 가지 낭비가 있습니다. ${M.WASTES.join(', ')}.</p>
      <p><b>적시 생산</b>(JIT)은 부품을 창고가 아니라 필요한 때에 맞춰 공급합니다. 재고에 묶이는 돈이 적고 불량이 곧바로 드러나지만, 납품이 늦으면 라인이 멈춥니다. <b>간반</b> 카드는 부품이 더 필요하다는 신호를 줍니다. <b>택트 타임</b>은 수요에 맞춰 라인의 속도를 정합니다.</p>
      <div class="eq">${tex(String.raw`\text{takt} = \frac{\text{time available}}{\text{units needed}} = \frac{${Tk.shift}\times3600\ \text{s}}{${Tk.demand}} = ${r0(Tk.t)}\ \text{s per unit}`)}</div>
      <p><b>자동화</b>는 반복적이거나, 정밀하거나, 무겁거나, 위험한 일에 기계와 <b>로봇</b>을 씁니다. 자동차 차체 용접, 도장, 팔레타이징이 그 예입니다. 로봇은 하루 종일 일정한 품질로 일하지만 사서 프로그래밍하는 데 비용이 많이 들고 일부 일자리를 대체합니다. <b>코봇</b>은 사람 옆에서 안전하게 일합니다. 그림에서 로봇은 필요한 때에 맞춰 부품을 하나씩 가져다주는 컨베이어에서 부품을 집어 팔레트에 놓습니다.</p>`,
    cam: { target: [ST.lean + 2.4, 2.4, -1.4], az: 30, el: 20, dist: 44 }, lit: 'robot', look: {}, scene: 'lean',
    fig: "물건을 집어서 놓는 로봇",
  },
  {
    kicker: "C4.1 · IB 디자인 기술 HL", title: "제조를 위한 설계", sub: "부품은 줄이고 조립은 쉽게",
    body: `
      <p class="lede"><b>제조를 위한 설계</b>(DfM)는 제품을 만들기 쉽고 싸게 모양을 잡고, <b>조립을 위한 설계</b>(DfA)는 빨리 조립하도록 모양을 잡습니다. 제품 비용의 대부분은 설계 단계의 결정으로 정해집니다.</p>
      <ul>
        <li><b>부품 수 줄이기</b>: 부품을 합칩니다. 나사를 더하는 대신 클립을 성형합니다.</li>
        <li><b>공정에 맞춘 설계</b>: 성형에는 구배와 고른 벽 두께, 드릴링에는 표준 구멍 크기, 선택한 공정으로 만들 수 있는 모양.</li>
        <li><b>재료에 맞춘 설계</b>: 표준 소재 크기, 더 적은 종류의 재료. 재활용도 쉬워집니다.</li>
        <li><b>조립에 맞춘 설계</b>: 대칭이거나 분명하게 홈이 있어 한 방향으로만 맞는 부품, 스스로 위치가 잡히는 특징, 한 방향(위에서 아래로)으로의 조립.</li>
      </ul>
      <p>그림의 케이스(시간은 일반적인 추정치)는 부품이 ${D.nBefore}개이고 조립에 ${D.tBefore} s가 걸렸습니다. 성형한 스냅 후크로 재설계하면 ${D.nAfter}개가 되고 ${D.tAfter} s가 걸립니다. 연간 ${k(D.units)}개를 만들면 절약되는 시간은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\frac{(${D.tBefore} - ${D.tAfter})\ \text{s}\times${k(D.units)}}{3600} = ${k(D.hours)}\ \text{h} \approx \$${k(D.saving)}\ \text{at}\ \$${D.rate}/\text{h}`)}</div>
      <p>스냅 결합은 더 복잡한 금형이 필요하지만 그 비용은 한 번만 냅니다. 분해를 위한 설계는 반대 질문도 던집니다. 수리와 재활용을 위해 분해할 수 있는가?</p>`,
    cam: { target: [ST.dfm, 1.2, 0], az: 16, el: 18, dist: 50 }, lit: 'after', look: {}, scene: 'dfm',
    fig: "여덟 개의 부품을 두 개로 다시 설계함",
  },
];

export const PLATES = {
  lathe: { text: "선반: 척이 가공물을 잡고 돌립니다.", facts: () => [['speed', `${Tn.n} rpm`], ["절삭 속도", `${r0(Tn.v)} m/min`]] },
  bar: { text: `지름 ${Tn.D0} mm 알루미늄 봉.`, facts: s => [['turned', `${Tn.L} mm의 ${r0(100 * M.cutAt(M.U(s, 'wasting')))}%`]] },
  tool: { text: "절삭 공구가 돌아가는 봉을 따라 이송됩니다.", facts: () => [["절삭 깊이", `${(Tn.D0 - Tn.D1) / 2} mm`]] },
  swarf: { text: "절삭 부스러기: 칩 모양으로 깎여 나간 재료. 제거 가공의 낭비.", facts: () => [['removed', `${k(Tn.Vcut)} mm³`], ['share', `${r0(Tn.frac * 100)}%`]] },
  printer: { text: "FDM 3D 프린터.", facts: () => [['layer', `${P.layer} mm`]] },
  nozzle: { text: "프린트 헤드가 층마다 윤곽을 그립니다.", facts: s => [['layer', `${r0(P.layers * M.printAt(M.U(s, 'additive')))} of ${P.layers}`]] },
  printed: { text: "층층이 쌓아 만든 부품.", facts: s => [['height', `${f(P.h * M.printAt(M.U(s, 'additive')), 1)} mm`], ["출력 시간", `${f(P.time, 1)} h`]] },
  barrel: { text: "가열된 배럴과 스크루: 녹이고 사출합니다.", facts: () => [] },
  mold: { text: "강철 금형: 두 개의 반쪽.", facts: s => [['stage', M.stageAt(M.U(s, 'molding'))]] },
  melt: { text: "성형품: 캐비티 안에서 굳은 녹은 플라스틱.", facts: () => [['cycle', `${I.cycle} s`], ["시간당 부품 수", k(I.perHour)]] },
  ejector: { text: "이젝터 핀이 부품을 밀어냅니다.", facts: () => [] },
  former: { text: "구배가 있는 성형틀.", facts: () => [] },
  sheet: { text: "열가소성 시트: 가열한 뒤 진공으로 형 위에 끌어당깁니다.", facts: () => [] },
  heater: { text: "히터.", facts: () => [] },
  extrusion: { text: "압출한 U자형 채널: 길이 내내 같은 단면.", facts: () => [['speed', `${M.EXT.speed} m/min`], ["한 시간", `${M.EXT.perHour} m`]] },
  rivet: { text: "리벳: 영구 접합.", facts: () => [] },
  bolt: { text: "너트와 볼트: 임시 접합.", facts: () => [] },
  glue: { text: "접착한 겹치기 접합, 전단을 받는 상태.", facts: () => [['area', `${f(G.A, 1)} mm²`], ['strength', `${k(G.F)} N`]] },
  stock: { text: "작업대에 고정된 소재.", facts: () => [] },
  groove: { text: "여러 번 나누어 깊어지는 절삭.", facts: s => [['pass', `${Math.min(Math.floor(M.U(s, 'cnc') / 0.9 * C.passes), C.passes - 1) + 1} of ${C.passes}`], ['time', `${f(C.time, 1)} min`]] },
  spindle: { text: "G 코드로 움직이는 스핀들과 커터.", facts: () => [['feed', `${C.feed} mm/min`]] },
  ...Object.fromEntries(M.SCALES.map(([n, d, e]) => [`s_${n}`, { text: `${cap(n)} 생산: ${d}.`, facts: () => [['examples', e]] }])),
  c_fdm: { text: "3D 프린팅: 고정비는 낮고 부품당 비용은 높습니다.", facts: s => { const n = M.nAt(M.U(s, 'breakeven')); return [['parts', k(n)], ['each', `$${f(M.perUnit(Co.fdm, n), 2)}`]]; } },
  c_inj: { text: "사출 성형: 고정비는 높고 부품당 비용은 낮습니다.", facts: s => { const n = M.nAt(M.U(s, 'breakeven')); return [['parts', k(n)], ['each', `$${f(M.perUnit(Co.inj, n), 2)}`]]; } },
  beven: { text: "손익분기: 부품당 비용이 같아집니다.", facts: () => [['parts', k(Co.n)], ['each', `$${f(Co.c, 2)}`]] },
  volume: { text: "검토 중인 생산량.", facts: s => [['parts', k(M.nAt(M.U(s, 'breakeven')))]] },
  robot: { text: "산업용 로봇 팔.", facts: () => [['takt', `${r0(Tk.t)} s`]] },
  conveyor: { text: "부품을 필요한 때에 맞춰 공급하는 컨베이어.", facts: () => [] },
  pallet: { text: "로봇이 싣는 팔레트.", facts: () => [] },
  before: { text: "원래의 케이스.", facts: () => D.before.map(([n, c, s]) => [`${c} × ${n}`, `${c * s} s`]) },
  after: { text: "조립을 위해 재설계: 베이스에 스냅 후크를 성형함.", facts: () => [...D.after.map(([n, c, s]) => [`${c} × ${n}`, `${c * s} s`]), ["1년 절약", `${k(D.hours)} h`]] },
};
