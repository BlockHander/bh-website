// Shared by the Premium pages: the Supabase client, the caller's status, function calls, and the top bar.
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config.js';
import { FREE_CHAPTERS } from './free.js';

// Object.groupBy is Chrome 117 / Safari 17.4: the practice and exam pages group with it, so older browsers get this copy
Object.groupBy ??= (items, key) => { const out = Object.create(null); let i = 0; for (const x of items) (out[key(x, i++)] ??= []).push(x); return out; };
export const sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export const CHAPTERS = { kinematics: "운동학", newton: "뉴턴의 운동 법칙", circular: "원운동", energy: "일과 에너지",
  momentum: "운동량", oscillations: "진동", rotation: "회전", fluids: "유체", electrostatics: "정전기학",
  gauss: "가우스 법칙", potential: "전위", capacitors: "축전기", circuits: "회로",
  magnetism: "자기장", induction: "유도",
  thermo: "열역학", optics: "기하 광학", waves: "파동, 소리, 물리 광학", modern: "현대 물리학",
  limits: "극한과 연속", derivatives: "도함수", composite: "합성함수, 음함수, 역함수",
  rates: "상황 속의 도함수", extrema: "함수의 분석", integrals: "적분과 누적",
  diffeq: "미분방정식", applications: "적분의 응용", parametric: "매개변수, 극좌표, 벡터 함수",
  series: "무한급수",
  polyrational: "다항함수와 유리함수", explog: "지수함수와 로그함수",
  trigpolar: "삼각함수와 극좌표 함수", vectors: "매개변수, 벡터, 행렬",
  rigidmotion: "변환과 합동", geoproof: "증명과 작도", similarity: "닮음, 직각삼각형, 삼각비",
  circlegeo: "원", coordgeo: "좌표기하", solidgeo: "측정, 입체도형, 모델링",
  biochem: "생명의 화학", cells: "세포의 구조와 기능", energetics: "세포 에너지론",
  signaling: "세포 신호 전달과 세포 주기", heredity: "유전", genes: "유전자 발현과 조절",
  evolution: "자연선택", ecology: "생태학",
  atoms: "원자 구조와 성질", bonding: "화합물의 구조와 성질", substances: "물질과 혼합물의 성질",
  reactions: "화학 반응", kinetics: "반응 속도론", thermochem: "열화학", equilibrium: "평형",
  acids: "산과 염기", electrochem: "열역학과 전기화학",
  onevar: "일변량 데이터 탐구", twovar: "이변량 데이터 탐구", collecting: "데이터 수집",
  probability: "확률과 확률변수", sampling: "표본분포", proportions: "비율에 대한 추론",
  means: "평균에 대한 추론", chisquare: "카이제곱 검정", slopes: "기울기에 대한 추론",
  contact: "접촉과 정복", colonial: "식민지 시대의 아메리카", revolution: "혁명과 헌법", republic: "초기 공화국",
  civilwar: "남북 전쟁과 재건", gilded: "도금 시대", worldwars: "제국, 전쟁, 대공황", coldwar: "냉전과 민권",
  present: "보수주의와 세계화 시대",
  tapestry: "하나로 이어진 세계", networks: "교역망", landempires: "육상 제국", transoceanic: "해상 교류의 확대",
  revolutions: "혁명의 시대", imperialism: "산업화의 결과", globalconflict: "세계적 갈등",
  decolonization: "냉전과 탈식민화", globalization: "세계화",
  scarcity: "기본 경제 개념", indicators: "경제 지표와 경기 순환", adas: "국민소득과 물가 결정",
  money: "금융 부문", stabilization: "안정화 정책의 장기적 결과", trade: "개방경제: 국제 무역과 금융",
  choice: "기본 경제 개념", markets: "수요와 공급", production: "생산, 비용, 완전경쟁",
  imperfect: "불완전경쟁", factors: "생산요소 시장", failure: "시장 실패와 정부의 역할",
  foundations: "미국 민주주의의 기초", branches: "정부 기관 간의 상호작용", liberties: "시민의 자유와 시민권",
  ideologies: "미국의 정치 이념과 신념", participation: "정치 참여",
  objects: "객체와 메서드 사용", selection: "선택과 반복", classes: "클래스 만들기", collections: "데이터 컬렉션",
  creative: "창의적 개발", data: "데이터", algorithms: "알고리즘과 프로그래밍", systems: "컴퓨터 시스템과 네트워크",
  impact: "컴퓨팅의 영향",
  cyberintro: "보안 입문", spaces: "공간 보안", netsec: "네트워크 보안", devicesec: "기기 보안",
  appsec: "애플리케이션과 데이터 보안",
  ecosystems: "살아 있는 세계: 생태계", biodiversity: "살아 있는 세계: 생물 다양성", populations: "개체군",
  earthsystems: "지구 시스템과 자원", landwater: "토지와 물 이용", energyres: "에너지 자원과 소비",
  airpollution: "대기 오염", pollution: "수질 및 토양 오염", globalchange: "지구 변화",
  biopsych: "행동의 생물학적 기초", cognition: "인지", development: "발달과 학습",
  social: "사회심리학과 성격", health: "정신 건강과 신체 건강",
  notation: "음악의 기초 I", intervals: "음악의 기초 II", chords: "3화음과 7화음",
  voiceleading: "화음 기능, 종지, 악구", progressions: "화음 진행", embellishments: "장식음과 동기",
  tonicization: "부차 기능", modes: "선법과 형식",
  elements3d: "3-D 디자인의 요소", principles3d: "3-D 디자인의 원리", materials3d: "재료와 제작 과정",
  inquiry3d: "탐구와 조사", sustained3d: "The Sustained Investigation", selected3d: "Selected Works와 작품 제시",
  msmatter: "원자와 분자", msreactions: "화학 반응", msforces: "힘과 운동", msfields: "떨어져서 작용하는 힘",
  msenergy: "에너지", mswaves: "파동과 정보",
  forces35s: "힘과 자석", life35s: "생활사와 형질", weather35s: "날씨와 기후", energy35s: "에너지",
  waves35s: "파동과 정보", senses35s: "신체 구조와 감각", surface35s: "변화하는 지구 표면",
  matter35s: "물질과 그 변화", foodweb35s: "먹이 그물과 물질 순환", spheres35s: "지구의 권역과 물",
  sky35s: "태양, 별, 중력, 그림자",
  mult35: "곱셈과 나눗셈", place35: "자릿값과 사칙연산", frac35: "분수",
  measure35: "측정과 자료", shapes35: "기하",
  maps35h: "지도와 다섯 가지 주제", regions35h: "미국의 지역", nations35h: "북아메리카의 원주민 국가",
  colonies35h: "탐험과 13개 식민지", revolution35h: "미국 독립 혁명", government35h: "헌법과 우리 정부",
  economics35h: "경제", growth35h: "성장하는 나라",
  words35e: "낱말 공부", stories35e: "이야기 읽기", poetry35e: "시, 극, 비유적 표현", info35e: "정보 글 읽기",
  opinion35e: "의견 쓰기", writing35e: "정보 글과 이야기 글 쓰기", grammar35e: "문법과 쓰기 규칙", research35e: "조사하고 발표하기",
  incomepf: "소득 얻기", spendingpf: "지출", savingpf: "저축", investingpf: "투자", creditpf: "신용 관리", riskpf: "위험 관리하기",
  space: "벡터와 공간", spacecurves: "공간 곡선", partials: "편도함수", gradient: "기울기와 최적화",
  multiple: "다중적분", fields: "벡터장과 선적분", flux: "선속, 스토크스, 발산",
  mscells: "세포", msbody: "몸의 기관계", lifeenergy: "생물 속의 물질과 에너지", msecosystems: "생태계",
  msheredity: "유전과 생식", msevolution: "진화",
  crystals: "원자와 결정", imperfections: "결함과 확산", mechprops: "기계적 성질",
  matfailure: "강화와 파괴", phasediagrams: "상평형도", ceramicspolymers: "세라믹, 고분자, 복합재료",
  relativity: "시간과 길이", spacetime: "시공간", relenergy: "상대론적 에너지", lightquanta: "입자로서의 빛",
  atommodels: "원자", nuclei: "원자핵", particles: "입자와 우주",
  prehistory: "세계의 선사 시대", mediterranean: "고대 지중해", earlyeurope: "초기 유럽과 식민지 아메리카",
  latereurope: "후기 유럽과 아메리카", indigenous: "원주민 아메리카", africa: "아프리카", westasia: "서아시아와 중앙아시아",
  asia: "남아시아, 동아시아, 동남아시아", pacific: "태평양", globalcontemporary: "세계 동시대 미술",
  ecvariables: "회로 변수와 소자", eckirchhoff: "키르히호프 법칙", ecanalysis: "노드 해석과 메시 해석", ectheorems: "회로 정리", ecopamps: "연산 증폭기", ecfirstorder: "일차 회로", ecsecondorder: "이차 회로", ecphasors: "정현파와 페이저", ecfilters: "주파수 응답",
  origins: "아프리카 디아스포라의 기원", enslavement: "자유, 노예 제도, 저항", practicefreedom: "자유의 실천", movements: "운동과 논쟁",
  medievallit: "La época medieval", renaclit: "El siglo XVI", barrocolit: "El siglo XVII", romantlit: "La literatura romántica, realista y naturalista",
  modernlit: "La Generación del 98 y el Modernismo", vanglit: "Teatro y poesía del siglo XX", boomlit: "El Boom latinoamericano", contemplit: "Escritores contemporáneos de Estados Unidos y España",
  familieses: "가족과 공동체", culturees: "언어와 문화", artes: "예술과 창의성", sciencees: "과학과 기술", lifees: "현대 생활", globales: "글로벌 맥락",
  familiesfr: "가족과 공동체", culturefr: "언어와 문화", artfr: "예술과 창의성", sciencefr: "과학과 기술", lifefr: "현대 생활", globalfr: "글로벌 맥락",
  familiesit: "가족과 공동체", cultureit: "언어와 문화", artit: "예술과 창의성", scienceit: "과학과 기술", lifeit: "현대 생활", globalit: "글로벌 맥락",
  familiesde: "가족과 공동체", culturede: "언어와 문화", artde: "예술과 창의성", sciencede: "과학과 기술", lifede: "현대 생활", globalde: "글로벌 맥락",
  familiesja: "가족과 공동체", cultureja: "언어와 문화", artja: "예술과 창의성", scienceja: "과학과 기술", lifeja: "현대 생활", globalja: "글로벌 맥락",
  familieszh: "가족과 공동체", culturezh: "언어와 문화", artzh: "예술과 창의성", sciencezh: "과학과 기술", lifezh: "현대 생활", globalzh: "글로벌 맥락",
  aminoacids: "아미노산과 단백질", binding: "단백질의 기능: 산소와 결합하기", enzymekinetics: "효소", glycolysis: "해당과정과 포도당 신생합성",
  citriccycle: "시트르산 회로", oxphos: "산화적 인산화",
  humansmsw: "초기 인류와 농업 혁명", mesomsw: "메소포타미아", egyptmsw: "고대 이집트와 쿠시", israelmsw: "고대 이스라엘과 유대교", indiamsw: "고대 인도", chinamsw: "고대 중국",
  greecemsw: "고대 그리스", romemsw: "고대 로마", empiresmsw: "이슬람, 아프리카, 아메리카", chinamedmsw: "중세 중국과 몽골", medievalmsw: "중세 유럽과 일본", renaissmsw: "르네상스, 종교 개혁, 탐험", enlightenmsw: "과학 혁명과 계몽주의",
  coloniesmsu: "열세 식민지", roadmsu: "혁명으로 가는 길", revolutionmsu: "미국 독립 혁명", constitutionmsu: "헌법", rightsmsu: "권리 장전과 시민권", republicmsu: "초기 공화국", westmsu: "서부 팽창과 개혁", sectionmsu: "지역주의와 노예제", civilwarmsu: "남북 전쟁", reconmsu: "재건",
  msskies: "태양, 지구, 달", mssolar: "중력과 태양계", msrocks: "암석, 화석, 지질 시대", msplates: "판 구조와 지표",
  msweather: "물, 날씨, 기후", mshumans: "지구와 인간 활동",
  plot68e: "사건 전개, 갈등, 인물", theme68e: "주제와 관점", poetry68e: "시와 비유적 표현",
  info68e: "정보 글 읽기", evalarg68e: "논증 평가하기", writearg68e: "논증하는 글 쓰기",
  writing68e: "정보 글과 이야기 글 쓰기", grammar68e: "문법과 문장", vocab68e: "어휘",
  asymptotics: "알고리즘 분석", linkedlists: "리스트, 스택, 큐", hashtables: "해시 테이블", searchtrees: "트리와 힙",
  sortalgos: "정렬", graphalgos: "그래프 알고리즘", algodesign: "알고리즘 설계",
  panumber: "유리수, 거듭제곱, 제곱근", paratio: "비, 비율, 백분율", paexpr: "식, 방정식, 부등식",
  paline: "선형 관계와 함수", pashape: "기하", padata: "통계와 확률",
  countingprob: "표본공간과 경우의 수", conditionalprob: "조건부확률", discreteprob: "이산확률변수",
  continuousprob: "연속확률변수", jointprob: "결합분포", limitsprob: "부등식과 극한 정리",
  stellar: "태양과 별", cosmos: "빅뱅", gravorbits: "궤도와 중력", deeptime: "지구의 역사",
  platemotion: "지구 내부와 판 구조", earthcycles: "물, 암석, 되먹임", climatesystem: "기후와 탄소 순환", earthhumans: "지구와 인간 활동",
  defirst: "1계 방정식", denonlinear: "비선형 연립방정식", desystems: "선형 연립방정식", delaplace: "라플라스 변환", deforced: "강제 진동", desecond: "2계 선형 방정식", demodels: "자율 방정식과 모형",
  fluidprops: "유체의 성질", fluidstatics: "압력과 유체 정역학", fluidforces: "면에 작용하는 힘과 부력",
  fluidflow: "유동장과 베르누이", fluidcv: "검사체적", fluidpipes: "차원 분석과 관 유동",
  particlemotion: "질점의 운동학", particleforces: "힘과 가속도", workenergy: "일과 에너지", impulse: "충격량과 운동량",
  rigidkinematics: "강체의 평면 운동학", rigidforces: "강체의 평면 운동역학",
  elements2d: "2차원 디자인의 요소", principles2d: "2차원 디자인의 원리", color2d: "색", composition2d: "구도와 공간", typeimage2d: "글자와 이미지", inquiry2d: "Sustained Investigation", presenting2d: "Selected Works와 발표",
  marksdraw: 'Mark-making', linedraw: "직선", surfacedraw: "표면", spacedraw: "공간", lightdraw: "빛과 그림자",
  tdsystems: "계와 물성", tdpure: "순수 물질", tdfirstlaw: "에너지와 열역학 제1법칙", tdcontrol: "검사체적", tdsecondlaw: "제2법칙", tdentropy: "엔트로피", tdcycles: "동력 사이클과 냉동 사이클",
  compositiondraw: "구도", inquirydraw: "Sustained Investigation", selecteddraw: "Selected Works",
  character: "성품", setting: "배경", structure: "줄거리와 구조", narration: "서술", figurative: "비유적 표현", litargument: "문학적 논증",
  latprose: "라틴어 산문 읽기", vesuvius: "플리니우스: 베수비오 화산 폭발", plinyletters: "플리니우스: 유령, 트라야누스, 칼푸르니아", aeneidtroy: "아이네이스: 1권과 2권", aeneidfate: "아이네이스: 4권부터 12권까지", latproject: "라틴 시와 과정 프로젝트",
  renaissance: "르네상스와 대항해", reformation: "종교개혁의 시대", absolutism: "절대주의와 입헌주의",
  enlightenment: "과학·철학·정치의 발전", crisis: "18세기 후반의 갈등, 위기, 반동",
  industrialization: "산업화와 그 영향", perspectives: "19세기의 관점과 정치적 발전",
  conflicts: "20세기의 세계적 분쟁", contemporary: "냉전과 현대 유럽",
  rhetsit: "수사적 상황", claims: "주장과 근거", reasoning: "추론과 구성", style: 'Style',
  synthesis: "종합 에세이", rhetanalysis: "수사 분석 에세이", argument: "논증 에세이",
  spatial: "지리적으로 생각하기", migration: "인구와 이주", culture: "문화 양상", political: "정치 양상",
  agriculture: "농업과 농촌 토지 이용", urban: "도시와 도시 토지 이용", industry: "산업과 개발",
  regimes: "정치 체제, 정권, 정부", institutions: "정치 제도", politicalculture: "정치 문화와 참여",
  electoral: "정당 및 선거 제도와 시민 단체", econchange: "정치적·경제적 변화와 발전",
  ventures: "기업, 경쟁, 새로운 아이디어", marketing: "마케팅", borrowing: "개인의 저축과 대출",
  accounting: "기업 재무와 회계", strategy: "경영과 전략", budgeting: "개인 목표, 예산 짜기, 투자",
  oskernel: "운영체제가 하는 일", osprocess: "과정", osschedule: "CPU 스케줄링", osmemory: "가상 메모리", osthreads: "동시성", osfiles: "파일 시스템",
  logic: "논리", proofs: "증명과 귀납법", relations: "집합, 함수, 관계", combinatorics: "경우의 수", numbertheory: "정수론", graphtheory: "그래프와 트리",
  g6ratios: "비와 비율", g6numbers: "수 체계", g6expressions: "식과 방정식", g6geometry: "넓이, 겉넓이, 부피", g6stats: "통계",
  aeroflow: "비행 중의 공기", airfoils: "에어포일과 양력", aerodrag: "항력과 경계층", finitewings: "유한 날개",
  shockwaves: "소리보다 빠르게", flightperf: "비행기 성능",
  forcevectors: "힘 벡터", particleeq: "입자의 평형", moments: "모멘트와 등가 시스템", rigideq: "강체의 평형",
  trusses: "트러스, 프레임, 기계", shearmoment: "내력과 보", dryfriction: "마찰", centroids: "도심과 관성 모멘트",
  lightrays: "빛과 광선", mirrors: "거울과 반사", lenses: "굴절과 렌즈", instruments: "광학 기기",
  interference: "간섭", diffraction: "회절", polarization: "편광",
  bits: "비트와 수", gates: "조합 논리회로", sequential: "순차 논리회로", isa: "명령어 집합", datapath: "단일 사이클 프로세서", pipelining: "파이프라이닝", caches: "메모리 계층",
  bodyplan: "몸의 구성", skinbone: "피부, 뼈, 관절", muscles: "근육과 움직임", nervous: "신경계와 감각",
  endocrine: "호르몬과 생식", cardio: "혈액, 심장, 혈관", breathing: "호흡과 기체 교환", digestion: "소화와 물질대사",
  urinary: "콩팥과 체액 균형",
  orgstructure: "구조와 결합", orgacids: "산과 염기", alkanes: "알케인과 사이클로알케인", stereo: "입체화학",
  substitution: "치환 반응과 제거 반응", additions: "알켄과 알카인", spectroscopy: "분광학", aromatic: "공액 화합물과 방향족 화합물",
  carbonyls: "알데하이드와 케톤", acyl: "카복실산과 그 유도체", enolates: "에놀과 에놀레이트",
  device: "내 연결 관리하기", soho: "함께 쓰는 연결 관리하기", lan: "많은 연결 관리하기", global: "우리의 글로벌 연결 관리하기",
  openchannel: "개수로", waterwaves: "물결파", shiphydro: "물속의 물체", hydromachines: "펌프, 터빈, 서지",
  pyvalues: "값, 이름, 자료형", pyflow: "조건문과 반복문", pyfuncs: "함수", pylists: "리스트, 튜플, 문자열",
  pydicts: "딕셔너리, 집합, 파일", pyclasses: "클래스와 예외", pyalgos: "탐색, 정렬, 효율성",
  countk2: "경우의 수", addk2: "덧셈과 뺄셈", placek2: "자릿값", lengthk2: "길이 재기", timek2: "시간과 돈",
  datak2: "자료와 그래프", shapesk2: "도형과 똑같이 나누기",
  schoolk2h: "나와 우리 학교", familyk2h: "예전과 지금의 가족", mapsk2h: "지도와 지구본", communityk2h: "우리 동네",
  goodsk2h: "필요, 욕구, 재화와 서비스", citizenk2h: "좋은 시민이 되기",
  pushk2s: "밀기와 당기기", sunk2s: "햇빛, 따뜻함, 날씨", needsk2s: "생물에게 필요한 것", lightk2s: "빛과 소리",
  partsk2s: "식물과 동물의 각 부분", skyk2s: "하늘의 규칙", matterk2s: "물질과 그 성질",
  habitatk2s: "서식지, 씨앗, 꽃가루 매개자", landk2s: "땅과 물",
  hashing: "해시 함수", keys: "키와 서명", ledger: "트랜잭션과 블록", mining: "작업 증명", stake: "지분 증명과 BFT", contracts: "스마트 컨트랙트",
  linsystems: "선형 방정식", linmatrices: "행렬과 변환", lindet: "행렬식", linspaces: "벡터공간",
  lineigen: "고윳값과 고유벡터", linortho: "직교성과 최소제곱법",
  qorigins: "양자 개념", wavefn: "파동함수", qwells: "속박 상태", qbarriers: "산란과 터널링", qformalism: "형식론",
  qhydrogen: "수소 원자", qspin: "스핀과 얽힘",
  cytoscope: "세포 관찰", cytomembrane: "막과 막전위", cytosorting: "단백질 분류", cytotraffic: "소낭 수송", cytoskeleton: "세포골격", cytocycle: "세포 주기, 세포 사멸, 암",
  mendelian: "멘델 유전", genemapping: "연관과 지도 작성", dnareplication: "DNA와 DNA 복제", geneexpression: "유전자에서 단백질까지", generegulation: "유전자 발현 조절", mutationrepair: "돌연변이와 복구", popgenetics: "집단유전학과 양적유전학", genomics: "유전체학과 생명공학",
  a1equations: "방정식과 부등식", a1linear: "일차함수", a1systems: "연립방정식과 연립부등식",
  a1exponents: "지수와 지수함수", a1polynomials: "다항식과 인수분해", a1quadratics: "이차함수와 이차방정식",
  design68a: "디자인의 요소와 원리", color68a: "색채 이론", space68a: "공간 그리기", critique68a: "문화와 시대를 넘나드는 미술",
  reading68a: "악보 읽기", scales68a: "음계, 음정, 화음", texture68a: "선율, 화성, 짜임새", form68a: "음악 양식과 형식",
  a2complex: "이차방정식과 복소수", a2polynomials: "다항함수", a2rational: "유리함수와 무리함수",
  a2logs: "지수함수와 로그함수", a2trig: "삼각함수", a2sequences: "수열과 급수",
  linek5a: "선과 도형", colork5a: "색", formk5a: "형, 공간, 질감", lookk5a: "무늬, 균형, 미술 작품 감상",
  beatk5a: "박과 리듬", pitchk5a: "음높이와 선율", instrk5a: "악기와 악기 소리", songk5a: "음악의 형식",
  soundsk2e: "글자와 소리", phonicsk2e: "소리와 글자 읽기", fluencyk2e: "자주 쓰는 낱말과 유창하게 읽기", storiesk2e: "이야기 읽기",
  infok2e: "읽으며 배우기", writingk2e: "쓰기", grammark2e: "문법과 낱말",
  // the IB courses' chapters (Nov 28): each IB PR adds its own after its own marker, so the PRs don't touch the same lines
  // IB math and core (math-aa, math-ai, theory-of-knowledge, extended-essay, cas)
  ibnumber: "수와 수열, 재무", ibfunctions: "함수", ibtrig: "삼각형과 3차원", ibcomplex: "복소수",
  ibmodels: "함수로 모델링하기", ibvoronoi: "보로노이 다이어그램",
  tokknower: "지식과 아는 사람", tokthemes: "선택 주제", tokmethods: "수학과 자연과학", tokhumanities: "역사와 예술",
  tokexhibition: "TOK 전시", tokessay: "TOK 에세이", eequestion: "질문 고르기", eeresearch: "조사와 출처",
  eewriting: "쓰기와 성찰", casstrands: "창의·체험·봉사", casproject: "CAS 프로젝트와 성찰",

  // IB sciences
  greenhouse: "온실 효과", chemmaterials: "모형에서 물질로", fuels: "연료에서 얻는 에너지", transitionmetals: "전이 원소",
  cellorigins: "세포와 바이러스의 기원", plantbio: "식물의 물질 수송과 수분 퍼텐셜", immunity: "질병에 대한 방어", reproduction: "재생",
  esssystems: "시스템과 지속 가능성", esslenses: "법, 경제, 윤리", databases: "데이터베이스", mlbasics: "기계 학습", nosql: "관계형을 넘어선 데이터베이스", mlmodels: "기계 학습 모델",
  sehsnutrition: "영양과 에너지 시스템", sehstraining: "훈련", sehsfatigue: "피로와 회복", sehsmovement: "움직임과 지레", sehsforces: "스포츠에서의 힘",
  sehsinjury: "부상", sehsmotor: "운동 학습", sehspsych: "스포츠 심리학",
  dtusers: "사람을 위한 디자인", dtprototype: "디자인 과정과 시제품 제작", dtmaterials: "재료", dtsustain: "지속 가능한 디자인",
  dtstructures: "구조", dtmechanisms: "메커니즘", dtelectronics: "전자 시스템", dtmanufacture: "제조와 생산",

  // IB languages and English
  abidentes: "항등식", abexperes: "경험", abingenes: "인간의 독창성", absocietyes: "사회 조직", abplanetes: "공유하는 지구",
  ibbes: "IB 스페인어 B: 텍스트, 과제, 구술", ibblites: "언어 B HL의 문학",
  abidentfr: "항등식", abexperfr: "경험", abingenfr: "인간의 독창성", absocietyfr: "사회 조직", abplanetfr: "공유하는 지구",
  ibbfr: "IB 프랑스어 B: 텍스트, 과제, 구술", ibblitfr: "언어 B HL의 문학",
  abidentde: "항등식", abexperde: "경험", abingende: "인간의 독창성", absocietyde: "사회 조직", abplanetde: "공유하는 지구",
  ibbde: "IB 독일어 B: 텍스트, 과제, 구술", ibblitde: "언어 B HL의 문학",
  abidentit: "항등식", abexperit: "경험", abingenit: "인간의 독창성", absocietyit: "사회 조직", abplanetit: "공유하는 지구",
  ibbit: "IB 이탈리아어 B: 텍스트, 과제, 구술", ibblitit: "언어 B HL의 문학",
  abidentzh: "항등식", abexperzh: "경험", abingenzh: "인간의 독창성", absocietyzh: "사회 조직", abplanetzh: "공유하는 지구",
  ibbzh: "IB 중국어 B: 텍스트, 과제, 구술", ibblitzh: "언어 B HL의 문학",
  abidentja: "항등식", abexperja: "경험", abingenja: "인간의 독창성", absocietyja: "사회 조직", abplanetja: "공유하는 지구",
  ibbja: "IB 일본어 B: 텍스트, 과제, 구술", ibblitja: "언어 B HL의 문학",
  ibllreaders: "독자, 작가, 텍스트", ibllcontext: "시간과 공간", ibllintertext: "상호텍스트성: 텍스트 잇기", ibllassess: "평가",
  iblitreaders: "독자, 작가, 텍스트", iblittime: "시간과 공간", iblitintertext: "상호텍스트성: 텍스트 잇기", iblitassess: "평가",
  iblatunseen: "처음 보는 글의 번역", iblatcore: "핵심 텍스트 읽기", iblatcontext: "시간, 공간, 문화", iblatcomp: "작문과 연구 도시에",
  grkalpha: "알파벳과 읽기", grknouns: "명사, 관사, 형용사", grkverbs: "동사", grksyntax: 'Sentences: particles, infinitives and clauses', grkprose: "아티카 산문 읽기", grkhomer: "호메로스와 운문",
  lpreaders: "독자, 작가, 텍스트", lptime: "시간과 공간", lptransform: "상호텍스트성과 변형", lpassess: "평가",

  // IB social studies
  beinghuman: 'Being human',
  anthpractice: "인류학 들여다보기",
  anthfield: "인류학 하기",
  anthbody: "분류, 치유, 몸",
  anthbelonging: "소속, 의사소통, 이동",
  anthconflict: "갈등, 발전, 교환",
  philethics: "윤리",
  epistemology: 'Epistemology',
  polphil: 'Political philosophy',
  socialphil: 'Social philosophy',
  philreligion: 'Philosophy of religion',
  philscience: 'Philosophy of science',
  aesthetics: 'Aesthetics',
  philtexts: 'Prescribed texts',
  philissues: 'Philosophy and contemporary issues',
  wrdharmic: 'Hinduism, Buddhism and Sikhism',
  wrabrahamic: 'Judaism, Christianity and Islam',
  wrothers: 'Taoism, Jainism and the Bahá’í Faith',
  wrthemes: 'In-depth study: the five themes',
  dsinquiry: "탐구, 개념, 맥락",
  dsdata: "데이터와 알고리즘",
  dsnetworks: "컴퓨터, 네트워크, 인터넷",
  dsmedia: "언론",
  dsai: "인공지능, 로봇, 자율 기술",
  dschallenges: "과제와 개입",
  gppower: "권력과 국제 정치의 이해",
  gprights: "권리와 정의",
  gpdevelop: "발전과 지속 가능성",
  gppeace: "평화와 갈등",
  gpchallenges: "글로벌 정치 과제",
  psymethods: 'Research methodology',
  behavioral: "행동경제학과 정부의 역할",
  poverty: "불평등과 빈곤",
  tradepolicy: "무역, 보호, 통합",
  devecon: "개발 경제학",
  psyextend: 'Culture, motivation and technology',
  hrm: "인적 자원 관리",
  bmfinance: "재무: 자금 조달, 비율, 투자",
  histmethod: "역사적으로 생각하기: 개념과 사료",
  operations: "운영 관리",
  displacement: "갈등과 이주",
  transitions: "정치적, 경제적 전환",
  climatehistory: "기후와 혁신",
  authoritarian: "권위주의 통치",
  climate: "지구 기후: 취약성과 회복력",
  popmovements: "대중 운동, 저항, 변화",
  asiaoceania: "아시아와 오세아니아",
  africame: "아프리카와 중동",
  resources: "지구 자원 소비와 안보",
  freshwater: "담수",
  oceans: "해양과 해안 지대",
  extreme: "극한 환경",
  hazards: "지구 물리적 재해",
  leisure: "여가, 관광, 스포츠",
  foodhealth: "식량과 건강",
  globalpower: 'Global interactions: power, development and diversity',
  globalrisks: "글로벌 위험과 회복력",

  // IB arts
  ibmsocio: 'Music for sociocultural and political expression', ibmlisten: 'Music for listening and performance', ibmdrama: 'Music for dramatic impact, movement and entertainment',
  ibmtech: 'Music technology in the digital age', ibmprocess: 'Exploring, experimenting and presenting', ibmmaker: 'The contemporary music-maker',
  ibvainquiry: "탐구로서의 미술 제작", ibvaforms: "미술 제작 형식", ibvaportfolio: 'The art-making inquiries portfolio', ibvaconnect: "연계 연구",
  ibvaproject: "아티스트 프로젝트", ibvaresolved: "완성 작품",
  theatremaking: 'The language of the stage', stagingplays: 'Staging play texts', worldtheatre: 'World theatre traditions', devising: 'Creating original theatre', theatretheory: 'Performing theatre theory',
  filmimage: "영화 읽기: 이미지", filmsound: "영화 읽기: 편집과 소리", filmcontext: "영화의 맥락 파악하기", filmroles: "영화 제작 역할", filmcollab: "함께 만드는 영화 제작",
  dancebody: "움직이는 몸", choreography: "구도", danceanalysis: "무용 분석하기", worlddance: "세계 무용 연구", danceinvest: "무용 탐구",

};
// the subject each chapter is under, as its address names it: /calculus/limits/ (physics: the rest)
export const SUBJECTS = {
  calculus: ['limits', 'derivatives', 'composite', 'rates', 'extrema', 'integrals', 'diffeq', 'applications', 'parametric', 'series'],
  precalculus: ['polyrational', 'explog', 'trigpolar', 'vectors'],
  biology: ['biochem', 'cells', 'energetics', 'signaling', 'heredity', 'genes', 'evolution', 'ecology', 'cellorigins', 'plantbio', 'immunity', 'reproduction'],
  chemistry: ['atoms', 'bonding', 'substances', 'reactions', 'kinetics', 'thermochem', 'equilibrium', 'acids', 'electrochem', 'chemmaterials', 'fuels', 'transitionmetals'],
  statistics: ['onevar', 'twovar', 'collecting', 'probability', 'sampling', 'proportions', 'means', 'chisquare', 'slopes'],
  history: ['contact', 'colonial', 'revolution', 'republic', 'civilwar', 'gilded', 'worldwars', 'coldwar', 'present', 'tapestry', 'networks', 'landempires', 'transoceanic', 'revolutions', 'imperialism', 'globalconflict', 'decolonization', 'globalization',
    'renaissance', 'reformation', 'absolutism', 'enlightenment', 'crisis', 'industrialization', 'perspectives', 'conflicts', 'contemporary', 'histmethod', 'displacement', 'transitions', 'climatehistory', 'authoritarian', 'popmovements', 'asiaoceania', 'africame'],
  economics: ['scarcity', 'indicators', 'adas', 'money', 'stabilization', 'trade', 'choice', 'markets', 'production', 'imperfect', 'factors', 'failure', 'behavioral', 'poverty', 'tradepolicy', 'devecon'],
  government: ['foundations', 'branches', 'liberties', 'ideologies', 'participation', 'regimes', 'institutions', 'politicalculture', 'electoral', 'econchange'],
  'computer-science': ['creative', 'data', 'algorithms', 'systems', 'impact', 'objects', 'selection', 'classes', 'collections', 'databases', 'mlbasics', 'nosql', 'mlmodels'],
  cybersecurity: ['cyberintro', 'spaces', 'netsec', 'devicesec', 'appsec'],
  environmental: ['ecosystems', 'biodiversity', 'populations', 'earthsystems', 'landwater', 'energyres', 'airpollution', 'pollution', 'globalchange', 'esssystems', 'esslenses'],
  psychology: ['biopsych', 'cognition', 'development', 'social', 'health', 'psymethods', 'psyextend'],
  anatomy: ['bodyplan', 'skinbone', 'muscles', 'nervous', 'endocrine', 'cardio', 'breathing', 'digestion', 'urinary', 'sehsnutrition', 'sehstraining', 'sehsfatigue', 'sehsmovement', 'sehsforces', 'sehsinjury', 'sehsmotor', 'sehspsych'],
  literature: ['character', 'setting', 'structure', 'narration', 'figurative', 'litargument', 'iblitreaders', 'iblittime', 'iblitintertext', 'iblitassess'],
  latin: ['latprose', 'vesuvius', 'plinyletters', 'aeneidtroy', 'aeneidfate', 'latproject', 'iblatunseen', 'iblatcore', 'iblatcontext', 'iblatcomp'],
  language: ['rhetsit', 'claims', 'reasoning', 'style', 'synthesis', 'rhetanalysis', 'argument', 'ibllreaders', 'ibllcontext', 'ibllintertext', 'ibllassess'],
  geography: ['spatial', 'migration', 'culture', 'political', 'agriculture', 'urban', 'industry', 'climate', 'resources', 'freshwater', 'oceans', 'extreme', 'hazards', 'leisure', 'foodhealth', 'globalpower', 'globalrisks'],
  business: ['ventures', 'marketing', 'borrowing', 'accounting', 'strategy', 'budgeting', 'hrm', 'bmfinance', 'operations'],
  networking: ['device', 'soho', 'lan', 'global'],
  hydrodynamics: ['openchannel', 'waterwaves', 'shiphydro', 'hydromachines'],
  os: ['oskernel', 'osprocess', 'osschedule', 'osmemory', 'osthreads', 'osfiles'],
  discrete: ['logic', 'proofs', 'relations', 'combinatorics', 'numbertheory', 'graphtheory'],
  biochemistry: ['aminoacids', 'binding', 'enzymekinetics', 'glycolysis', 'citriccycle', 'oxphos'],
  aerodynamics: ['aeroflow', 'airfoils', 'aerodrag', 'finitewings', 'shockwaves', 'flightperf'],
  blockchain: ['hashing', 'keys', 'ledger', 'mining', 'stake', 'contracts'],
  cytology: ['cytoscope', 'cytomembrane', 'cytosorting', 'cytotraffic', 'cytoskeleton', 'cytocycle'],
  genetics: ['mendelian', 'genemapping', 'dnareplication', 'geneexpression', 'generegulation', 'mutationrepair', 'popgenetics', 'genomics'],
  optics: ['lightrays', 'mirrors', 'lenses', 'instruments', 'interference', 'diffraction', 'polarization'],
  'computer-architecture': ['bits', 'gates', 'sequential', 'isa', 'datapath', 'pipelining', 'caches'],
  'art-design': ['elements2d', 'principles2d', 'color2d', 'composition2d', 'typeimage2d', 'inquiry2d', 'presenting2d', 'elements3d', 'principles3d', 'materials3d', 'inquiry3d', 'sustained3d', 'selected3d', 'marksdraw', 'linedraw', 'surfacedraw', 'spacedraw', 'lightdraw', 'compositiondraw', 'inquirydraw', 'selecteddraw', 'ibvainquiry', 'ibvaforms', 'ibvaportfolio', 'ibvaconnect', 'ibvaproject', 'ibvaresolved'],
  multivariable: ['space', 'spacecurves', 'partials', 'gradient', 'multiple', 'fields', 'flux'],
  'life-science': ['mscells', 'msbody', 'lifeenergy', 'msecosystems', 'msheredity', 'msevolution'],
  'electric-circuits': ['ecvariables', 'eckirchhoff', 'ecanalysis', 'ectheorems', 'ecopamps', 'ecfirstorder', 'ecsecondorder', 'ecphasors', 'ecfilters'],
  materials: ['crystals', 'imperfections', 'mechprops', 'matfailure', 'phasediagrams', 'ceramicspolymers'],
  'african-american': ['origins', 'enslavement', 'practicefreedom', 'movements'],
  python: ['pyvalues', 'pyflow', 'pyfuncs', 'pylists', 'pydicts', 'pyclasses', 'pyalgos'],
  'ms-physical-science': ['msmatter', 'msreactions', 'msforces', 'msfields', 'msenergy', 'mswaves'],
  'math-3-5': ['mult35', 'place35', 'frac35', 'measure35', 'shapes35'],
  'science-3-5': ['forces35s', 'life35s', 'weather35s', 'energy35s', 'waves35s', 'senses35s', 'surface35s', 'matter35s', 'foodweb35s', 'spheres35s', 'sky35s'],
  'social-3-5': ['maps35h', 'regions35h', 'nations35h', 'colonies35h', 'revolution35h', 'government35h', 'economics35h', 'growth35h'],
  'ela-3-5': ['words35e', 'stories35e', 'poetry35e', 'info35e', 'opinion35e', 'writing35e', 'grammar35e', 'research35e'],
  'personal-finance': ['incomepf', 'spendingpf', 'savingpf', 'investingpf', 'creditpf', 'riskpf'],
  earthspace: ['stellar', 'cosmos', 'gravorbits', 'deeptime', 'platemotion', 'earthcycles', 'climatesystem', 'earthhumans'],
  thermodynamics: ['tdsystems', 'tdpure', 'tdfirstlaw', 'tdcontrol', 'tdsecondlaw', 'tdentropy', 'tdcycles'],
  'modern-physics': ['relativity', 'spacetime', 'relenergy', 'lightquanta', 'atommodels', 'nuclei', 'particles'],
  fluids: ['fluidprops', 'fluidstatics', 'fluidforces', 'fluidflow', 'fluidcv', 'fluidpipes'],
  'art-history': ['prehistory', 'mediterranean', 'earlyeurope', 'latereurope', 'indigenous', 'africa', 'westasia', 'asia', 'pacific', 'globalcontemporary'],
  spanish: ['familieses', 'culturees', 'artes', 'sciencees', 'lifees', 'globales', 'medievallit', 'renaclit', 'barrocolit', 'romantlit', 'modernlit', 'vanglit', 'boomlit', 'contemplit', 'abidentes', 'abexperes', 'abingenes', 'absocietyes', 'abplanetes', 'ibbes', 'ibblites'],
  french: ['familiesfr', 'culturefr', 'artfr', 'sciencefr', 'lifefr', 'globalfr', 'abidentfr', 'abexperfr', 'abingenfr', 'absocietyfr', 'abplanetfr', 'ibbfr', 'ibblitfr'],
  italian: ['familiesit', 'cultureit', 'artit', 'scienceit', 'lifeit', 'globalit', 'abidentit', 'abexperit', 'abingenit', 'absocietyit', 'abplanetit', 'ibbit', 'ibblitit'],
  german: ['familiesde', 'culturede', 'artde', 'sciencede', 'lifede', 'globalde', 'abidentde', 'abexperde', 'abingende', 'absocietyde', 'abplanetde', 'ibbde', 'ibblitde'],
  japanese: ['familiesja', 'cultureja', 'artja', 'scienceja', 'lifeja', 'globalja', 'abidentja', 'abexperja', 'abingenja', 'absocietyja', 'abplanetja', 'ibbja', 'ibblitja'],
  chinese: ['familieszh', 'culturezh', 'artzh', 'sciencezh', 'lifezh', 'globalzh', 'abidentzh', 'abexperzh', 'abingenzh', 'absocietyzh', 'abplanetzh', 'ibbzh', 'ibblitzh'],
  'ela-k2': ['soundsk2e', 'phonicsk2e', 'fluencyk2e', 'storiesk2e', 'infok2e', 'writingk2e', 'grammark2e'],
  'math-k2': ['countk2', 'addk2', 'placek2', 'lengthk2', 'timek2', 'datak2', 'shapesk2'],
  'social-k2': ['schoolk2h', 'familyk2h', 'mapsk2h', 'communityk2h', 'goodsk2h', 'citizenk2h'],
  'science-k2': ['pushk2s', 'sunk2s', 'needsk2s', 'lightk2s', 'partsk2s', 'skyk2s', 'matterk2s', 'habitatk2s', 'landk2s'],
  grade6: ['g6ratios', 'g6numbers', 'g6expressions', 'g6geometry', 'g6stats'],
  geometry: ['rigidmotion', 'geoproof', 'similarity', 'circlegeo', 'coordgeo', 'solidgeo'],
  'ms-us-history': ['coloniesmsu', 'roadmsu', 'revolutionmsu', 'constitutionmsu', 'rightsmsu', 'republicmsu', 'westmsu', 'sectionmsu', 'civilwarmsu', 'reconmsu'],
  'ms-earth-space': ['msskies', 'mssolar', 'msrocks', 'msplates', 'msweather', 'mshumans'],
  'ela-6-8': ['plot68e', 'theme68e', 'poetry68e', 'info68e', 'evalarg68e', 'writearg68e', 'writing68e', 'grammar68e', 'vocab68e'],
  dsa: ['asymptotics', 'linkedlists', 'hashtables', 'searchtrees', 'sortalgos', 'graphalgos', 'algodesign'],
  prealgebra: ['panumber', 'paratio', 'paexpr', 'paline', 'pashape', 'padata'],
  probability: ['countingprob', 'conditionalprob', 'discreteprob', 'continuousprob', 'jointprob', 'limitsprob'],
  statics: ['forcevectors', 'particleeq', 'moments', 'rigideq', 'trusses', 'shearmoment', 'dryfriction', 'centroids'],
  quantum: ['qorigins', 'wavefn', 'qwells', 'qbarriers', 'qformalism', 'qhydrogen', 'qspin'],
  'differential-equations': ['defirst', 'demodels', 'desecond', 'deforced', 'delaplace', 'desystems', 'denonlinear'],
  dynamics: ['particlemotion', 'particleforces', 'workenergy', 'impulse', 'rigidkinematics', 'rigidforces'],
  organic: ['orgstructure', 'orgacids', 'alkanes', 'stereo', 'substitution', 'additions', 'spectroscopy', 'aromatic', 'carbonyls', 'acyl', 'enolates'],
  algebra1: ['a1equations', 'a1linear', 'a1systems', 'a1exponents', 'a1polynomials', 'a1quadratics'],
  'arts-6-8': ['design68a', 'color68a', 'space68a', 'critique68a', 'reading68a', 'scales68a', 'texture68a', 'form68a'],
  algebra2: ['a2complex', 'a2polynomials', 'a2rational', 'a2logs', 'a2trig', 'a2sequences'],
  'arts-k5': ['linek5a', 'colork5a', 'formk5a', 'lookk5a', 'beatk5a', 'pitchk5a', 'instrk5a', 'songk5a'],
  'ms-world-history': ['humansmsw', 'mesomsw', 'egyptmsw', 'israelmsw', 'indiamsw', 'chinamsw', 'greecemsw', 'romemsw', 'empiresmsw', 'chinamedmsw', 'medievalmsw', 'renaissmsw', 'enlightenmsw'],
  music: ['notation', 'intervals', 'chords', 'voiceleading', 'progressions', 'embellishments', 'tonicization', 'modes', 'ibmsocio', 'ibmlisten', 'ibmdrama', 'ibmtech', 'ibmprocess', 'ibmmaker'],
  'linear-algebra': ['linsystems', 'linmatrices', 'lindet', 'linspaces', 'lineigen', 'linortho'],
  // the IB-only courses (Nov 28): registered empty ahead of their PRs, so each PR fills in only its own line
  'math-aa': ['ibnumber', 'ibfunctions', 'ibtrig', 'ibcomplex'],
  'math-ai': ['ibmodels', 'ibvoronoi'],
  'design-technology': ['dtusers', 'dtprototype', 'dtmaterials', 'dtsustain', 'dtstructures', 'dtmechanisms', 'dtelectronics', 'dtmanufacture'],
  'lit-performance': ['lpreaders', 'lptime', 'lptransform', 'lpassess'],
  'global-politics': ['gppower', 'gprights', 'gpdevelop', 'gppeace', 'gpchallenges'],
  'digital-society': ['dsinquiry', 'dsdata', 'dsnetworks', 'dsmedia', 'dsai', 'dschallenges'],
  'philosophy': ['beinghuman', 'philethics', 'epistemology', 'polphil', 'socialphil', 'philreligion', 'philscience', 'aesthetics', 'philtexts', 'philissues'],
  'anthropology': ['anthpractice', 'anthfield', 'anthbody', 'anthbelonging', 'anthconflict'],
  'world-religions': ['wrdharmic', 'wrabrahamic', 'wrothers', 'wrthemes'],
  'greek': ['grkalpha', 'grknouns', 'grkverbs', 'grksyntax', 'grkprose', 'grkhomer'],
  'theatre': ['theatremaking', 'stagingplays', 'worldtheatre', 'devising', 'theatretheory'],
  'film': ['filmimage', 'filmsound', 'filmcontext', 'filmroles', 'filmcollab'],
  'dance': ['dancebody', 'choreography', 'danceanalysis', 'worlddance', 'danceinvest'],
  'theory-of-knowledge': ['tokknower', 'tokthemes', 'tokmethods', 'tokhumanities', 'tokexhibition', 'tokessay'],
  'extended-essay': ['eequestion', 'eeresearch', 'eewriting'],
  'cas': ['casstrands', 'casproject'],
};
const subjectOf = ch => Object.keys(SUBJECTS).find(s => SUBJECTS[s].includes(ch));
export const chapterPath = ch => `/${subjectOf(ch) ?? 'physics'}/${ch}/`;
// a chapter's number within its subject
export const chapterNo = ch => subjectOf(ch) ? SUBJECTS[subjectOf(ch)].indexOf(ch) + 1 : Object.keys(CHAPTERS).indexOf(ch) + 1;

