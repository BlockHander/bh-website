// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US');
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const share = y => M.LANDSHARE.find(r => r[0] === y)[1];
const pctYes = k => (100 * M.PLEBISCITE[k].yes / (M.PLEBISCITE[k].yes + M.PLEBISCITE[k].no)).toFixed(1);
const lang = k => M.ahPct(k).toFixed(1);
const idea = k => M.IDEAS.find(d => d.key === k);
const ans = k => M.ANSWERS.find(a => a.key === k);

export const PAGES = [
  {
    kicker: "Chương 7", title: "Các quan điểm thế kỷ 19 và những phát triển chính trị", sub: `khoảng ${M.UNIT.from}–${M.UNIT.to}`,
    body: `
      <p class="lede">Từ Hội nghị Vienna năm ${M.UNIT.from} đến những phát súng ở Sarajevo năm ${M.UNIT.to}, châu Âu được định hình lại trước hết bởi một ý niệm: <b>dân tộc</b>. Chủ nghĩa dân tộc thống nhất nước Ý và nước Đức, chia rẽ các vùng đất của nhà Habsburg và Ottoman, thúc đẩy chạy đua vũ trang và cuộc tranh giành thuộc địa, đồng thời chia các cường quốc thành hai phe vũ trang.</p>
      <p>Chương này có ba mạch chính. Thứ nhất là <b>chính trị</b>: trật tự bảo thủ được dựng lên ở Vienna và được <b>Hệ thống hòa hợp châu Âu</b> (Concert of Europe) canh giữ đã sụp đổ sau ${M.CRIMEA.to}, và một thế hệ lãnh đạo bảo thủ mới, Napoleon III, Cavour và Bismarck, đã tận dụng chủ nghĩa dân tộc để xây dựng các quốc gia mạnh; nước Đức mới sau đó làm thay đổi cán cân quyền lực, và các liên minh của châu Âu cứng lại thành những khối đã lao vào chiến tranh năm 1914. Thứ hai là <b>đế quốc</b>: châu Âu công nghiệp dùng vũ khí, tàu hơi nước và y học mới để chinh phục phần lớn châu Phi và một phần lớn châu Á, và những cuộc kình địch ở hải ngoại dội ngược về thành các cuộc khủng hoảng ngoại giao. Thứ ba là <b>tư tưởng và nghệ thuật</b>: sau năm 1848 châu Âu chuyển sang chủ nghĩa hiện thực và khoa học, trong đó có thuyết tiến hóa của Darwin; đến năm 1900 các nhà tư tưởng, nhà khoa học và nghệ sĩ bắt đầu nghi ngờ rằng lý trí và tri thức khách quan có thể giải thích được thế giới.</p>
      <table class="data">
        <tr><th>chủ đề</th><th></th></tr>
        <tr><td>7.1</td><td>Đặt các quan điểm và phát triển chính trị thế kỷ 19 vào bối cảnh</td></tr>
        <tr><td>7.2</td><td>Chủ nghĩa dân tộc</td></tr>
        <tr><td>7.3</td><td>Thống nhất quốc gia và căng thẳng ngoại giao</td></tr>
        <tr><td>7.4</td><td>Học thuyết Darwin, thuyết Darwin xã hội</td></tr>
        <tr><td>7.5</td><td>Thời đại tiến bộ và tính hiện đại</td></tr>
        <tr><td>7.6</td><td>Chủ nghĩa đế quốc mới: động cơ và phương thức</td></tr>
        <tr><td>7.7</td><td>Tác động toàn cầu của chủ nghĩa đế quốc</td></tr>
        <tr><td>7.8</td><td>Văn hóa và nghệ thuật thế kỷ 19</td></tr>
        <tr><td>7.9</td><td>Quan hệ nhân quả trong các quan điểm và phát triển chính trị thế kỷ 19</td></tr>
      </table>
      <p>Hình vẽ là hai cuộc thống nhất lớn của chương này, từng vùng một, ${M.UNI.from}–${M.ITALY.capital}: ${red('red')} Vương quốc Sardinia (Piedmont) trở thành nước Ý, ${blue('blue')} nước Phổ trở thành nước Đức, màu xám là Đế quốc Áo, bên thua cả hai. Biên giới được vẽ theo các quốc gia hiện đại: đây là sơ đồ, không phải bản đo đạc.</p>
      <p>Chương 7 chiếm khoảng ${M.UNIT.share} của kỳ thi AP.</p>`,
    cam: { target: [ST.uni - 0.5, 0, 0.6], az: 0, el: 64, dist: 64 }, lit: 'italy', look: { ally: 0 }, scene: 'uni',
    fig: "Nước Ý và nước Đức thống nhất, 1856–1871",
  },
  {
    kicker: '7.1', title: "Đặt các quan điểm và phát triển chính trị thế kỷ 19 vào bối cảnh", sub: "trật tự Vienna và sự tan rã của nó",
    body: `
      <p class="lede">Chủ nghĩa dân tộc và chủ nghĩa đế quốc nảy sinh từ thế giới mà Hội nghị Vienna đã cố đóng băng năm ${M.UNIT.from}: một châu Âu của các triều đại và các cường quốc cân bằng, bị lung lay bởi các cuộc nổi dậy tự do và dân tộc rồi đến Chiến tranh Crimea.</p>
      <p><b>Cuộc dàn xếp.</b> Sau thất bại của Napoleon, năm cường quốc, ${M.VIENNA.five.join(', ')}, vẽ lại bản đồ tại Vienna (${M.VIENNA.from}–${M.VIENNA.to}) trên ba nguyên tắc: <b>chính thống</b> (khôi phục các triều đại cũ), <b>bồi thường lãnh thổ</b> và <b>cân bằng quyền lực</b>. Thủ tướng Áo <b>Klemens von Metternich</b> dẫn đầu nỗ lực kìm hãm chủ nghĩa tự do và chủ nghĩa dân tộc, những thứ ông coi là mối đe dọa đối với một đế quốc đa dân tộc; các cường quốc họp thành các hội nghị (<b>Hệ thống hòa hợp châu Âu</b>) và đem quân dập tắt các cuộc nổi dậy, như Áo đã làm ở Napoli năm 1821. Tại các quốc gia Đức, <b>Sắc lệnh Carlsbad</b> (${M.VIENNA.carlsbad}) kiểm duyệt báo chí và giám sát các trường đại học.</p>
      <p><b>Các làn sóng nổi dậy.</b> Những người theo chủ nghĩa tự do muốn có hiến pháp, nghị viện được bầu và quyền công dân; những người theo chủ nghĩa dân tộc muốn dân tộc mình thống nhất hoặc được tự do. Họ nổi dậy theo ba làn sóng:</p>
      <table class="data">
        <tr><th>làn sóng</th><th>nơi diễn ra</th><th>kết quả</th></tr>
        <tr><td>1820–1825</td><td>Tây Ban Nha, Napoli, Hy Lạp, St Petersburg</td><td>bị dập tắt, trừ Hy Lạp (độc lập năm 1830)</td></tr>
        <tr><td>1830</td><td>Paris, Brussels, Warsaw</td><td>một vị vua tự do ở Pháp; Bỉ độc lập; Ba Lan bị dập tắt</td></tr>
        <tr><td>1848–1849</td><td>Paris, Vienna, Berlin, Milan, Budapest, Prague, Frankfurt, Roma</td><td>Metternich sụp đổ; hầu hết các cuộc cách mạng bị đánh bại vào năm 1849</td></tr>
      </table>
      <p><b>Các cuộc cách mạng năm 1848</b>, “mùa xuân của các dân tộc”, thất bại vì những người theo chủ nghĩa tự do và phe cấp tiến chia rẽ, các dân tộc quay sang chống nhau (người Hungary chống người Croatia, người Đức chống người Séc), và quân đội vẫn trung thành với các vị vua. Nhưng chúng đã chấm dứt chế độ nông nô ở các vùng đất Habsburg, mang lại quyền bầu cử phổ thông cho nam giới ở Pháp, và để lại một bài học: lý tưởng và nghị viện đã không thống nhất được nước Đức hay nước Ý. Sau năm 1848 châu Âu chuyển sang <b>chủ nghĩa hiện thực</b> trong chính trị (<i>Realpolitik</i>), trong triết học và trong nghệ thuật.</p>
      <p><b>Chiến tranh Crimea</b> (${M.CRIMEA.from}–${M.CRIMEA.to}) đặt nước Nga đối đầu với Đế quốc Ottoman, Anh và Pháp, và từ ${M.CRIMEA.piedmont} cả Piedmont. Cuộc chiến phơi bày sự suy yếu của Đế quốc Ottoman, “người bệnh của châu Âu”, và phá vỡ Hệ thống hòa hợp: nước Áo, được Nga cứu năm 1849, từ chối giúp Nga, và Nga thôi bảo vệ trật tự năm 1815. Mất sự bảo đảm ấy, nước Ý và nước Đức có thể được thống nhất bằng chiến tranh trong mười lăm năm sau đó.</p>
      <p><b>Bối cảnh rộng hơn.</b> Cuộc cách mạng công nghiệp lần thứ hai (thép, hóa chất, điện) cho các cường quốc phương tiện xây đường sắt, trang bị cho những đạo quân đại chúng và chinh phục đế quốc; nạn mù chữ giảm và báo chí giá rẻ lan truyền tình cảm dân tộc; và khoa học dường như hứa hẹn rằng mọi vấn đề đều giải quyết được.</p>
      <p>Hình vẽ là châu Âu năm ${M.UNIT.from}: ${blue('blue')} Đế quốc Áo, màu xám là bốn cường quốc còn lại, màu nhạt là Đế quốc Ottoman; ${red('red')} các chiếc đinh ghim nhô lên ở mỗi cuộc nổi dậy, 1820–1849, rồi đến Chiến tranh Crimea.</p>`,
    cam: { target: [ST.ctx + 1, 0, 0.6], az: 0, el: 64, dist: 64 }, lit: 'revolts', look: {}, scene: 'ctx',
    fig: "Trật tự Vienna và các cuộc nổi dậy, 1815–1856",
  },
  {
    kicker: '7.2', title: "Chủ nghĩa dân tộc", sub: "lãng mạn, tự do, bảo thủ, chủng tộc",
    body: `
      <p class="lede">Chủ nghĩa dân tộc, niềm tin rằng một dân tộc cùng chung ngôn ngữ, lịch sử và văn hóa nên có nhà nước riêng và dành cho nhà nước ấy lòng trung thành trước hết, mang nhiều hình thức trong thế kỷ 19, từ tình yêu của các thi sĩ với dân ca đến lòng thù hận chủng tộc của những kẻ bài Do Thái.</p>
      <table class="data">
        <tr><th>hình thức</th><th>ý tưởng</th><th>ví dụ</th></tr>
        <tr><td>lãng mạn</td><td>mỗi dân tộc có một linh hồn (<i>Volksgeist</i>) trong ngôn ngữ, bài hát và truyện kể của mình</td><td><i>Những bài diễn văn gửi dân tộc Đức</i> của J. G. Fichte (${M.NATS.fichte[0]}–${M.NATS.fichte[1]}); truyện của anh em nhà Grimm (${M.NATS.grimm})</td></tr>
        <tr><td>tự do</td><td>các dân tộc tự do, có hiến pháp và quyền, sống như anh em</td><td>phong trào Nước Ý Trẻ của Giuseppe Mazzini (${M.NATS.mazzini}); Nghị viện Frankfurt (1848)</td></tr>
        <tr><td>bảo thủ</td><td>chủ nghĩa dân tộc được dùng để củng cố nhà nước và ngai vàng</td><td>Napoleon III, Cavour, Bismarck</td></tr>
        <tr><td>chủng tộc và sô-vanh</td><td>dân tộc như một chủng tộc; vinh quang nhờ bành trướng; kẻ thù ngay trong nước</td><td>chủ nghĩa bài Do Thái, vụ Dreyfus, chủ nghĩa Liên Slav, Liên đoàn Liên Đức</td></tr>
      </table>
      <p><b>Những người bảo thủ mới.</b> Sau năm 1848, một thế hệ lãnh đạo mới học cách dùng chủ nghĩa dân tộc trong quần chúng thay vì chống lại nó. <b>Napoleon III</b>, được bầu làm tổng thống năm 1848 và làm hoàng đế từ ${M.NATS.napoleonIII}, kết hợp quyền bầu cử phổ thông cho nam giới và các cuộc trưng cầu dân ý với nền cai trị độc đoán và một chính sách đối ngoại lẫy lừng. <b>Cavour</b> và <b>Bismarck</b> dùng chủ nghĩa dân tộc để mở rộng Piedmont và nước Phổ (7.3).</p>
      <p><b>Chủ nghĩa Liên Slav</b> dạy rằng các dân tộc Slav (người Nga, Ba Lan, Séc, Serbia và những dân tộc khác) là một gia đình; một Đại hội Slav họp ở Prague năm ${M.NATS.slavic}, và về sau những người Liên Slav ở Nga coi nước Nga là người bảo hộ của người Slav vùng Balkan chống lại người Ottoman và Áo-Hung.</p>
      <p><b>Chế độ quân chủ kép.</b> Chủ nghĩa dân tộc đe dọa nhiều nhất đế quốc Habsburg đa dân tộc. Bị Phổ đánh bại năm 1866, Hoàng đế Franz Joseph đạt <b>Thỏa hiệp (<i>Ausgleich</i>) năm ${M.NATS.ausgleich}</b> với người Magyar, dân tộc thiểu số lớn nhất của đế quốc: Áo và Hungary trở thành hai nhà nước có chung một quốc vương, một quân đội và một chính sách đối ngoại. Thỏa hiệp ổn định đế quốc nhờ chia sẻ quyền lực với người Hungary, nhưng người Séc, Ba Lan, Nam Slav, Romania và các dân tộc khác bị bỏ rơi. Năm 1910 người nói tiếng Đức chiếm ${lang("Đức")}% dân số và người nói tiếng Hungary chiếm ${lang("Hungary")}%: cộng lại còn thấp hơn một nửa nhiều.</p>
      <p><b>Chủ nghĩa bài Do Thái và chủ nghĩa Zion.</b> Người Do Thái ở Tây Âu giành được quyền công dân (Pháp 1791, Áo-Hung 1867, Đức 1871) và nhiều người hòa nhập vào đời sống dân tộc. Nhưng vào cuối thế kỷ, chủ nghĩa bài Do Thái kiểu chủng tộc mới coi người Do Thái là một chủng tộc xa lạ chứ không phải một tôn giáo. Đảng Xã hội Cơ Đốc của Adolf Stoecker ở Berlin (${M.NATS.stoecker}) và Karl Lueger, thị trưởng Vienna (${M.NATS.lueger[0]}–${M.NATS.lueger[1]}), giành phiếu bầu nhờ nó; ở Nga, các cuộc tàn sát người Do Thái nổ ra sau vụ ám sát Alexander II (${M.NATS.pogroms}). Ở Pháp, đại úy quân đội gốc Do Thái <b>Alfred Dreyfus</b> bị kết án oan về tội gián điệp năm ${M.NATS.dreyfus}; bức thư ngỏ “J’accuse…!” (“Tôi buộc tội…!”) của Émile Zola (${M.NATS.zola}) chia rẽ cả nước, và Dreyfus chỉ được minh oan năm ${M.NATS.dreyfusCleared}. Nhà báo <b>Theodor Herzl</b>, người đưa tin về vụ việc, kết luận rằng người Do Thái chỉ an toàn trong một nhà nước của riêng mình: cuốn <i>Nhà nước Do Thái</i> (${M.NATS.herzl}) và Đại hội Zion lần thứ nhất ở Basel (${M.NATS.basel}) đã sáng lập <b>chủ nghĩa Zion</b> chính trị, một chủ nghĩa dân tộc Do Thái.</p>
      <p>Hình vẽ: năm hình thức trên năm bệ đỡ, ${red('red')} những hình thức đã dựng nên các quốc gia, màu xám là chủ nghĩa dân tộc chủng tộc, ${blue('blue')} chủ nghĩa Zion; phía sau là các ngôn ngữ của Áo-Hung trong cuộc điều tra dân số năm 1910, ${red('red')} hai quốc gia của Thỏa hiệp.</p>`,
    cam: { target: [ST.nat, 1.6, 0], az: 0, el: 18, dist: 50 }, lit: 'state', look: {}, scene: 'nat',
    fig: "Các hình thức của chủ nghĩa dân tộc",
  },
  {
    kicker: '7.3', title: "Thống nhất quốc gia và căng thẳng ngoại giao", sub: "Cavour, Garibaldi, Bismarck và các liên minh",
    body: `
      <p class="lede">Nước Ý và nước Đức được thống nhất không phải bởi những người lý tưởng của năm 1848 mà bởi các chính khách bảo thủ dùng ngoại giao, chiến tranh và lá phiếu của nhân dân; nước Đức mới sau đó làm thay đổi cán cân quyền lực, và châu Âu chia thành hai phe vũ trang.</p>
      <p><b>Nước Ý.</b> <b>Bá tước Camillo di Cavour</b>, thủ tướng Piedmont-Sardinia, hiện đại hóa nền kinh tế và quân đội của vương quốc, gửi quân đến Crimea để giành một chỗ ngồi tại hòa hội, và năm ${M.ITALY.plombieres} bí mật thỏa thuận với Napoleon III tại Plombières cùng đánh Áo. Chiến tranh nổ ra năm ${M.ITALY.war}: sau các trận Magenta và Solferino, Piedmont giành được Lombardia, và năm 1860 các công quốc miền trung bỏ phiếu sáp nhập vào Piedmont; Pháp lấy Savoie và Nice làm cái giá. Rồi <b>Giuseppe Garibaldi</b>, nhà cộng hòa được lòng dân, đổ bộ lên Sicilia cùng khoảng ${n(M.ITALY.men)} tình nguyện quân, những “Áo Đỏ”, và chinh phục Vương quốc Hai Sicilia. Cavour cho quân đội Piedmont tiến xuống phía nam qua Lãnh thổ Giáo hoàng để gặp ông; Garibaldi trao những vùng đã chiếm cho vua Victor Emmanuel II. Các cuộc trưng cầu dân ý khép lại từng bước: ngày 21 tháng 10 năm 1860, ${pctYes('naples')}% cử tri ở miền nam đại lục và ${pctYes('sicily')}% ở Sicilia bỏ phiếu thuận, bằng cách bỏ phiếu công khai. <b>Vương quốc Ý</b> được tuyên bố thành lập năm ${M.ITALY.kingdom}; vương quốc lấy Venetia năm ${M.ITALY.venetia} (với tư cách đồng minh của Phổ) và Roma năm ${M.ITALY.rome}, khi quân Pháp rút đi để đánh Phổ.</p>
      <table class="data">
        <tr><th>trưng cầu dân ý, ngày 21 tháng 10 năm 1860</th><th>thuận</th><th>chống</th></tr>
        <tr><td>Napoli (đại lục)</td><td>${n(M.PLEBISCITE.naples.yes)}</td><td>${n(M.PLEBISCITE.naples.no)}</td></tr>
        <tr><td>Sicilia</td><td>${n(M.PLEBISCITE.sicily.yes)}</td><td>${n(M.PLEBISCITE.sicily.no)}</td></tr>
      </table>
      <p><b>Nước Đức.</b> Nước Phổ đã đứng đầu <b>Zollverein</b>, một liên minh thuế quan (${M.GERMANY.zollverein}), và có nền công nghiệp phát triển nhanh nhất nước Đức. <b>Otto von Bismarck</b>, thủ tướng Phổ từ ${M.GERMANY.bismarck}, bất chấp nghị viện tự do để mở rộng quân đội, tuyên bố rằng những vấn đề lớn của thời đại sẽ được quyết định không phải bằng diễn văn và biểu quyết đa số, sai lầm của năm 1848, mà bằng “sắt và máu”. <b>Realpolitik</b> của ông cần ba cuộc chiến ngắn: cùng Áo chống Đan Mạch (${M.GERMANY.denmark}), vì Schleswig và Holstein; chống Áo (${M.GERMANY.austria}), thắng ở Königgrätz trong bảy tuần, sau đó Phổ sáp nhập Hannover và các kẻ thù phía bắc khác rồi lập ra Liên bang Bắc Đức (${M.GERMANY.northConf}) với một Quốc hội Reichstag do dân bầu; và chống Pháp (${M.GERMANY.war[0]}–${M.GERMANY.war[1]}), bị khiêu khích bởi bức điện Ems do ông chỉnh sửa. Đường sắt, điện báo, súng trường nạp hậu và đại bác thép của Krupp đã giành chiến thắng. <b>Đế quốc Đức</b> được tuyên bố thành lập tại Versailles ngày 18 tháng 1 năm ${M.GERMANY.empire}; Pháp mất Alsace-Lorraine và phải trả ${M.GERMANY.indemnity} tỷ franc.</p>
      <p><b>Các liên minh của Bismarck.</b> Nước Đức giờ là cường quốc mạnh nhất châu Âu. Để giữ nền hòa bình có lợi cho mình, Bismarck cô lập nước Pháp đang nuôi ý định trả thù: <b>Liên minh Ba Hoàng đế</b> với Áo-Hung và Nga (${M.BISMARCK.league}), <b>Liên minh song phương</b> với Áo-Hung (${M.BISMARCK.dual}), <b>Liên minh ba bên</b> với Ý (${M.BISMARCK.triple}), và <b>Hiệp ước Tái bảo đảm</b> bí mật với Nga (${M.BISMARCK.reinsurance}). Kaiser Wilhelm II cách chức ông năm ${M.BISMARCK.dismissed} và để hiệp ước với Nga hết hiệu lực. Pháp và Nga liên minh (${M.ENTENTE.francoRussian}); hạm đội của Đức và nền ngoại giao vụng về của nước này đẩy Anh ra khỏi “sự biệt lập huy hoàng” để đến với <b>Hiệp ước Thân ái</b> (Entente Cordiale) với Pháp (${M.ENTENTE.cordiale}) và một thỏa thuận với Nga (${M.ENTENTE.angloRussian}): <b>Khối Hiệp ước ba bên</b>.</p>
      <p><b>Vùng Balkan.</b> Khi quyền lực Ottoman suy giảm, các dân tộc Balkan trỗi dậy. <b>Hội nghị Berlin</b> (${M.BALKAN.berlin}) làm cho Serbia, Montenegro và Romania độc lập, thu nhỏ Bulgaria mà Nga đã dựng nên, và cho Áo-Hung chiếm đóng Bosnia-Herzegovina. Việc Áo-Hung thôn tính Bosnia (${M.BALKAN.bosnia}) khiến Serbia phẫn nộ và hướng về Nga; trong các <b>cuộc chiến tranh Balkan</b> (${M.BALKAN.first}–${M.BALKAN.second}), các nước Balkan chiếm gần hết đất châu Âu của người Ottoman, rồi đánh nhau vì chiến lợi phẩm. Một nước Serbia lớn hơn đứng cạnh một Áo-Hung lo sợ, mỗi bên có một cường quốc chống lưng.</p>
      <p>Hình vẽ vẫn là tấm bản đồ ấy, ${M.ALLY.from}–${M.ALLY.to}: ${red('red')} nước Đức và các cường quốc liên minh với Đức mỗi năm, ${blue('blue')} Khối Hiệp ước, màu xám là một cường quốc bị cô lập hoặc chưa cam kết. Hãy xem nước Nga đổi phe trong những năm 1890–1894, và Pháp cùng Anh thoát khỏi thế biệt lập.</p>`,
    cam: { target: [ST.uni + 2, 0, 0.6], az: 0, el: 64, dist: 64 }, lit: 'triple', look: { ally: 1 }, scene: 'ally',
    fig: "Các liên minh, 1871–1914",
  },
  {
    kicker: '7.4', title: "Học thuyết Darwin, thuyết Darwin xã hội", sub: "chọn lọc tự nhiên và sự lạm dụng nó",
    body: `
      <p class="lede">Charles Darwin đưa ra một lời giải thích khoa học, duy vật về việc sinh vật thay đổi ra sao và con người xuất hiện thế nào; những người khác, trái với phần lớn điều ông viết, biến nó thành lời biện minh cho phân biệt chủng tộc, chiến tranh và đế quốc.</p>
      <p><b>Lý thuyết.</b> Trong chuyến đi của tàu HMS <i>Beagle</i> (${M.TREE.beagle[0]}–${M.TREE.beagle[1]}), Darwin thu thập hóa thạch và các loài, trong đó có chim sẻ và rùa khổng lồ ở quần đảo Galápagos; năm ${M.TREE.notebook} ông phác trong sổ tay một cây phân nhánh của sự tiến hóa. Đọc Malthus bàn về dân số, ông thấy rằng sinh vật được sinh ra nhiều hơn số có thể sống sót: những cá thể có biến dị hợp với môi trường sống sẽ sống đến tuổi sinh sản và truyền biến dị ấy lại. Qua thời gian dài, <b>chọn lọc tự nhiên</b> này hình thành các loài mới. Khi Alfred Russel Wallace đi đến cùng ý tưởng, các bài báo của hai người được đọc cùng nhau (${M.TREE.wallace}), và Darwin xuất bản <i>Nguồn gốc các loài</i> năm ${M.TREE.origin}. <i>Nguồn gốc loài người</i> (${M.TREE.descent}) đặt con người vào cùng cây ấy.</p>
      <blockquote>“Quan niệm này về sự sống thật hùng vĩ, với những sức mạnh khác nhau của nó, vốn được thổi vào một vài dạng hoặc vào một dạng duy nhất; và trong khi hành tinh này cứ quay vòng theo định luật hấp dẫn cố định, từ một khởi đầu đơn giản như thế, vô tận những dạng đẹp đẽ nhất và kỳ diệu nhất đã, và đang, tiến hóa.”<br>— Charles Darwin, <i>Nguồn gốc các loài</i>, ${M.TREE.origin}</blockquote>
      <p><b>Phản ứng.</b> Lý thuyết này không cần đến một đấng sáng tạo và khiến Trái Đất cổ xưa hơn nhiều so với cách đọc theo nghĩa đen của sách Sáng thế. Nhiều giáo sĩ công kích nó (giám mục Samuel Wilberforce tranh luận với Thomas Huxley, “con chó săn của Darwin”, ở Oxford năm 1860); những tín hữu Cơ Đốc khác thì hòa giải với nó. Nó củng cố niềm tin rằng khoa học, chứ không phải mặc khải, giải thích tự nhiên (7.5).</p>
      <p><b>Thuyết Darwin xã hội.</b> <b>Herbert Spencer</b>, người đặt ra cụm “kẻ thích nghi nhất tồn tại” (${M.TREE.spencer}), và những người khác áp dụng đấu tranh và chọn lọc vào xã hội loài người. Các nhà Darwin xã hội lập luận rằng cạnh tranh giữa cá nhân, quốc gia và chủng tộc là tự nhiên và tốt: người nghèo là “kém thích nghi”, nên phúc lợi chỉ làm yếu chủng tộc; các quốc gia mạnh nên thống trị quốc gia yếu; chiến tranh là phép thử sức thích nghi của quốc gia. Người anh họ của Darwin là Francis Galton đặt ra thuật ngữ <b>ưu sinh học</b> (${M.TREE.galton}), ý tưởng cải thiện một quần thể bằng cách kiểm soát ai được sinh con. Những ý tưởng này nuôi dưỡng thuyết chủng tộc, chủ nghĩa bài Do Thái (7.2) và những tuyên bố về ưu thế văn hóa và chủng tộc đã biện minh cho đế quốc (7.6).</p>
      <table class="data">
        <tr><th>Khoa học của Darwin</th><th>Thuyết Darwin xã hội</th></tr>
        <tr><td>mô tả loài thay đổi qua các thế hệ như thế nào</td><td>quy định xã hội nên cư xử ra sao</td></tr>
        <tr><td>sức thích nghi: để lại con cái trong một môi trường nhất định</td><td>sức thích nghi: của cải, quyền lực, “chủng tộc”</td></tr>
        <tr><td>bằng chứng: hóa thạch, nhân giống, địa lý phân bố của các loài</td><td>phép loại suy, ít bằng chứng</td></tr>
      </table>
      <p><b>Đọc một nguồn sử liệu.</b> Một bức biếm họa hay bài diễn văn theo thuyết Darwin xã hội cho bạn biết tác giả muốn người đọc tin điều gì về cạnh tranh, giai cấp hay chủng tộc, và là bằng chứng tốt về thái độ của thời đó; nhưng là bằng chứng kém về sinh học.</p>
      <p>Hình vẽ là một cây phân nhánh tiến hóa mọc lên từng tầng: các cành màu mực, ${red('red')} một đường từ tổ tiên chung đến một loài còn sống, màu xám là những đường đã tuyệt chủng; bên cạnh là cuốn sách của Darwin và của Spencer.</p>`,
    cam: { target: [ST.tree + 2.5, 3.6, 0], az: 0, el: 12, dist: 48 }, lit: 'lineage', look: {}, scene: 'tree',
    fig: "Cây sự sống",
  },
  {
    kicker: '7.5', title: "Thời đại tiến bộ và tính hiện đại", sub: "chủ nghĩa thực chứng, rồi cái phi lý trí và cái tương đối",
    body: `
      <p class="lede">Trong phần lớn thế kỷ, người châu Âu có học tin vào lý trí và khoa học để giải thích tự nhiên và cải thiện xã hội. Đến năm 1900, các triết gia, một nhà tâm lý học và các nhà vật lý bắt đầu lập luận rằng con người bị chi phối bởi cái phi lý trí, và ngay cả vật lý cũng không cho một bức tranh cố định, khách quan về thế giới: đó là khởi đầu của <b>chủ nghĩa hiện đại</b>.</p>
      <p><b>Chủ nghĩa thực chứng và tiến bộ.</b> <i>Giáo trình triết học thực chứng</i> (1830–1842) của <b>Auguste Comte</b> dạy rằng tri thức đi qua các giai đoạn tôn giáo và triết học để đến giai đoạn cuối cùng là khoa học (“thực chứng”), và một khoa học về xã hội, mà ông gọi là xã hội học, có thể tìm ra các quy luật của nó. Thuyết vi trùng (Louis Pasteur, thập niên 1860), phẫu thuật vô trùng (Joseph Lister, ${M.SCIENCE.lister}), bảng tuần hoàn, điện và thép dường như chứng minh điều đó. Karl Marx gọi chủ nghĩa xã hội của mình là khoa học; các tiểu thuyết gia hiện thực nghiên cứu xã hội như các nhà khoa học (7.8).</p>
      <p><b>Cái phi lý trí.</b> Các nhà tư tưởng sau đó nhấn mạnh bản năng, ý chí và đấu tranh hơn lý trí:</p>
      <table class="data">
        <tr><th>năm</th><th>ai</th><th>ý tưởng</th></tr>
        ${M.IDEAS.filter(d => d.side === 'new').map(d => `<tr><td>${Math.floor(d.y)}</td><td>${d.who}</td><td>${d.what}</td></tr>`).join('')}
      </table>
      <p><b>Friedrich Nietzsche</b> tuyên bố “Thượng đế đã chết”, công kích đạo đức Cơ Đốc và đạo đức trung lưu là đạo đức nô lệ, và ca ngợi ý chí quyền lực cùng “siêu nhân” sẽ tự tạo ra giá trị của mình. <b>Henri Bergson</b> coi trọng trực giác và một sức sống hơn là phân tích. <b>Georges Sorel</b> lập luận rằng công nhân cần một huyền thoại, cuộc tổng bãi công, và bạo lực để thúc đẩy họ, chứ không cần những chương trình có lý lẽ. Những ý tưởng như vậy nuôi dưỡng niềm tin rằng xung đột và đấu tranh dẫn đến tiến bộ.</p>
      <p><b>Freud.</b> Bác sĩ người Vienna <b>Sigmund Freud</b>, trong <i>Diễn giải giấc mơ</i> (đề năm 1900), mô tả một tâm trí phần lớn bị chính nó che giấu: những ham muốn và ký ức vô thức, nhiều thứ liên quan tình dục và từ thời thơ ấu, giằng co với cái tôi có ý thức và với lương tâm, rồi trồi lên trong giấc mơ, những lỗi lỡ lời và chứng loạn thần kinh. Phân tâm học biến cái phi lý trí thành một phần của bản tính con người.</p>
      <p><b>Vật lý học mới.</b> Các định luật Newton hình dung vũ trụ như một cỗ máy đồng hồ, với không gian và thời gian tuyệt đối, và vật chất có thể đo chính xác. Tia X (${M.SCIENCE.xrays}) và phóng xạ (Becquerel ${M.SCIENCE.becquerel}; Marie và Pierre Curie) cho thấy nguyên tử không đặc và không bất biến; <b>Max Planck</b> đề xuất (1900) rằng năng lượng đến theo từng gói, các lượng tử, khởi đầu của <b>cơ học lượng tử</b>; thuyết tương đối hẹp của <b>Albert Einstein</b> (${idea('einstein').y}) làm cho thời gian và không gian trở nên tương đối đối với người quan sát. Vật lý Newton vẫn đúng với những vật thường ngày, nhưng không còn được coi là mô tả cuối cùng, khách quan về tự nhiên.</p>
      <p>Hình vẽ: ${red('red')} cỗ máy đồng hồ của Newton, một mô hình thái dương hệ có các quỹ đạo bắt đầu chao đảo khi thế kỷ khép lại, và ${blue('blue')} bề mặt tâm trí Freud, phần lớn nằm bên dưới; trên đường thời gian, mỗi ý tưởng trồi lên vào năm của nó, ${red('red')} những ý tưởng tự tin, ${blue('blue')} những ý tưởng gây bất an.</p>`,
    cam: { target: [ST.mod + 0.5, 0.8, 1.2], az: 0, el: 22, dist: 50 }, lit: 'orrery', look: {}, scene: 'mod',
    fig: "Từ chắc chắn đến hoài nghi",
  },
  {
    kicker: '7.6', title: "Chủ nghĩa đế quốc mới: động cơ và phương thức", sub: "vì sao châu Âu chinh phục, và bằng cách nào",
    body: `
      <p class="lede">Từ khoảng năm 1870, các cường quốc châu Âu chiếm phần lớn châu Phi và một phần lớn châu Á trong một cơn bùng nổ chinh phục, gọi là <b>Chủ nghĩa đế quốc mới</b>. Họ muốn có thị trường, nguyên liệu và uy tín; họ tự nhủ đó là bổn phận khai hóa; và vũ khí, tàu thuyền, thuốc men mới khiến việc đó trở nên rẻ.</p>
      <p><b>Động cơ.</b></p>
      <table class="data">
        <tr><th>động cơ</th><th>ví dụ</th></tr>
        <tr><td>kinh tế: nguyên liệu, thị trường, đầu tư</td><td>cao su, dầu cọ, bông, đồng, vàng và kim cương; nơi tiêu thụ hàng hóa nhà máy và vốn</td></tr>
        <tr><td>chiến lược và kình địch giữa các quốc gia</td><td>Anh bảo vệ con đường tới Ấn Độ (Ai Cập, Suez, mũi Hảo Vọng); Pháp khôi phục uy tín sau 1871; Đức và Ý muốn có thuộc địa như một cường quốc phải có; các trạm tiếp than cho hải quân chạy hơi nước</td></tr>
        <tr><td>ưu thế văn hóa và chủng tộc</td><td><i>mission civilisatrice</i> (sứ mệnh khai hóa) của Pháp; bài thơ “Gánh nặng của người da trắng” của Kipling (1899); thuyết Darwin xã hội; các nhà truyền giáo</td></tr>
      </table>
      <p>Tại <b>Hội nghị Berlin</b> (${M.BERLIN_CONF.from}–${M.BERLIN_CONF.to}), do Bismarck triệu tập, ${M.BERLIN_CONF.powers} quốc gia, và không có người châu Phi nào, đặt ra luật lệ cho việc tuyên bố chủ quyền châu Phi: một yêu sách cần có “sự chiếm đóng hiệu quả”. Khoảng ${M.AFR.share1870}% châu Phi nằm dưới sự cai trị của châu Âu năm 1870 và khoảng ${M.AFR.share1914}% vào năm 1914. Trong khi đó, các thuộc địa cũ của châu Âu ở châu Mỹ đã thoát về chính trị, nhưng chưa thoát về kinh tế: châu Mỹ Latinh vẫn bán nguyên liệu cho Anh và vay mượn từ Anh.</p>
      <table class="data">
        <tr><th>năm</th>${M.LANDSHARE.map(([y]) => `<th>${y}</th>`).join('')}</tr>
        <tr><td>đất do người châu Âu và hậu duệ của họ nắm giữ</td>${M.LANDSHARE.map(([, p]) => `<td>${p}%</td>`).join('')}</tr>
      </table>
      <p>(Số liệu của D. K. Fieldhouse, do Daniel Headrick dẫn; họ tính cả châu Mỹ.)</p>
      <p><b>Phương thức: vũ khí.</b> Đạn Minié (${M.TECH.minie}), một loại đạn cho súng hỏa mai có rãnh xoắn; súng trường nạp hậu, nạp nhanh khi nằm; và <b>súng Maxim</b> (${M.TECH.maxim}), khẩu súng máy hoàn toàn tự động đầu tiên. Tại Omdurman ở Sudan (${M.OMDURMAN.y}) khoảng ${n(M.OMDURMAN.sudaneseDead[0])}–${n(M.OMDURMAN.sudaneseDead[1])} người Sudan bị giết (các ước tính khác nhau) so với khoảng ${M.OMDURMAN.britishDead} người Anh và Ai Cập chết.</p>
      <p><b>Thông tin liên lạc và vận tải.</b> Tàu hơi nước và pháo thuyền trên sông chở quân vào sâu trong nội địa; kênh đào Suez (${M.TECH.suez}) rút ngắn chuyến đi tới Ấn Độ; đường sắt mở ra các vùng nội địa; điện báo cho phép London và Paris chỉ huy các thuộc địa xa xôi trong vài giờ; nhiếp ảnh mang hình ảnh đế quốc về quê nhà.</p>
      <p><b>Y học.</b> <b>Quinine</b> (được tách ra năm ${M.TECH.quinine}) bảo vệ người châu Âu khỏi sốt rét, nên vùng nhiệt đới châu Phi không còn là “nấm mồ của người da trắng”; thuyết vi trùng của Pasteur, thuốc sát trùng và gây mê, cùng các công trình y tế công cộng làm giảm số ca tử vong ở các thị trấn và quân đội thuộc địa.</p>
      <p>Hình vẽ là cuộc tranh giành từng ô một, ${M.AFR.from}–${M.AFR.to}: ${red('red')} sự cai trị của Anh, ${blue('blue')} của Pháp, màu xám là các cường quốc khác (vua Bỉ, Đức, Bồ Đào Nha, Ý, Tây Ban Nha); màu giấy là Ethiopia và Liberia, vẫn độc lập năm 1914.</p>`,
    cam: { target: [ST.afr, 0, 0.6], az: 0, el: 64, dist: 74 }, lit: 'britain', look: {}, scene: 'afr',
    fig: "Cuộc tranh giành châu Phi, 1870–1914",
  },
  {
    kicker: '7.7', title: "Tác động toàn cầu của chủ nghĩa đế quốc", sub: "kình địch, tranh luận và kháng cự",
    body: `
      <p class="lede">Đế quốc làm thay đổi châu Âu cũng như những vùng đất nó cai trị: nó làm căng các liên minh, chia rẽ dư luận trong nước, thay đổi điều các họa sĩ vẽ, và gây ra sự kháng cự mà đến năm 1914 đang biến thành chủ nghĩa dân tộc hiện đại.</p>
      <p><b>Căng thẳng ngoại giao.</b> Sự kình địch thuộc địa nhiều lần đưa các cường quốc đến sát bờ chiến tranh. Tại <b>Fashoda</b> trên thượng lưu sông Nile (${ans('fashoda').y}), một đạo quân Anh gặp một toán quân Pháp nhỏ; Pháp lùi bước, rồi chọn tình hữu nghị với Anh (1904). Trong các <b>cuộc khủng hoảng Maroc</b>, Đức cố phá vỡ tình hữu nghị đó: Wilhelm II đổ bộ lên Tangier (${ans('tangier').y}) để ủng hộ nền độc lập của Maroc, nhưng tại Hội nghị Algeciras (1906) chỉ có Áo-Hung ủng hộ Đức; khi một pháo thuyền Đức đến Agadir (${ans('agadir').y}), Anh lại đứng về phía Pháp. Mỗi cuộc khủng hoảng siết chặt Hiệp ước Thân ái và làm sâu thêm nỗi sợ bị bao vây của Đức.</p>
      <p><b>Tranh luận trong nước.</b> Chủ nghĩa đế quốc được ưa chuộng bởi các liên đoàn dân tộc chủ nghĩa, như Liên đoàn Liên Đức (${M.DEBATE.panGerman}), và bởi báo chí giá rẻ; những người khác thì công kích nó. Nhà kinh tế người Anh <b>J. A. Hobson</b> (<i>Chủ nghĩa đế quốc: một nghiên cứu</i>, ${M.DEBATE.hobson}) lập luận rằng đế quốc phục vụ các nhà đầu tư chứ không phải quốc gia; <b>Lenin</b> (<i>Chủ nghĩa đế quốc, giai đoạn tột cùng của chủ nghĩa tư bản</i>, ${M.DEBATE.lenin}) gọi nó là giai đoạn cuối của chủ nghĩa tư bản. <b>Hội Cải cách Congo</b> (${M.DEBATE.congoReform}) vạch trần lao động cưỡng bức và việc chặt tay chân ở Congo của vua Leopold II, và Bỉ lấy thuộc địa ấy khỏi tay ông năm 1908. Chiến tranh Boer (${M.DEBATE.boer[0]}–${M.DEBATE.boer[1]}), với các trại tập trung, làm lung lay lòng tự tin của nước Anh.</p>
      <p><b>Văn hóa.</b> Những cuộc gặp gỡ với các dân tộc khác làm thay đổi nghệ thuật châu Âu: tranh in Nhật Bản truyền cảm hứng cho các họa sĩ Ấn tượng và Van Gogh, Gauguin vẽ Tahiti, và những chiếc mặt nạ châu Phi định hình chủ nghĩa Lập thể của Picasso (7.8). Các cuộc triển lãm và tiểu thuyết như <i>Trái tim bóng tối</i> (1899) của Conrad mang đế quốc về quê nhà.</p>
      <p><b>Các phản ứng trước đế quốc.</b></p>
      <table class="data">
        <tr><th>năm</th><th>nơi</th><th>sự kiện</th></tr>
        ${M.ANSWERS.filter(a => a.kind === 'resist').map(a => `<tr><td>${a.y}</td><td>${a.name}</td><td>${a.text}</td></tr>`).join('')}
      </table>
      <p>Đặc biệt khi người ngoài châu Âu học được các ý niệm phương Tây về tự do và dân tộc, họ quay chúng lại chống những kẻ thống trị mình: Quốc đại Ấn Độ (${ans('congress').y}) đòi quyền tự trị; Nhật Bản hiện đại hóa kinh tế, quân đội và chính quyền sau <b>Duy tân Minh Trị</b> (${ans('meiji').y}), đánh bại Trung Quốc (1895) và Nga (1905), và cho thấy một quốc gia ngoài châu Âu có thể sánh ngang các cường quốc.</p>
      <p>Hình vẽ là thế giới năm 1914: ${red('red')} sự cai trị của Anh, ${blue('blue')} của Pháp, màu xám là các cường quốc châu Âu khác; các chiếc ghim màu mực nhô lên ở những câu trả lời trước đế quốc, các chiếc màu giấy ở những cuộc khủng hoảng giữa các cường quốc.</p>`,
    cam: { target: [ST.emp, 0, 0.4], az: 0, el: 76, dist: 82 }, lit: 'answers', look: {}, scene: 'emp',
    fig: "Các đế quốc châu Âu năm 1914",
  },
  {
    kicker: '7.8', title: "Văn hóa và nghệ thuật thế kỷ 19", sub: "Chủ nghĩa Lãng mạn, chủ nghĩa Hiện thực, nghệ thuật hiện đại",
    body: `
      <p class="lede">Nghệ thuật thế kỷ 19 dao động giữa cảm xúc và sự thật: các nghệ sĩ Lãng mạn phá vỡ quy tắc cổ điển để vẽ cảm xúc, thiên nhiên và dân tộc; các nghệ sĩ Hiện thực cho thấy những con người bình thường và các vấn đề xã hội; còn các nghệ sĩ hiện đại bỏ lại sự tái hiện, thường khiến công chúng phẫn nộ.</p>
      <p><b>Chủ nghĩa Lãng mạn</b> (khoảng 1800–1850) bác bỏ lý trí lạnh lùng của thời Khai sáng và các quy tắc của chủ nghĩa Tân cổ điển, để chuộng cảm xúc, trực giác, thiên nhiên, cá nhân, cái siêu nhiên và quá khứ dân tộc. Các họa sĩ: <i>Ngày 3 tháng 5 năm 1808</i> của Francisco Goya (${M.ARTS.goya}); những nhân vật đơn độc trước phong cảnh mênh mông của Caspar David Friedrich (<i>Người lữ khách trên biển mây</i>, khoảng ${M.ARTS.wanderer}); những cơn bão và hơi nước của J. M. W. Turner; miền quê của John Constable (<i>Xe chở cỏ khô</i>, ${M.ARTS.hayWain}); <i>Nữ thần Tự do dẫn dắt nhân dân</i> của Eugène Delacroix (${M.ARTS.liberty}). Các nhà soạn nhạc kéo giãn các hình thức cổ điển để diễn đạt cảm xúc và dân tộc: Bản giao hưởng số 9 của Beethoven (${M.ARTS.ninth}), các điệu mazurka Ba Lan của Chopin, các vở opera về thần thoại Đức của Wagner, Tchaikovsky. Các nhà văn đáp lại cuộc cách mạng Pháp và cách mạng công nghiệp: Wordsworth và Coleridge (<i>Lyrical Ballads</i>, ${M.ARTS.lyrical}), Goethe, Byron (người đã chết vì nền độc lập của Hy Lạp), Percy Shelley, Keats, <i>Frankenstein</i> của Mary Shelley (${M.ARTS.frankenstein}), một lời cảnh báo về khoa học không bị kiềm chế, và Victor Hugo.</p>
      <p><b>Chủ nghĩa Hiện thực</b> (khoảng 1840–1880) nối tiếp những thất bại của năm 1848 và sự trỗi dậy của khoa học và công nghiệp: các nghệ sĩ và nhà văn muốn khắc họa cuộc sống đúng như nó vốn có, đặc biệt là đời sống của công nhân và nông dân, và vạch trần các vấn đề xã hội. <i>Những người đập đá</i> của Gustave Courbet (${M.ARTS.stoneBreakers}); <i>Những người mót lúa</i> của Jean-François Millet (${M.ARTS.gleaners}); các tranh biếm họa chính trị gia và luật sư của Honoré Daumier; tiểu thuyết của Balzac, Charles Dickens (<i>Hard Times</i>, ${M.ARTS.hardTimes}), George Eliot (Mary Ann Evans), Dostoevsky (<i>Tội ác và hình phạt</i>, ${M.ARTS.crime}), Tolstoy (<i>Chiến tranh và hòa bình</i>, ${M.ARTS.war}), Thomas Hardy, và Émile Zola, với <i>Germinal</i> (${M.ARTS.germinal}) viết về một cuộc đình công của thợ mỏ than.</p>
      <p><b>Nghệ thuật hiện đại</b> chuyển từ tái hiện sang chủ quan, trừu tượng và biểu cảm:</p>
      <table class="data">
        <tr><th>trào lưu</th><th>nghệ sĩ</th><th>điều mới</th></tr>
        <tr><td>Chủ nghĩa Ấn tượng (triển lãm đầu tiên ${M.ARTS.firstShow})</td><td>Claude Monet, Edgar Degas</td><td>ánh sáng và khoảnh khắc thoáng qua, bằng những nét cọ nhanh còn thấy rõ, thường vẽ ngoài trời; cái tên này vốn để chế giễu bức <i>Ấn tượng, mặt trời mọc</i> (${M.ARTS.sunrise}) của Monet</td></tr>
        <tr><td>Chủ nghĩa Hậu Ấn tượng</td><td>Paul Cézanne, Vincent van Gogh</td><td>cấu trúc và cảm xúc: những khối đặc của Cézanne, màu sắc xoáy cuộn của Van Gogh (<i>Đêm đầy sao</i>, ${M.ARTS.starry})</td></tr>
        <tr><td>Chủ nghĩa Dã thú (${M.ARTS.fauves})</td><td>Henri Matisse</td><td>màu thuần khiết, phi tự nhiên để biểu cảm</td></tr>
        <tr><td>Chủ nghĩa Lập thể (từ ${M.ARTS.demoiselles})</td><td>Pablo Picasso, Georges Braque</td><td>vật thể bị chia thành các mặt phẳng, được nhìn từ nhiều phía cùng lúc</td></tr>
      </table>
      <p>Nhiều khán giả tin rằng nghệ thuật nên thể hiện những giá trị chung, lý tưởng hóa như cái đẹp và lòng yêu nước, nên họ bị khiêu khích: các nhà phê bình chế giễu các họa sĩ Ấn tượng, và buổi ra mắt vở <i>Lễ Xuân</i> của Stravinsky ở Paris (${M.ARTS.rite}) kết thúc trong náo loạn.</p>
      <p>Hình vẽ: bốn giá vẽ được vẽ lần lượt, một bức Lãng mạn, một bức Hiện thực, một bức Ấn tượng và một bức Lập thể, ${red('red')} trên mỗi bức là thứ mà nó nói về.</p>`,
    cam: { target: [ST.art, 1.9, 0], az: 0, el: 10, dist: 49 }, lit: 'monet', look: {}, scene: 'art',
    fig: "Bốn giá vẽ",
  },
  {
    kicker: '7.9', title: "Quan hệ nhân quả trong các quan điểm và phát triển chính trị thế kỷ 19", sub: "chủ nghĩa dân tộc, đế quốc và con đường dẫn đến 1914",
    body: `
      <p class="lede">Giải thích quan hệ nhân quả nghĩa là phân biệt nguyên nhân chính với nguyên nhân phụ và lần theo các hệ quả đến những hệ quả của chính chúng. Chương 7 hỏi các phong trào dân tộc chủ nghĩa và đế quốc chủ nghĩa đã ảnh hưởng thế nào đến sự ổn định của châu Âu và thế giới: phần lớn là làm suy yếu nó.</p>
      <table class="data">
        <tr><th>nguyên nhân</th><th>hệ quả</th></tr>
        <tr><td>việc cuộc dàn xếp Vienna đàn áp những người theo chủ nghĩa tự do và chủ nghĩa dân tộc</td><td>các cuộc cách mạng năm 1820, 1830 và 1848</td></tr>
        <tr><td>thất bại của 1848; Chiến tranh Crimea làm tan vỡ Hệ thống hòa hợp</td><td>thống nhất bằng Realpolitik: Cavour, Garibaldi, Bismarck</td></tr>
        <tr><td>một nước Đức thống nhất, công nghiệp hóa</td><td>một cán cân quyền lực mới; các liên minh của Bismarck nhằm cô lập Pháp</td></tr>
        <tr><td>việc Bismarck bị cách chức (1890), hạm đội của Đức và <i>Weltpolitik</i></td><td>Liên minh Pháp-Nga, Hiệp ước Thân ái, Khối Hiệp ước ba bên</td></tr>
        <tr><td>công nghiệp, chủ nghĩa dân tộc, thuyết Darwin xã hội, công nghệ mới</td><td>Chủ nghĩa đế quốc mới; các cuộc khủng hoảng thuộc địa (Fashoda, Maroc)</td></tr>
        <tr><td>sự suy tàn của Ottoman và chủ nghĩa dân tộc Balkan</td><td>các cuộc khủng hoảng 1878, 1908, 1912–1913, và Sarajevo, 1914</td></tr>
        <tr><td>Darwin, vật lý học mới, Freud, Nietzsche</td><td>sự hoài nghi lý trí và tri thức khách quan: chủ nghĩa hiện đại</td></tr>
      </table>
      <p><b>Cân nhắc các nguyên nhân.</b> Chủ nghĩa dân tộc vừa dựng nên vừa phá vỡ các quốc gia: nó thống nhất Ý và Đức nhưng đe dọa Áo-Hung và Đế quốc Ottoman bằng nguy cơ tan rã. Chủ nghĩa đế quốc xuất khẩu các cuộc kình địch của châu Âu nhưng cũng một thời gian cho chúng một lối thoát xa châu Âu; sau năm 1900 các cuộc khủng hoảng ở hải ngoại dội ngược vào các liên minh trong nước. Hệ thống liên minh vốn nhằm ngăn chiến tranh; đến năm 1914 nó có nghĩa là một cuộc tranh cãi giữa Áo-Hung và Serbia có thể lôi kéo mọi cường quốc.</p>
      <p><b>Sự liên tục và thay đổi.</b> Cân bằng quyền lực, chế độ quân chủ triều đại và ngoại giao giữa các cường quốc tồn tại từ 1815 đến 1914; điều thay đổi là sức mạnh của chính trị quần chúng, chủ nghĩa dân tộc và sức mạnh công nghiệp đứng sau chúng.</p>
      <p>Hình vẽ là cả thế kỷ trên một đường thẳng: mỗi sự kiện nhô lên vào năm của nó trong hàng của nó, ${red('red')} dân tộc và thống nhất, ${blue('blue')} liên minh và đế quốc, màu xám là tư tưởng và nghệ thuật, và các vòng cung nối nguyên nhân với hệ quả.</p>`,
    cam: { target: [ST.cause - 1.2, 0.6, -3.4], az: 0, el: 58, dist: 112 }, lit: 'causes', look: {}, scene: 'cause',
    fig: "Cả thế kỷ trên một đường thẳng",
  },
];

