// Unit 10 of AP Art History: global contemporary art, 1980 CE to the present, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n0 = n => n.toLocaleString('en-US');
startBook({
  no: 10, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': return `${Math.floor(M.mapYear(u))}
각 작품은 작가의 출생지에`;
      case 'horn': return `패널 ${M.HORN.panels}장, ${M.HORN.in[0]} × ${M.HORN.in[1]} in
아크릴과 오일스틱`;
      case 'andro': return `${M.ANDRO.in.join(' × ')} in
삼베, 수지, 나무`;
      case 'louvre': return `${M.LOUVRE.in[0]} × ${M.LOUVRE.in[1]} in
퀼트 ${M.LOUVRE.quilts}점 중 1번`;
      case 'paik': return `수상기 약 ${M.PAIK.tvs}대
네온 약 ${M.PAIK.neonFt} ft`;
      case 'stadia': return `${M.STADIA.in[0]} × ${M.STADIA.in[1]} in
먹과 아크릴`;
      case 'wall': return `이름 수 ${M.namesYear(u)}
${M.VVM.from} → ${M.VVM.to}, 꼭짓점에서 꼭짓점까지`;
      case 'trees': return "종이에 먹\n젖은 위에 젖은 붓질";
      case 'book': return `만들어 낸 글자 약 ${n0(M.BOOK.chars)}자
읽을 수 있는 것은 없음`;
      case 'sherman': return `${M.SHERMAN.cm[0]} × ${M.SHERMAN.cm[1]} cm
역사 초상 연작, ${M.SHERMAN.series.join('–')}`;
      case 'earth': return `패널 ${M.EARTH.panels}장
${M.EARTH.sold}년 판매: A$${M.EARTH.price}`;
      case 'bilbao': return `${M.BILBAO.opened}년 개관
티타늄 판 약 ${M.BILBAO.sheets.toLocaleString('en-US')}장`;
      case 'pure': return `악사 ${M.PURE.musicians}명
유리에 사진`;
      case 'darky': return `약 ${M.DARKY.ft[0]} × ${M.DARKY.ft[1]} ft
오려 낸 종이와 투사`;
      case 'shib': return `길이 ${M.SHIB.m} m
${M.fillU(u) > 0.5 ? "메워짐: 흉터가 남는다" : 'open'}`;
      case 'maxxi': return `약 ${n0(M.MAXXI.m2)} m²
스털링상 ${M.MAXXI.prize}`;
      case 'seeds': return `씨앗 ${M.SEEDS.n / 1e6}백만 개
제작자 ${n0(M.SEEDS.artisans)}명 이상`;
      case 'panther': return `${M.PANTHER.in.join(' × ')} in
${M.PANTHER.edition}점 한정판`;
      case 'trade': return "콜럼버스 오백 주년\n유채와 콜라주";
      case 'neshat': return "사진 위에 먹\n오른쪽에서 왼쪽으로 쓴 글";
      case 'barber': return "하트퍼드의 이발소\n화면: 우는 남자들";
      case 'pisupo': return "콘비프 통조림\n실물 크기";
      case 'wolf': return `${M.WOLF.cm[0]} × ${M.WOLF.cm[1]} cm
먹과 흑연`;
      case 'swing': return `프라고나르를 따라, ${M.SWING.fragonard}
네덜란드 왁스 프린트 면직물`;
      case 'cloth': return `${M.ANATSUI.size}
알루미늄과 구리선`;
      case 'mantra': return "마일라 위의 콜라주\n잡지 오려 낸 것과 물감";
      case 'gates': return `문 ${n0(M.GATES.n)}개, ${M.GATES.miles}마일
${M.GATES.days}일, 2005`;
      case 'crossing': return u > 0.5 && u < 0.97 ? "두 번째 면: 불" : "첫 번째 면: 물";
    }
    return '';
  },
});