// a friend's invite (/ko/pricing/?ref=CODE) waits here until a sign-in, which claims it once (status() below)
const ref = new URLSearchParams(location.search).get('ref');
if (ref) try { localStorage.setItem('ref', ref); } catch {}

// the sign-in, as a cookie the server reads to send Premium chapters (middleware.js); kept current as it renews or ends
const keepCookie = s => { document.cookie = s ? `sb_at=${s.access_token}; Path=/; Max-Age=${Math.max(0, s.expires_at - Math.floor(Date.now() / 1000))}; SameSite=Lax; Secure`
  : 'sb_at=; Path=/; Max-Age=0; SameSite=Lax; Secure'; };
sb.auth.onAuthStateChange((e, s) => { keepCookie(s); if (e === 'SIGNED_OUT') { window.posthog?.reset?.(); import('./notes-store.js').then(m => m.forget()); } });   // js/track.js; an account's notes leave the browser   // js/track.js
export const session = async () => { const s = (await sb.auth.getSession()).data.session; keepCookie(s); return s; };
export const FREE_EXAMS = 1;   // AP practice exams a free account can start (public.free_exam_limit())
export { FREE_CHAPTERS } from './free.js';   // practice in these is free; the rest is Premium (public.chapter_free())

// { premium, plan, status, period_end }, or null when signed out
// (including a sign-in left over from a deleted account, which is dropped here)
export async function status() {
  const s = await session();
  if (!s) return null;
  window.posthog?.identify?.(s.user.id);   // this browser's analytics (js/track.js) belong to this account from now on
  // a new account, once: its first status() within 10 minutes of being made
  try { if (Date.now() - new Date(s.user.created_at) < 6e5 && localStorage.signed_up !== s.user.id) {
    window.posthog?.capture?.('signed_up', { provider: s.user.app_metadata?.provider }); localStorage.signed_up = s.user.id; } } catch {}
  let code = null;
  try { code = localStorage.getItem('ref'); } catch {}
  // claim_referral says no to your own code, a second code, or anyone who has bought before
  if (code) { const { error } = await sb.rpc('claim_referral', { p_code: code }); if (!error) window.atlasTrack?.('referral_claimed', {});
    try { localStorage.removeItem('ref'); } catch {} }
  // a new account: where its browser first came from (the nav's first-touch note, tools/build.mjs), sent once
  let ft = null;
  try { ft = !localStorage.ft_sent && JSON.parse(localStorage.ft || 'null'); } catch {}
  if (ft) { const { error } = await sb.rpc('record_signup_source', { p_src: ft.src || null, p_referrer: ft.ref || (ft.app ? `app:${ft.app}` : null), p_landing: ft.path || null });
    if (!error) try { localStorage.ft_sent = '1'; } catch {} }
  const { data, error } = await sb.rpc('my_status');
  if (error) throw error;
  if (data === null) await sb.auth.signOut({ scope: 'local' });
  try { localStorage.premium = data?.premium ? '1' : ''; } catch {}   // pages draw their first paint from it (skeletons)
  return data;
}