const ev = (y, list, f) => { const e = f(y); return e ? `${Math.floor(e.y)}: ${e.text}` : '—'; };
const latest = (pow, s) => { const y = M.afrYear(s.c), r = M.afrLatest(pow, y); return [['year', `${Math.round(y)}`], ['latest', r ? `${r.name} (${r.d0})` : '—']]; };
const step = (side, s) => { const y = M.uniYear(s.c), done = M.STEPS.filter(r => r.side === side && r.d0 <= y); return [['year', `${Math.floor(y)}`], ['latest', done.length ? done[done.length - 1].name : '—']]; };
const bloc = (k, s) => { const y = M.allyYear(s.c); return Object.entries(M.POWERS).filter(([p]) => M.blocOf(p, y) === k).map(([, p]) => p.name).join(', ') || 'none'; };

export const PLATES = {
  italy: { text: "Nước Ý, thống nhất quanh Vương quốc Sardinia (Piedmont): Lombardia (1859), các công quốc miền trung (1860), miền nam do Garibaldi chiếm cùng Marche và Umbria (1860), Venetia (1866), Roma (1870). Savoie và Nice thuộc về Pháp năm 1860.", facts: s => step('it', s) },
  germany: { text: "Nước Đức, thống nhất quanh nước Phổ: Schleswig-Holstein (1864), Hannover và các quốc gia phía bắc bị sáp nhập (1866), Liên bang Bắc Đức (1867), các quốc gia phía nam và Alsace-Lorraine (1871).", facts: s => step('de', s) },
  austria: { text: "Đế quốc Áo: bị Pháp và Piedmont đánh bại năm 1859 và bị Phổ đánh bại năm 1866, mất Lombardia và Venetia và bị loại khỏi nước Đức; Trentino và Trieste vẫn thuộc Áo (“vùng đất Ý chưa được giải phóng”).", facts: () => [["Solferino", '1859'], ["Königgrätz", '1866'], ["Thỏa hiệp", `${M.NATS.ausgleich}`]] },
  uniplaces: { text: "Turin, thủ đô của Piedmont; Marsala, nơi Nghìn Người đổ bộ; Roma; Berlin; Königgrätz (1866); Sedan, nơi Napoleon III đầu hàng (1870).", facts: s => [['latest', ev(M.uniYear(s.c), M.UNI_EVENTS, M.uniEvent)]] },
  triple: { text: "Nước Đức và các đối tác: Liên minh Ba Hoàng đế của Bismarck (1873), Liên minh song phương (1879), Liên minh ba bên (1882) và Hiệp ước Tái bảo đảm (1887); sau năm 1890 là Liên minh ba bên gồm Đức, Áo-Hung và Ý.", facts: s => [['year', `${Math.floor(M.allyYear(s.c))}`], ["liên minh với Đức", bloc('red', s)]] },
  entente: { text: "Khối Hiệp ước: Liên minh Pháp-Nga (1894), Hiệp ước Thân ái (1904), Hiệp ước Anh-Nga (1907).", facts: s => [['year', `${Math.floor(M.allyYear(s.c))}`], ["Khối Hiệp ước", bloc('blue', s)]] },
  isolated: { text: "Các cường quốc không có đối tác: Pháp, bị Bismarck cô lập cho đến 1894; Anh, trong “sự biệt lập huy hoàng” cho đến 1904; Nga, bị bỏ rơi năm 1890.", facts: s => [['year', `${Math.floor(M.allyYear(s.c))}`], ['isolated', bloc('dark', s)]] },
  crises: { text: "Hội nghị Berlin (1878), cuộc khủng hoảng Maroc lần thứ nhất ở Tangier (1905), việc thôn tính Bosnia (1908), các cuộc chiến tranh Balkan (1912–1913) và vụ ám sát ở Sarajevo (1914).", facts: s => [['latest', ev(M.allyYear(s.c), M.ALLY_EVENTS, M.allyEvent)]] },
  austria15: { text: "Đế quốc Áo năm 1815: người Đức, Magyar, Séc, Ba Lan, Ý, Nam Slav và nhiều dân tộc khác dưới một triều đại, đó là lý do Metternich sợ chủ nghĩa dân tộc nhất.", facts: () => [['chancellor', "Metternich, đến 1848"], ["Các Sắc lệnh Karlsbad", `${M.VIENNA.carlsbad}`]] },
  greatpowers: { text: "Các cường quốc còn lại của Hệ thống hòa hợp: Anh, Pháp (được kết nạp lại năm 1818), Phổ và Nga.", facts: () => [["Hội nghị Viên", `${M.VIENNA.from}–${M.VIENNA.to}`]] },
  ottoman: { text: "Đế quốc Ottoman, đang suy tàn: Hy Lạp giành độc lập năm 1830, Serbia và các công quốc Romania giành quyền tự trị; sự yếu kém của đế quốc, “Vấn đề phương Đông”, lôi kéo các cường quốc vào.", facts: () => [['Greece', "độc lập năm 1830"]] },
  revolts: { text: "Các cuộc nổi dậy chống trật tự Vienna: 1820–1825 (Tây Ban Nha, Napoli, Hy Lạp, những người Tháng Chạp), 1830 (Paris, Brussels, Warsaw), 1848–1849 (khắp Trung Âu).", facts: s => { const r = M.ctxEvent(M.ctxYear(s.c)); return r ? [[`${Math.floor(r.y)}`, r.name], ['', r.text]] : [['from', `${M.CTX.from}`]]; } },
  crimea: { text: `Chiến tranh Crimea (${M.CRIMEA.from}–${M.CRIMEA.to}): Nga chống Ottoman, Anh và Pháp, và từ ${M.CRIMEA.piedmont} cả Piedmont; Sevastopol thất thủ sau một cuộc vây hãm dài. Nó chấm dứt Hệ thống hòa hợp châu Âu.`, facts: () => [['treaty', M.CRIMEA.treaty]] },
  romantic: { text: "Chủ nghĩa dân tộc lãng mạn: dân tộc như một tinh thần sống, tìm thấy trong truyện dân gian, bài hát và ngôn ngữ. Các bài diễn văn của Fichte (1807–1808); truyện của anh em Grimm (1812).", facts: () => [["Anh em Grimm", `${M.NATS.grimm}`]] },
  liberal: { text: "Chủ nghĩa dân tộc tự do: các dân tộc tự do dưới hiến pháp, có nghị viện dân cử và các quyền. Mazzini sáng lập phong trào Nước Ý Trẻ năm 1831.", facts: () => [["Nước Ý Trẻ", `${M.NATS.mazzini}`]] },
  state: { text: "Chủ nghĩa dân tộc bảo thủ: Napoleon III, Cavour và Bismarck dùng trưng cầu dân ý, bầu cử và chiến tranh để củng cố nhà nước, gộp các quốc gia nhỏ dưới một ngai vàng.", facts: () => [['Italy', `${M.ITALY.kingdom}`], ['Germany', `${M.GERMANY.empire}`]] },
  racial: { text: "Chủ nghĩa dân tộc chủng tộc và sô-vanh: dân tộc như một chủng tộc có kẻ thù ngay trong nước; chủ nghĩa bài Do Thái mới của Stoecker và Lueger; vụ Dreyfus (1894–1906).", facts: () => [["Dreyfus bị kết án", `${M.NATS.dreyfus}`], ['“J’accuse…!”', `${M.NATS.zola}`]] },
  zion: { text: "Chủ nghĩa Zion: chủ nghĩa dân tộc Do Thái, đáp lại chủ nghĩa bài Do Thái. Cuốn Nhà nước Do Thái của Herzl (1896); Đại hội Zion lần thứ nhất ở Basel (1897).", facts: () => [["Nhà nước Do Thái", `${M.NATS.herzl}`], ["Basel", `${M.NATS.basel}`]] },
  langs: { text: "Các ngôn ngữ của Áo-Hung trong cuộc điều tra dân số năm 1910, tính theo phần trăm toàn bộ dân số. Thỏa hiệp năm 1867 chia sẻ quyền lực giữa người nói tiếng Đức và người nói tiếng Hungary, cộng lại chưa đến một nửa.", facts: () => M.AH1910.langs.slice(0, 5).map(([k]) => [k, `${lang(k)}%`]) },
  tree: { text: "Cây của Darwin: mọi loài đều hậu duệ, có biến đổi, từ các tổ tiên chung; chọn lọc tự nhiên giữ lại những biến dị hợp với từng môi trường.", facts: () => [["bản phác trong sổ tay", `${M.TREE.notebook}`], ["Nguồn gốc", `${M.TREE.origin}`]] },
  lineage: { text: "Một đường tiến hóa, từ tổ tiên chung đến một loài còn sống. Nguồn gốc loài người (1871) đặt con người vào cùng cây ấy.", facts: () => [["Nguồn gốc loài người", `${M.TREE.descent}`]] },
  extinct: { text: "Những đường đã tuyệt chủng: hầu hết các loài từng sống đều đã tuyệt chủng, được biết đến qua hóa thạch.", facts: () => [['evidence', "hóa thạch, nhân giống, địa lý phân bố của các loài"]] },
  origin: { text: "Nguồn gốc các loài (1859): chọn lọc tự nhiên, cùng bằng chứng từ hóa thạch, nhân giống và quần đảo Galápagos.", facts: () => [["Beagle", `${M.TREE.beagle[0]}–${M.TREE.beagle[1]}`], ["cùng Wallace", `${M.TREE.wallace}`]] },
  spencer: { text: "Thuyết Darwin xã hội: “kẻ thích nghi nhất tồn tại” của Herbert Spencer, áp dụng cho các giai cấp, quốc gia và chủng tộc; thuyết ưu sinh của Galton.", facts: () => [["Spencer", `${M.TREE.spencer}`], ['eugenics', `${M.TREE.galton}`]] },
  orrery: { text: "Vũ trụ như cỗ máy đồng hồ: các định luật Newton, không gian và thời gian tuyệt đối, như những người thực chứng tin tưởng. Lượng tử (1900) và thuyết tương đối (1905) làm nó lung lay.", facts: s => { const d = M.ideaNow(M.modYear(s.c)); return [['year', `${Math.floor(M.modYear(s.c))}`], ['latest', d ? `${d.who}` : '—']]; } },
  mind: { text: "Tâm trí Freud, theo hình dung phổ biến: ý thức hơi nhô trên mặt nước, vô thức, những ham muốn và ký ức, phần lớn nằm bên dưới.", facts: () => [["Diễn giải giấc mơ", "1900 (xuất bản cuối năm 1899)"]] },
  ideas: { text: "Từ chắc chắn đến hoài nghi: Comte, Darwin và Marx; rồi Nietzsche, Freud, Planck, Einstein, Bergson và Sorel.", facts: () => M.IDEAS.map(d => [`${Math.floor(d.y)}`, d.who]) },
  britain: { text: "Đế quốc châu Phi của Anh: Ai Cập (chiếm năm 1882) và Sudan, Đông Phi, vùng Mũi Hảo Vọng và các nước cộng hòa Boer, các xứ Rhodesia, cùng Nigeria, Bờ Biển Vàng, Sierra Leone và Gambia.", facts: s => latest('br', s) },
  france: { text: "Của Pháp: Algérie (từ 1830), Tunisie và Maroc; Tây Phi thuộc Pháp và Xích đạo thuộc Pháp; Madagascar.", facts: s => latest('fr', s) },
  others: { text: "Các cường quốc khác: Nhà nước Tự do Congo của Leopold II (thuộc Bỉ từ 1908); Togo, Kamerun, Tây Nam Phi và Đông Phi của Đức; Angola, Mozambique và Guinea của Bồ Đào Nha; Eritrea, Somaliland và Libya của Ý; Sahara và Guinea của Tây Ban Nha.", facts: s => latest('ot', s) },
  independent: { text: "Ethiopia và Liberia, hai quốc gia châu Phi vẫn độc lập năm 1914. Ethiopia đánh bại Ý ở Adwa năm 1896.", facts: () => [["Adwa", '1896'], ["Liberia", "độc lập năm 1847"]] },
  afrplaces: { text: "Kênh đào Suez (1869); Adwa (1896); Omdurman (1898), nơi súng máy quét sạch đạo quân Mahdi; Fashoda (1898), nơi Anh và Pháp đối đầu.", facts: s => [['latest', ev(M.afrYear(s.c), M.AFR_EVENTS, M.afrEvent)]] },
  britemp: { text: "Đế quốc Anh năm 1914: Ấn Độ, các thuộc địa tự trị (Canada, Úc, New Zealand, Nam Phi), và các thuộc địa khắp châu Phi và châu Á.", facts: () => [["Ấn Độ", "Hoàng gia cai trị từ 1858"]] },
  fremp: { text: "Đế quốc Pháp năm 1914: Bắc và Tây Phi, Xích đạo châu Phi, Madagascar và Đông Dương, đế quốc lớn thứ hai.", facts: () => [["Đông Dương", '1887']] },
  otemp: { text: "Các đế quốc châu Âu khác: Congo thuộc Bỉ; châu Phi và New Guinea thuộc Đức; Đông Ấn Hà Lan; Angola và Mozambique thuộc Bồ Đào Nha; Libya, Eritrea và Somalia thuộc Ý; Sahara thuộc Tây Ban Nha.", facts: () => [["Đông Ấn Hà Lan", "giàu nhất trong số đó"]] },
  europe14: { text: "Các cường quốc đế quốc của châu Âu ngay tại chính quốc.", facts: () => [["tỷ lệ đất trên thế giới", `${share(1914)}% (tính cả châu Mỹ)`]] },
  answers: { text: "Các phản ứng trước đế quốc: nổi dậy (lính Sepoy, người Zulu, quân Quyền Phỉ), đánh bại kẻ xâm lược (Adwa), hiện đại hóa (Nhật Bản thời Minh Trị) và chủ nghĩa dân tộc (Quốc đại Ấn Độ).", facts: s => { const a = M.answerNow(M.empYear(s.c)); return a ? [[`${a.y}`, a.name], ['', a.text]] : [['from', `${M.EMP.from}`]]; } },
  crises7: { text: "Các cuộc khủng hoảng giữa các cường quốc vì đế quốc: Fashoda (1898), Tangier (1905), Agadir (1911).", facts: () => M.ANSWERS.filter(a => a.kind === 'crisis').map(a => [a.name, `${a.y}`]) },
  friedrich: { text: "Chủ nghĩa Lãng mạn: người lữ khách đơn độc của Friedrich trên biển mây, thiên nhiên mênh mông còn cá nhân nhỏ bé.", facts: () => [['when', M.EASELS[0].when]] },
  millet: { text: "Chủ nghĩa Hiện thực: Những người mót lúa của Millet (1857), ba người phụ nữ nghèo nhặt những gì mùa gặt còn để lại.", facts: () => [['when', M.EASELS[1].when]] },
  monet: { text: "Chủ nghĩa Ấn tượng: Ấn tượng, mặt trời mọc của Monet (1872), cảng Le Havre bằng những nét màu chấm nhanh; bức tranh đã đặt tên cho trào lưu.", facts: () => [["triển lãm đầu tiên", `${M.ARTS.firstShow}`]] },
  picasso: { text: "Chủ nghĩa Lập thể: một hình người bị chia thành các mặt phẳng, được nhìn từ nhiều phía cùng lúc.", facts: () => [["Les Demoiselles d’Avignon", `${M.ARTS.demoiselles}`]] },
  line: { text: `Cả thế kỷ trên một đường thẳng, ${M.CAUSE.from}–${M.CAUSE.to}.`, facts: s => [['year', `${Math.floor(M.causeYear(s.c))}`]] },
  row0: { text: "Dân tộc và thống nhất: Vienna, các cuộc cách mạng, Chiến tranh Crimea, thống nhất, vùng Balkan.", facts: () => M.EVENTS.filter(e => e.row === 0).map(e => [`${e.y}`, e.name]) },
  row1: { text: "Liên minh và đế quốc: các khối, Hội nghị Berlin, các cuộc khủng hoảng thuộc địa.", facts: () => M.EVENTS.filter(e => e.row === 1).map(e => [`${e.y}`, e.name]) },
  row2: { text: "Tư tưởng và nghệ thuật: Darwin, Spencer, các họa sĩ Ấn tượng, Freud và Planck.", facts: () => M.EVENTS.filter(e => e.row === 2).map(e => [`${e.y}`, e.name]) },
  causes: { text: "Mỗi vòng cung nối một nguyên nhân với hệ quả của nó: Vienna với các cuộc cách mạng và Chiến tranh Crimea, Chiến tranh Crimea với thống nhất, nước Đức với các liên minh và Hội nghị Berlin, Fashoda với Hiệp ước Thân ái, Bosnia với các cuộc chiến tranh Balkan và Sarajevo.", facts: () => M.EVENTS.filter(e => e.cause >= 0).map(e => [M.EVENTS[e.cause].name, e.name]) },
};
