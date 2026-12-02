// Shared by the Premium pages: the Supabase client, the caller's status, function calls, and the top bar.
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config.js';
import { FREE_CHAPTERS } from './free.js';

// Object.groupBy is Chrome 117 / Safari 17.4: the practice and exam pages group with it, so older browsers get this copy
Object.groupBy ??= (items, key) => { const out = Object.create(null); let i = 0; for (const x of items) (out[key(x, i++)] ??= []).push(x); return out; };
export const sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export const CHAPTERS = { kinematics: "Động học", newton: "Các định luật Newton", circular: "Chuyển động tròn", energy: "Công và năng lượng",
  momentum: "Động lượng", oscillations: "Dao động", rotation: "Chuyển động quay", fluids: "Chất lưu", electrostatics: "Tĩnh điện",
  gauss: "Định luật Gauss", potential: "Điện thế", capacitors: "Tụ điện", circuits: "Mạch điện",
  magnetism: "Từ trường", induction: "Cảm ứng điện từ",
  thermo: "Nhiệt động lực học", optics: "Quang hình học", waves: "Sóng, âm thanh và quang học sóng", modern: "Vật lý hiện đại",
  limits: "Giới hạn và tính liên tục", derivatives: "Đạo hàm", composite: "Hàm hợp, hàm ẩn và hàm ngược",
  rates: "Đạo hàm trong ngữ cảnh", extrema: "Khảo sát hàm số", integrals: "Tích phân và tích lũy",
  diffeq: "Phương trình vi phân", applications: "Ứng dụng của tích phân", parametric: "Hàm tham số, hàm trong tọa độ cực và hàm vectơ",
  series: "Chuỗi vô hạn",
  polyrational: "Hàm đa thức và hàm hữu tỉ", explog: "Hàm mũ và hàm lôgarit",
  trigpolar: "Hàm lượng giác và hàm trong tọa độ cực", vectors: "Tham số, vectơ và ma trận",
  rigidmotion: "Phép biến hình và sự bằng nhau", geoproof: "Chứng minh và dựng hình", similarity: "Đồng dạng, tam giác vuông và lượng giác",
  circlegeo: "Hình tròn", coordgeo: "Hình học tọa độ", solidgeo: "Đo lường, khối hình và mô hình hóa",
  biochem: "Hóa học của sự sống", cells: "Cấu trúc và chức năng của tế bào", energetics: "Năng lượng của tế bào",
  signaling: "Truyền thông tin giữa các tế bào và chu kì tế bào", heredity: "Di truyền", genes: "Biểu hiện và điều hòa gene",
  evolution: "Chọn lọc tự nhiên", ecology: "Sinh thái học",
  atoms: "Cấu trúc nguyên tử và tính chất", bonding: "Cấu trúc và tính chất của hợp chất", substances: "Tính chất của các chất và hỗn hợp",
  reactions: "Phản ứng hóa học", kinetics: "Động học", thermochem: "Nhiệt hóa học", equilibrium: "Vị trí cân bằng",
  acids: "Acid và base", electrochem: "Nhiệt động lực học và điện hóa",
  onevar: "Khám phá dữ liệu một biến", twovar: "Khám phá dữ liệu hai biến", collecting: "Thu thập dữ liệu",
  probability: "Xác suất và biến ngẫu nhiên", sampling: "Phân phối mẫu", proportions: "Suy luận về tỉ lệ",
  means: "Suy luận về trung bình", chisquare: "Kiểm định chi bình phương", slopes: "Suy luận về hệ số góc",
  contact: "Chạm trán và chinh phục", colonial: "Châu Mỹ thuộc địa", revolution: "Cách mạng và Hiến pháp", republic: "Nền cộng hòa sơ khai",
  civilwar: "Nội chiến và Tái thiết", gilded: "Thời đại Mạ vàng", worldwars: "Đế quốc, chiến tranh và suy thoái", coldwar: "Chiến tranh Lạnh và dân quyền",
  present: "Chủ nghĩa bảo thủ và thời đại toàn cầu",
  tapestry: "Bức tranh toàn cầu", networks: "Các mạng lưới trao đổi", landempires: "Các đế quốc lục địa", transoceanic: "Những kết nối xuyên đại dương",
  revolutions: "Các cuộc cách mạng", imperialism: "Hệ quả của công nghiệp hóa", globalconflict: "Xung đột toàn cầu",
  decolonization: "Chiến tranh Lạnh và phi thực dân hóa", globalization: "Toàn cầu hóa",
  scarcity: "Các khái niệm kinh tế cơ bản", indicators: "Các chỉ số kinh tế và chu kì kinh doanh", adas: "Thu nhập quốc dân và xác định mức giá",
  money: "Khu vực tài chính", stabilization: "Hệ quả dài hạn của các chính sách ổn định hóa", trade: "Nền kinh tế mở: thương mại và tài chính quốc tế",
  choice: "Các khái niệm kinh tế cơ bản", markets: "Cung và cầu", production: "Sản xuất, chi phí và cạnh tranh hoàn hảo",
  imperfect: "Cạnh tranh không hoàn hảo", factors: "Thị trường các yếu tố sản xuất", failure: "Thất bại thị trường và vai trò của chính phủ",
  foundations: "Nền tảng của nền dân chủ Hoa Kỳ", branches: "Tương tác giữa các nhánh của chính quyền", liberties: "Quyền tự do dân sự và quyền dân sự",
  ideologies: "Các hệ tư tưởng và niềm tin chính trị của Hoa Kỳ", participation: "Tham gia chính trị",
  objects: "Sử dụng đối tượng và phương thức", selection: "Lựa chọn và lặp", classes: "Tạo lớp", collections: "Tập hợp dữ liệu",
  creative: "Phát triển sáng tạo", data: "Dữ liệu", algorithms: "Thuật toán và lập trình", systems: "Hệ thống máy tính và mạng",
  impact: "Tác động của tin học",
  cyberintro: "Nhập môn an ninh", spaces: "Bảo vệ không gian", netsec: "Bảo vệ mạng", devicesec: "Bảo vệ thiết bị",
  appsec: "Bảo vệ ứng dụng và dữ liệu",
  ecosystems: "Thế giới sống: hệ sinh thái", biodiversity: "Thế giới sống: đa dạng sinh học", populations: "Quần thể",
  earthsystems: "Các hệ thống của Trái Đất và tài nguyên", landwater: "Sử dụng đất và nước", energyres: "Tài nguyên năng lượng và mức tiêu thụ",
  airpollution: "Ô nhiễm khí quyển", pollution: "Ô nhiễm thủy vực và đất", globalchange: "Biến đổi toàn cầu",
  biopsych: "Cơ sở sinh học của hành vi", cognition: "Nhận thức", development: "Phát triển và học tập",
  social: "Tâm lý học xã hội và nhân cách", health: "Sức khỏe tâm thần và thể chất",
  notation: "Nhạc lý cơ bản I", intervals: "Nhạc lý cơ bản II", chords: "Hợp âm ba và hợp âm bảy",
  voiceleading: "Chức năng hợp âm, kết và câu nhạc", progressions: "Các tiến trình hợp âm", embellishments: "Nốt trang trí và mô-típ",
  tonicization: "Chức năng thứ cấp", modes: "Điệu thức và hình thức",
  elements3d: "Các yếu tố của thiết kế 3-D", principles3d: "Các nguyên lý của thiết kế 3-D", materials3d: "Vật liệu và quy trình",
  inquiry3d: "Tìm tòi và khảo sát", sustained3d: "Sustained Investigation", selected3d: "Selected Works và cách trình bày",
  msmatter: "Nguyên tử và phân tử", msreactions: "Phản ứng hóa học", msforces: "Lực và chuyển động", msfields: "Lực tác dụng từ xa",
  msenergy: "Năng lượng", mswaves: "Sóng và thông tin",
  forces35s: "Lực và nam châm", life35s: "Vòng đời và các đặc điểm", weather35s: "Thời tiết và khí hậu", energy35s: "Năng lượng",
  waves35s: "Sóng và thông tin", senses35s: "Cấu tạo cơ thể và các giác quan", surface35s: "Bề mặt Trái Đất biến đổi",
  matter35s: "Vật chất và sự biến đổi của vật chất", foodweb35s: "Lưới thức ăn và chu trình của vật chất", spheres35s: "Các quyển của Trái Đất và nước",
  sky35s: "Mặt Trời, các ngôi sao, trọng lực và bóng",
  mult35: "Phép nhân và phép chia", place35: "Giá trị theo vị trí và bốn phép tính", frac35: "Phân số",
  measure35: "Đo lường và dữ liệu", shapes35: "Hình học",
  maps35h: "Bản đồ và năm chủ đề địa lí", regions35h: "Các vùng của Hoa Kỳ", nations35h: "Các quốc gia bản địa ở Bắc Mỹ",
  colonies35h: "Thám hiểm và mười ba thuộc địa", revolution35h: "Cách mạng Mỹ", government35h: "Hiến pháp và chính phủ của chúng ta",
  economics35h: "Kinh tế học", growth35h: "Một quốc gia đang lớn mạnh",
  words35e: "Tìm hiểu từ", stories35e: "Đọc truyện", poetry35e: "Thơ, kịch và ngôn ngữ hình ảnh", info35e: "Đọc văn bản thông tin",
  opinion35e: "Viết nêu ý kiến", writing35e: "Viết thông tin và viết tự sự", grammar35e: "Ngữ pháp và quy ước", research35e: "Nghiên cứu và trình bày",
  incomepf: "Kiếm thu nhập", spendingpf: "Chi tiêu", savingpf: "Tiết kiệm", investingpf: "Đầu tư", creditpf: "Quản lý tín dụng", riskpf: "Quản lý rủi ro",
  space: "Vectơ và không gian", spacecurves: "Đường cong trong không gian", partials: "Đạo hàm riêng", gradient: "Gradient và tối ưu hóa",
  multiple: "Tích phân bội", fields: "Trường vectơ và tích phân đường", flux: "Thông lượng, định lí Stokes và độ phân kì",
  mscells: "Tế bào", msbody: "Các hệ cơ quan", lifeenergy: "Vật chất và năng lượng trong sinh vật", msecosystems: "Hệ sinh thái",
  msheredity: "Di truyền và sinh sản", msevolution: "Tiến hóa",
  crystals: "Nguyên tử và tinh thể", imperfections: "Khuyết tật và sự khuếch tán", mechprops: "Tính chất cơ học",
  matfailure: "Gia cường và phá hủy", phasediagrams: "Giản đồ pha", ceramicspolymers: "Gốm, polymer và vật liệu composite",
  relativity: "Thời gian và chiều dài", spacetime: "Không-thời gian", relenergy: "Năng lượng tương đối tính", lightquanta: "Ánh sáng như các hạt",
  atommodels: "Nguyên tử", nuclei: "Hạt nhân", particles: "Hạt và vũ trụ",
  prehistory: "Tiền sử toàn cầu", mediterranean: "Địa Trung Hải cổ đại", earlyeurope: "Châu Âu thời kì đầu và châu Mỹ thuộc địa",
  latereurope: "Châu Âu và châu Mỹ thời kì sau", indigenous: "Châu Mỹ bản địa", africa: "Châu Phi", westasia: "Tây Á và Trung Á",
  asia: "Nam Á, Đông Á và Đông Nam Á", pacific: "Thái Bình Dương", globalcontemporary: "Nghệ thuật đương đại toàn cầu",
  ecvariables: "Các đại lượng và phần tử của mạch điện", eckirchhoff: "Các định luật Kirchhoff", ecanalysis: "Phân tích nút và vòng", ectheorems: "Các định lí về mạch điện", ecopamps: "Bộ khuếch đại thuật toán", ecfirstorder: "Mạch bậc một", ecsecondorder: "Mạch bậc hai", ecphasors: "Sóng sin và phasor", ecfilters: "Đáp ứng tần số",
  origins: "Nguồn gốc của cộng đồng người châu Phi hải ngoại", enslavement: "Tự do, nô lệ hóa và kháng cự", practicefreedom: "Thực hành tự do", movements: "Các phong trào và tranh luận",
  medievallit: "La época medieval", renaclit: "El siglo XVI", barrocolit: "El siglo XVII", romantlit: "La literatura romántica, realista y naturalista",
  modernlit: "La Generación del 98 y el Modernismo", vanglit: "Teatro y poesía del siglo XX", boomlit: "El Boom latinoamericano", contemplit: "Escritores contemporáneos de Estados Unidos y España",
  familieses: "Gia đình và cộng đồng", culturees: "Ngôn ngữ và văn hóa", artes: "Nghệ thuật và sáng tạo", sciencees: "Khoa học và công nghệ", lifees: "Cuộc sống đương đại", globales: "Bối cảnh toàn cầu",
  familiesfr: "Gia đình và cộng đồng", culturefr: "Ngôn ngữ và văn hóa", artfr: "Nghệ thuật và sáng tạo", sciencefr: "Khoa học và công nghệ", lifefr: "Cuộc sống đương đại", globalfr: "Bối cảnh toàn cầu",
  familiesit: "Gia đình và cộng đồng", cultureit: "Ngôn ngữ và văn hóa", artit: "Nghệ thuật và sáng tạo", scienceit: "Khoa học và công nghệ", lifeit: "Cuộc sống đương đại", globalit: "Bối cảnh toàn cầu",
  familiesde: "Gia đình và cộng đồng", culturede: "Ngôn ngữ và văn hóa", artde: "Nghệ thuật và sáng tạo", sciencede: "Khoa học và công nghệ", lifede: "Cuộc sống đương đại", globalde: "Bối cảnh toàn cầu",
  familiesja: "Gia đình và cộng đồng", cultureja: "Ngôn ngữ và văn hóa", artja: "Nghệ thuật và sáng tạo", scienceja: "Khoa học và công nghệ", lifeja: "Cuộc sống đương đại", globalja: "Bối cảnh toàn cầu",
  familieszh: "Gia đình và cộng đồng", culturezh: "Ngôn ngữ và văn hóa", artzh: "Nghệ thuật và sáng tạo", sciencezh: "Khoa học và công nghệ", lifezh: "Cuộc sống đương đại", globalzh: "Bối cảnh toàn cầu",
  aminoacids: "Amino acid và protein", binding: "Chức năng của protein: liên kết với oxygen", enzymekinetics: "Enzyme", glycolysis: "Đường phân và tân tạo đường",
  citriccycle: "Chu trình acid citric", oxphos: "Phosphoryl hóa oxi hóa",
  humansmsw: "Người tiền sử và cuộc cách mạng nông nghiệp", mesomsw: "Lưỡng Hà", egyptmsw: "Ai Cập cổ đại và Kush", israelmsw: "Israel cổ đại và Do Thái giáo", indiamsw: "Ấn Độ cổ đại", chinamsw: "Trung Quốc cổ đại",
  greecemsw: "Hy Lạp cổ đại", romemsw: "La Mã cổ đại", empiresmsw: "Hồi giáo, châu Phi và châu Mỹ", chinamedmsw: "Trung Quốc thời trung cổ và người Mông Cổ", medievalmsw: "châu Âu và Nhật Bản thời trung cổ", renaissmsw: "Phục hưng, Cải cách và thám hiểm", enlightenmsw: "Cách mạng khoa học và Khai sáng",
  coloniesmsu: "Mười ba thuộc địa", roadmsu: "Con đường dẫn đến cách mạng", revolutionmsu: "Cách mạng Mỹ", constitutionmsu: "Hiến pháp", rightsmsu: "Tuyên ngôn Nhân quyền và quyền công dân", republicmsu: "Nền cộng hòa sơ khai", westmsu: "Mở rộng về phía Tây và cải cách", sectionmsu: "Chủ nghĩa địa phương và chế độ nô lệ", civilwarmsu: "Nội chiến", reconmsu: "Tái thiết",
  msskies: "Mặt Trời, Trái Đất và Mặt Trăng", mssolar: "Trọng lực và hệ Mặt Trời", msrocks: "Đá, hóa thạch và niên đại địa chất", msplates: "Kiến tạo mảng và bề mặt Trái Đất",
  msweather: "Nước, thời tiết và khí hậu", mshumans: "Trái Đất và hoạt động của con người",
  plot68e: "Cốt truyện, xung đột và nhân vật", theme68e: "Chủ đề và điểm nhìn", poetry68e: "Thơ và ngôn ngữ hình ảnh",
  info68e: "Đọc văn bản thông tin", evalarg68e: "Đánh giá lập luận", writearg68e: "Viết bài lập luận",
  writing68e: "Viết thông tin và viết tự sự", grammar68e: "Ngữ pháp và câu", vocab68e: "Từ vựng",
  asymptotics: "Phân tích thuật toán", linkedlists: "Danh sách, ngăn xếp và hàng đợi", hashtables: "Bảng băm", searchtrees: "Cây và đống",
  sortalgos: "Sắp xếp", graphalgos: "Thuật toán đồ thị", algodesign: "Thiết kế thuật toán",
  panumber: "Số hữu tỉ, lũy thừa và căn", paratio: "Tỉ số, tốc độ và phần trăm", paexpr: "Biểu thức, phương trình và bất phương trình",
  paline: "Quan hệ tuyến tính và hàm số", pashape: "Hình học", padata: "Thống kê và xác suất",
  countingprob: "Không gian mẫu và phép đếm", conditionalprob: "Xác suất có điều kiện", discreteprob: "Biến ngẫu nhiên rời rạc",
  continuousprob: "Biến ngẫu nhiên liên tục", jointprob: "Phân phối đồng thời", limitsprob: "Bất đẳng thức và các định lí giới hạn",
  stellar: "Mặt Trời và các ngôi sao", cosmos: "Vụ Nổ Lớn", gravorbits: "Quỹ đạo và lực hấp dẫn", deeptime: "Lịch sử Trái Đất",
  platemotion: "Cấu trúc bên trong Trái Đất và kiến tạo mảng", earthcycles: "Nước, đá và các phản hồi", climatesystem: "Khí hậu và chu trình carbon", earthhumans: "Trái Đất và hoạt động của con người",
  defirst: "Phương trình bậc nhất", denonlinear: "Hệ phi tuyến", desystems: "Hệ tuyến tính", delaplace: "Biến đổi Laplace", deforced: "Dao động cưỡng bức", desecond: "Phương trình tuyến tính bậc hai", demodels: "Phương trình tự trị và các mô hình",
  fluidprops: "Tính chất của chất lưu ", fluidstatics: "Áp suất và tĩnh học chất lưu ", fluidforces: "Lực lên bề mặt và lực đẩy Archimedes ",
  fluidflow: "Trường dòng chảy và Bernoulli ", fluidcv: "Thể tích kiểm soát ", fluidpipes: "Phân tích thứ nguyên và dòng chảy trong ống ",
  particlemotion: "Động học chất điểm", particleforces: "Lực và gia tốc", workenergy: "Công và năng lượng", impulse: "Xung lượng và động lượng",
  rigidkinematics: "Động học phẳng của vật rắn", rigidforces: "Động lực học vật rắn chuyển động phẳng",
  elements2d: "Các yếu tố của thiết kế 2-D", principles2d: "Các nguyên lý của thiết kế 2-D", color2d: "Màu sắc", composition2d: "Bố cục và không gian", typeimage2d: "Chữ và hình ảnh", inquiry2d: "Sustained Investigation", presenting2d: "Selected Works và cách trình bày",
  marksdraw: 'Mark-making', linedraw: "Đường thẳng", surfacedraw: "Mặt phẳng", spacedraw: "Không gian", lightdraw: "Sáng tối",
  tdsystems: "Hệ và tính chất", tdpure: "Chất tinh khiết", tdfirstlaw: "Năng lượng và nguyên lí thứ nhất", tdcontrol: "Thể tích kiểm soát ", tdsecondlaw: "Định luật II", tdentropy: "Entropy", tdcycles: "Chu trình công suất và làm lạnh",
  compositiondraw: "Bố cục", inquirydraw: "Sustained investigation", selecteddraw: "Selected works",
  character: "Tính cách", setting: "Bối cảnh", structure: "Cốt truyện và cấu trúc", narration: "Người kể chuyện", figurative: "Ngôn ngữ tu từ", litargument: "Lập luận văn học",
  latprose: "Đọc văn xuôi tiếng Latin", vesuvius: "Pliny: vụ phun trào của núi Vesuvius", plinyletters: "Pliny: những bóng ma, Trajan và Calpurnia", aeneidtroy: "Aeneid: Quyển 1 và 2", aeneidfate: "Aeneid: Quyển 4 đến 12", latproject: "Thơ tiếng Latin và dự án của khóa học",
  renaissance: "Thời Phục hưng và các cuộc thám hiểm", reformation: "Thời đại Cải cách Tôn giáo", absolutism: "Chế độ chuyên chế và chế độ lập hiến",
  enlightenment: "Những phát triển khoa học, triết học và chính trị", crisis: "Xung đột, khủng hoảng và phản ứng vào cuối thế kỷ 18",
  industrialization: "Công nghiệp hóa và những tác động của nó", perspectives: "Các quan điểm và diễn biến chính trị thế kỷ 19",
  conflicts: "Các cuộc xung đột toàn cầu của thế kỉ 20", contemporary: "Chiến tranh Lạnh và châu Âu đương đại",
  rhetsit: "Tình huống tu từ", claims: "Luận điểm và chứng cứ", reasoning: "Lập luận và tổ chức bài viết", style: 'Style',
  synthesis: "Bài luận tổng hợp", rhetanalysis: "Bài luận phân tích tu từ", argument: "Bài luận lập luận",
  spatial: "Tư duy địa lí", migration: "Dân cư và di cư", culture: "Các mô hình văn hóa", political: "Các mô hình chính trị",
  agriculture: "Nông nghiệp và sử dụng đất nông thôn", urban: "Đô thị và sử dụng đất đô thị", industry: "Công nghiệp và phát triển",
  regimes: "Hệ thống chính trị, chế độ và chính phủ", institutions: "Các thể chế chính trị", politicalculture: "Văn hóa chính trị và sự tham gia",
  electoral: "Hệ thống đảng phái và bầu cử và các tổ chức công dân", econchange: "Thay đổi chính trị và kinh tế và phát triển",
  ventures: "Doanh nghiệp, cạnh tranh và những ý tưởng mới", marketing: "Marketing", borrowing: "Tiết kiệm và vay mượn cá nhân",
  accounting: "Tài chính và kế toán doanh nghiệp", strategy: "Quản trị và chiến lược", budgeting: "Mục tiêu cá nhân, lập ngân sách và đầu tư",
  oskernel: "Hệ điều hành làm gì", osprocess: "Quy trình", osschedule: "Lập lịch CPU", osmemory: "Bộ nhớ ảo", osthreads: "Đồng thời", osfiles: "Hệ thống tệp",
  logic: "Logic", proofs: "Chứng minh và quy nạp", relations: "Tập hợp, hàm số và quan hệ", combinatorics: "Phép đếm", numbertheory: "Lý thuyết số", graphtheory: "Đồ thị và cây",
  g6ratios: "Tỉ số và tỉ lệ", g6numbers: "Hệ thống số", g6expressions: "Biểu thức và phương trình", g6geometry: "Diện tích, diện tích bề mặt và thể tích", g6stats: "Thống kê",
  aeroflow: "Không khí khi bay", airfoils: "Biên dạng cánh và lực nâng", aerodrag: "Lực cản và lớp biên", finitewings: "Cánh hữu hạn",
  shockwaves: "Nhanh hơn âm thanh", flightperf: "Tính năng máy bay",
  forcevectors: "Vectơ lực", particleeq: "Cân bằng của một chất điểm", moments: "Momen và các hệ tương đương", rigideq: "Cân bằng của vật rắn",
  trusses: "Giàn, khung và máy", shearmoment: "Nội lực và dầm", dryfriction: "Ma sát", centroids: "Trọng tâm hình học và momen quán tính",
  lightrays: "Ánh sáng và tia sáng", mirrors: "Gương và sự phản xạ", lenses: "Khúc xạ và thấu kính", instruments: "Dụng cụ quang học",
  interference: "Nhiễu", diffraction: "Nhiễu xạ", polarization: "Sự phân cực",
  bits: "Bit và các con số", gates: "Logic tổ hợp", sequential: "Logic tuần tự", isa: "Tập lệnh", datapath: "Bộ xử lý một chu kỳ", pipelining: "Đường ống", caches: "Hệ thống phân cấp bộ nhớ",
  bodyplan: "Kế hoạch tổng thể của cơ thể", skinbone: "Da, xương và khớp", muscles: "Cơ và vận động", nervous: "Hệ thần kinh và các giác quan",
  endocrine: "Hormone và sinh sản", cardio: "Máu, tim và mạch máu", breathing: "Hô hấp và trao đổi khí", digestion: "Tiêu hóa và chuyển hóa",
  urinary: "Thận và cân bằng dịch",
  orgstructure: "Cấu trúc và liên kết", orgacids: "Acid và base", alkanes: "Ankan và xicloankan", stereo: "Lập thể",
  substitution: "Thế và tách", additions: "Anken và ankin", spectroscopy: "Phổ học", aromatic: "Hợp chất liên hợp và hợp chất thơm",
  carbonyls: "Anđehit và xeton", acyl: "Axit cacboxylic và dẫn xuất", enolates: "Enol và enolat",
  device: "Quản lý các kết nối của tôi", soho: "Quản lý các kết nối dùng chung", lan: "Quản lý nhiều kết nối", global: "Quản lý các kết nối toàn cầu",
  openchannel: "Kênh hở", waterwaves: "Sóng nước", shiphydro: "Vật thể trong nước", hydromachines: "Máy bơm, tua-bin và sóng áp",
  pyvalues: "Giá trị, tên và kiểu dữ liệu", pyflow: "Quyết định và vòng lặp", pyfuncs: "Hàm số", pylists: "Danh sách, tuple và chuỗi",
  pydicts: "Từ điển, tập hợp và tệp", pyclasses: "Lớp và ngoại lệ", pyalgos: "Tìm kiếm, sắp xếp và hiệu quả",
  countk2: "Phép đếm", addk2: "Cộng và trừ", placek2: "Giá trị theo vị trí", lengthk2: "Đo độ dài", timek2: "Thời gian và tiền",
  datak2: "Dữ liệu và biểu đồ", shapesk2: "Hình và chia đều",
  schoolk2h: "Tôi và trường học của tôi", familyk2h: "Gia đình ngày xưa và ngày nay", mapsk2h: "Bản đồ và quả địa cầu", communityk2h: "Cộng đồng của tôi",
  goodsk2h: "Nhu cầu, mong muốn, hàng hóa và dịch vụ", citizenk2h: "Làm một công dân tốt",
  pushk2s: "Đẩy và kéo", sunk2s: "Ánh nắng, hơi ấm và thời tiết", needsk2s: "Sinh vật sống cần gì", lightk2s: "Ánh sáng và âm thanh",
  partsk2s: "Các bộ phận của cây và con vật", skyk2s: "Những quy luật trên bầu trời", matterk2s: "Vật liệu và tính chất của chúng",
  habitatk2s: "Môi trường sống, hạt giống và loài thụ phấn", landk2s: "Đất và nước",
  hashing: "Hàm băm", keys: "Khóa và chữ ký", ledger: "Giao dịch và khối", mining: "Bằng chứng công việc", stake: "Bằng chứng cổ phần và BFT", contracts: "Hợp đồng thông minh",
  linsystems: "Phương trình tuyến tính", linmatrices: "Ma trận và phép biến đổi", lindet: "Định thức", linspaces: "Không gian vectơ",
  lineigen: "Giá trị riêng và vectơ riêng", linortho: "Tính trực giao và bình phương tối thiểu",
  qorigins: "Ý tưởng lượng tử", wavefn: "Hàm sóng", qwells: "Trạng thái liên kết", qbarriers: "Tán xạ và hiệu ứng đường hầm", qformalism: "Hình thức luận",
  qhydrogen: "Nguyên tử hiđrô", qspin: "Spin và rối lượng tử",
  cytoscope: "Quan sát tế bào", cytomembrane: "Màng và điện thế", cytosorting: "Phân loại protein", cytotraffic: "Vận chuyển bằng túi", cytoskeleton: "Bộ khung tế bào", cytocycle: "Chu kì tế bào, sự chết tế bào và ung thư",
  mendelian: "Di truyền Mendel", genemapping: "Liên kết gene và lập bản đồ", dnareplication: "DNA và sự nhân đôi của nó", geneexpression: "Từ gene đến protein", generegulation: "Điều hòa gene", mutationrepair: "Đột biến và sửa chữa", popgenetics: "Di truyền học quần thể và di truyền số lượng", genomics: "Hệ gene và công nghệ sinh học",
  a1equations: "Phương trình và bất phương trình", a1linear: "Hàm số bậc nhất", a1systems: "Hệ phương trình và hệ bất phương trình",
  a1exponents: "Lũy thừa và hàm số mũ", a1polynomials: "Đa thức và phân tích thành nhân tử", a1quadratics: "Hàm số bậc hai và phương trình bậc hai",
  design68a: "Các yếu tố và nguyên lí của thiết kế", color68a: "Lí thuyết màu sắc", space68a: "Vẽ không gian", critique68a: "Nghệ thuật qua các nền văn hóa và thời đại",
  reading68a: "Đọc nhạc", scales68a: "Gam, quãng và hợp âm", texture68a: "Giai điệu, hòa âm và kết cấu", form68a: "Phong cách và hình thức âm nhạc",
  a2complex: "Phương trình bậc hai và số phức", a2polynomials: "Hàm đa thức", a2rational: "Hàm hữu tỉ và hàm căn",
  a2logs: "Hàm mũ và hàm lôgarit", a2trig: "Hàm số lượng giác", a2sequences: "Dãy số và chuỗi",
  linek5a: "Nét và hình", colork5a: "Màu sắc", formk5a: "Hình khối, không gian và chất liệu bề mặt", lookk5a: "Họa tiết, sự cân bằng và cách xem tranh",
  beatk5a: "Nhịp và tiết tấu", pitchk5a: "Cao độ và giai điệu", instrk5a: "Nhạc cụ và âm thanh của chúng", songk5a: "Hình thức âm nhạc",
  soundsk2e: "Chữ cái và âm", phonicsk2e: "Ngữ âm", fluencyk2e: "Từ thông dụng và đọc trôi chảy", storiesk2e: "Đọc truyện",
  infok2e: "Đọc để học", writingk2e: "Ghi", grammark2e: "Ngữ pháp và từ",
  // the IB courses' chapters (Nov 28): each IB PR adds its own after its own marker, so the PRs don't touch the same lines
  // IB math and core (math-aa, math-ai, theory-of-knowledge, extended-essay, cas)
  ibnumber: "Số, dãy số và tài chính", ibfunctions: "Hàm số", ibtrig: "Tam giác và không gian ba chiều", ibcomplex: "Số phức",
  ibmodels: "Mô hình hóa bằng hàm số", ibvoronoi: "Biểu đồ Voronoi",
  tokknower: "Tri thức và người nhận thức", tokthemes: "Các chủ đề tùy chọn", tokmethods: "Toán học và các ngành khoa học", tokhumanities: "Lịch sử và nghệ thuật",
  tokexhibition: "Triển lãm TOK", tokessay: "Tiểu luận TOK", eequestion: "Chọn một câu hỏi", eeresearch: "Nghiên cứu và nguồn tài liệu",
  eewriting: "Viết bài và phản ánh", casstrands: "Sáng tạo, hoạt động, phục vụ", casproject: "Dự án CAS và phản ánh",

  // IB sciences
  greenhouse: "Hiệu ứng nhà kính", chemmaterials: "Từ mô hình đến vật liệu", fuels: "Năng lượng từ nhiên liệu", transitionmetals: "Các nguyên tố chuyển tiếp",
  cellorigins: "Nguồn gốc của tế bào và virus", plantbio: "Vận chuyển ở thực vật và thế nước", immunity: "Phòng vệ chống bệnh tật", reproduction: "Tái hiện",
  esssystems: "Hệ thống và tính bền vững", esslenses: "Luật, kinh tế và đạo đức", databases: "Cơ sở dữ liệu", mlbasics: "Học máy", nosql: "Vượt ra ngoài cơ sở dữ liệu quan hệ", mlmodels: "Các mô hình học máy",
  sehsnutrition: "Dinh dưỡng và các hệ thống năng lượng", sehstraining: "Rèn luyện", sehsfatigue: "Mệt mỏi và hồi phục", sehsmovement: "Chuyển động và đòn bẩy", sehsforces: "Các lực trong thể thao",
  sehsinjury: "Chấn thương", sehsmotor: "Học vận động", sehspsych: "Tâm lí học thể thao",
  dtusers: "Thiết kế cho con người", dtprototype: "Quy trình thiết kế và chế tạo mẫu", dtmaterials: "Chất liệu", dtsustain: "Thiết kế bền vững",
  dtstructures: "Kết cấu", dtmechanisms: "Cơ cấu", dtelectronics: "Hệ thống điện tử", dtmanufacture: "Chế tạo và sản xuất",

  // IB languages and English
  abidentes: "Đồng nhất thức", abexperes: "Trải nghiệm", abingenes: "Sự sáng tạo của con người", absocietyes: "Tổ chức xã hội", abplanetes: "Chia sẻ hành tinh",
  ibbes: "IB Tiếng Tây Ban Nha B: văn bản, bài tập và phần thi nói", ibblites: "Văn học trong Language B HL",
  abidentfr: "Đồng nhất thức", abexperfr: "Trải nghiệm", abingenfr: "Sự sáng tạo của con người", absocietyfr: "Tổ chức xã hội", abplanetfr: "Chia sẻ hành tinh",
  ibbfr: "IB Tiếng Pháp B: văn bản, bài tập và phần thi nói", ibblitfr: "Văn học trong Language B HL",
  abidentde: "Đồng nhất thức", abexperde: "Trải nghiệm", abingende: "Sự sáng tạo của con người", absocietyde: "Tổ chức xã hội", abplanetde: "Chia sẻ hành tinh",
  ibbde: "IB Tiếng Đức B: văn bản, bài tập và phần thi nói", ibblitde: "Văn học trong Language B HL",
  abidentit: "Đồng nhất thức", abexperit: "Trải nghiệm", abingenit: "Sự sáng tạo của con người", absocietyit: "Tổ chức xã hội", abplanetit: "Chia sẻ hành tinh",
  ibbit: "IB Tiếng Ý B: văn bản, bài tập và phần thi nói", ibblitit: "Văn học trong Language B HL",
  abidentzh: "Đồng nhất thức", abexperzh: "Trải nghiệm", abingenzh: "Sự sáng tạo của con người", absocietyzh: "Tổ chức xã hội", abplanetzh: "Chia sẻ hành tinh",
  ibbzh: "IB Tiếng Quan Thoại B: văn bản, bài tập và phần thi nói", ibblitzh: "Văn học trong Language B HL",
  abidentja: "Đồng nhất thức", abexperja: "Trải nghiệm", abingenja: "Sự sáng tạo của con người", absocietyja: "Tổ chức xã hội", abplanetja: "Chia sẻ hành tinh",
  ibbja: "IB Tiếng Nhật B: văn bản, bài tập và phần thi nói", ibblitja: "Văn học trong Language B HL",
  ibllreaders: "Người đọc, người viết và văn bản", ibllcontext: "Thời gian và không gian", ibllintertext: "Liên văn bản: kết nối các văn bản", ibllassess: "Đánh giá",
  iblitreaders: "Người đọc, người viết và văn bản", iblittime: "Thời gian và không gian", iblitintertext: "Liên văn bản: kết nối các văn bản", iblitassess: "Đánh giá",
  iblatunseen: "Dịch đoạn chưa từng thấy", iblatcore: "Đọc một văn bản cốt lõi", iblatcontext: "Thời gian, không gian và văn hóa", iblatcomp: "Bài viết và hồ sơ nghiên cứu",
  grkalpha: "Bảng chữ cái và cách đọc", grknouns: "Danh từ, mạo từ và tính từ", grkverbs: "Động từ", grksyntax: 'Sentences: particles, infinitives and clauses', grkprose: "Đọc văn xuôi Attic", grkhomer: "Homer và thơ",
  lpreaders: "Người đọc, người viết và văn bản", lptime: "Thời gian và không gian", lptransform: "Liên văn bản và chuyển hóa", lpassess: "Đánh giá",

  // IB social studies
  beinghuman: 'Being human',
  anthpractice: "Tìm hiểu nhân học",
  anthfield: "Làm nhân học",
  anthbody: "Phân loại, chữa bệnh và cơ thể",
  anthbelonging: "Sự gắn kết, giao tiếp và di chuyển",
  anthconflict: "Xung đột, phát triển và trao đổi",
  philethics: "Đạo đức",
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
  dsinquiry: "Tìm hiểu, khái niệm và bối cảnh",
  dsdata: "Dữ liệu và thuật toán",
  dsnetworks: "Máy tính, mạng và internet",
  dsmedia: "Truyền thông",
  dsai: "Trí tuệ nhân tạo, robot và các công nghệ tự động",
  dschallenges: "Thách thức và các biện pháp can thiệp",
  gppower: "Hiểu về quyền lực và chính trị toàn cầu",
  gprights: "Quyền và công lý",
  gpdevelop: "Phát triển và tính bền vững",
  gppeace: "Hòa bình và xung đột",
  gpchallenges: "Các thách thức chính trị toàn cầu",
  psymethods: 'Research methodology',
  behavioral: "Kinh tế học hành vi và vai trò của chính phủ",
  poverty: "Bất bình đẳng và nghèo đói",
  tradepolicy: "Thương mại, bảo hộ và hội nhập",
  devecon: "Kinh tế học của phát triển",
  psyextend: 'Culture, motivation and technology',
  hrm: "Quản trị nguồn nhân lực",
  bmfinance: "Tài chính: nguồn vốn, các tỉ số và đầu tư",
  histmethod: "Tư duy lịch sử: khái niệm và nguồn sử liệu",
  operations: "Quản trị hoạt động",
  displacement: "Xung đột và di dời",
  transitions: "Chuyển đổi chính trị và kinh tế",
  climatehistory: "Khí hậu và đổi mới",
  authoritarian: "Chế độ độc tài",
  climate: "Khí hậu toàn cầu: tính dễ tổn thương và khả năng chống chịu",
  popmovements: "Các phong trào quần chúng, biểu tình và thay đổi",
  asiaoceania: "Châu Á và châu Đại Dương",
  africame: "Châu Phi và Trung Đông",
  resources: "Tiêu thụ tài nguyên toàn cầu và an ninh tài nguyên",
  freshwater: "Nước ngọt",
  oceans: "Đại dương và vùng ven biển",
  extreme: "Môi trường khắc nghiệt",
  hazards: "Hiểm họa địa vật lý",
  leisure: "Giải trí, du lịch và thể thao",
  foodhealth: "Lương thực và sức khỏe",
  globalpower: 'Global interactions: power, development and diversity',
  globalrisks: "Rủi ro toàn cầu và khả năng chống chịu",

  // IB arts
  ibmsocio: 'Music for sociocultural and political expression', ibmlisten: 'Music for listening and performance', ibmdrama: 'Music for dramatic impact, movement and entertainment',
  ibmtech: 'Music technology in the digital age', ibmprocess: 'Exploring, experimenting and presenting', ibmmaker: 'The contemporary music-maker',
  ibvainquiry: "Sáng tác nghệ thuật như một cuộc tìm tòi", ibvaforms: "Các hình thức sáng tác nghệ thuật", ibvaportfolio: 'The art-making inquiries portfolio', ibvaconnect: "Bài nghiên cứu liên kết",
  ibvaproject: "Dự án nghệ sĩ", ibvaresolved: "Các tác phẩm hoàn thiện",
  theatremaking: 'The language of the stage', stagingplays: 'Staging play texts', worldtheatre: 'World theatre traditions', devising: 'Creating original theatre', theatretheory: 'Performing theatre theory',
  filmimage: "Đọc phim: hình ảnh", filmsound: "Đọc phim: dựng phim và âm thanh", filmcontext: "Đặt phim vào bối cảnh", filmroles: "Các vai trò sản xuất phim", filmcollab: "Cùng nhau sản xuất phim",
  dancebody: "Cơ thể người múa", choreography: "Bố cục", danceanalysis: "Phân tích múa", worlddance: "Nghiên cứu múa thế giới", danceinvest: "Khảo sát múa",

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

// a friend's invite (/vi/pricing/?ref=CODE) waits here until a sign-in, which claims it once (status() below)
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
export const safeNext = (s, dflt = '/vi/practice/') => (s && s.startsWith('/') && !s.startsWith('//') ? s : dflt);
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
  return `/vi/welcome/?next=${encodeURIComponent(dest)}`;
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
export const loginUrl = next => `/vi/login/?next=${encodeURIComponent(next ?? location.pathname + location.search)}`;

export const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