// call an edge function; its { error } becomes the thrown message
export async function fn(name, body = {}) {
  const { data, error } = await sb.functions.invoke(name, { body });
  if (!error) return data;
  const detail = await error.context?.json?.().catch(() => null);
  throw Object.assign(new Error(detail?.error || error.message), { status: error.context?.status, detail });
}

// a same-site path to come back to after signing in (never another origin)
export const safeNext = (s, dflt = '/ko/practice/') => (s && s.startsWith('/') && !s.startsWith('//') ? s : dflt);
// where a sign-in lands: a new account's first sign-in goes straight into a free set of the subject (or chapter) it came
// from, the subjects page if none (?start=1: there each subject's card goes straight to its first free set, since a new account
// left on the plain subjects page answered 5 times in 23, one sent into a set 13 in 15: PostHog, Nov 9–15); a returning one, or one already headed to a set, back to a locked chapter's Premium card (?paywall=1), to checkout, to the teachers' pages or to joining a class or to their account, to next
export function landing(user, next) {
  const first = user && Math.abs(new Date(user.last_sign_in_at) - new Date(user.email_confirmed_at ?? user.created_at)) < 60_000;
  if (!first || /[?&](?:set|paywall)=|^\/(?:[a-z-]+\/)?(?:pricing|teachers|join|account)\//.test(next)) return next;
  const seg = next.split(/[?#]/)[0].split('/').filter(Boolean);
  const base = ['id', 'ms', 'vi', 'zh', 'zh-tw', 'ja', 'ko', 'hi', 'es', 'pt'].includes(seg[0]) ? `/${seg.shift()}` : '';
  const here = chapterPath(seg[1] ?? '') === `/${seg[0]}/${seg[1]}/` && CHAPTERS[seg[1]] ? seg[1] : null;
  const ch = here && FREE_CHAPTERS.has(here) ? here : SUBJECTS[seg[0]]?.[0] ?? ((here || seg[0] === 'physics') && 'kinematics');   // a locked chapter: its subject's first (physics: the rest, so /physics/ too)
  if (!ch) return `${base}/subjects/?start=1`;   // no subject yet: the subjects page, each card opening its first free set
  return `${base}${chapterPath(ch)}?set=${ch}-1#0`;
}
// after a sign-in at /login/: the welcome page (site/welcome/) first, for an account that hasn't said who it is
// (student, parent, teacher) — but never between someone and a checkout, a class they're joining, or a paywall
export function onboard(dest) {
  try { if (localStorage.role) return dest; } catch {}
  if (/[?&](?:paywall|paid)=|^\/(?:[a-z-]+\/)?(?:pricing|join|welcome)\//.test(dest)) return dest;
  return `/ko/welcome/?next=${encodeURIComponent(dest)}`;
}
// Google sign-in, back at /login/ then on to next. On atlasclass.app we send people to Google ourselves (returning to
// /login/ with an ID token), so Google's screen names atlasclass.app; Supabase only checks the token. The raw nonce stays
// in this tab, Google gets its SHA-256. A locked chapter's card (tools/locked.mjs) and the login page both start it here.
// ponytail: previews keep Supabase's redirect (it names the Supabase address); they'd need their /login/ added
// as a redirect URI in Google Cloud to use ours.
const GOOGLE_CLIENT_ID = '187658114568-2schp6fbojhjk10q0nd52ot305bskqof.apps.googleusercontent.com';
const sha256 = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))]
  .map(b => b.toString(16).padStart(2, '0')).join('');
export async function googleSignIn(next) {
  if (location.hostname.endsWith('atlasclass.app')) {
    const nonce = crypto.randomUUID(), state = crypto.randomUUID();
    sessionStorage.setItem('google', JSON.stringify({ nonce, state, next }));
    location.assign('https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({ client_id: GOOGLE_CLIENT_ID,
      redirect_uri: `${location.origin}/login/`, response_type: 'id_token',
      scope: "openid email profile", nonce: await sha256(nonce), state, prompt: 'select_account' }));
    return null;
  }
  const { error } = await sb.auth.signInWithOAuth({ provider: 'google',
    options: { redirectTo: `${location.origin}/login/?next=${encodeURIComponent(next)}` } });
  return error;
}
// an app's own browser (Instagram, TikTok, Facebook, Snapchat, LinkedIn…): Google often refuses to sign in there, and an
// emailed link opens in another browser, so only the email's code signs this tab in
export const IN_APP = /Instagram|FBAN|FBAV|FB_IAB|musical_ly|BytedanceWebview|TikTok|Snapchat|LinkedInApp|Pinterest|Line\/|; wv\)/.test(navigator.userAgent);
export const loginUrl = next => `/ko/login/?next=${encodeURIComponent(next ?? location.pathname + location.search)}`;

export const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
