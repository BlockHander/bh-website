// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const g2 = x => +x.toFixed(2);
const n = M.CHUNKS.length, B = M.BW, U = M.TU, R = M.RED, S = M.SP, D = M.DIST;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const arrived = M.ORDER.map(i => i + 1);
// the packet that overtakes another on the TCP/UDP page, and the one it overtakes
const passer = M.TU_ORDER.find((i, k) => M.TU_ORDER.slice(k + 1).some(j => j < i)), passed = Math.min(...M.TU_ORDER.slice(M.TU_ORDER.indexOf(passer) + 1));
const linkName = k => k.split('-').sort((a, b) => a === 'A' ? -1 : b === 'A' ? 1 : a === 'B' ? 1 : b === 'B' ? -1 : a < b ? -1 : 1).join('–');
const [fa, fb] = M.FAIL.link.split('-');
const parTable = tbl(['processors', "平行時間", 'speedup'], S.ns.map(k => [k, `${M.spTime(k)} s`, g2(M.SP_ONE / M.spTime(k))]));
const pathsTable = tbl(['path', 'hops'], M.PATHS1.map(p => [M.pathText(p), p.length - 1]));

export const PAGES = [
  {
    kicker: "第 4 章", title: "電腦系統與網路", sub: "網際網路、容錯與平行運算",
    body: `
      <p class="lede">透過網際網路傳送的訊息不會整份一起送出。它會被切成封包，每個封包各自找路。</p>
      <p>圖中，一台電腦把「${M.MSG}」分成 ${n} 個封包送給伺服器，每個封包 ${M.CHUNK} 個字元，並且各自編號。兩者之間的路由器會沿著任何暢通的路線轉送每個封包，所以封包會分散到不同的路徑上。較長的路徑花的時間較久：它們抵達的順序是 ${arrived.join(', ')}。</p>
      <p>接收端不需要它們依序抵達。每個封包都帶著自己的編號，所以接收端把這些資料塊排回正確順序，就又得到完整的訊息。</p>
      <p>本章是 AP Computer Science Principles 的大概念 4：電腦系統與網路，占選擇題考試的 11–15%。內容包括裝置如何組成網路、網際網路如何傳送資料（4.1），網路在部分故障時如何繼續運作（4.2），以及多個處理器或多台電腦如何比一台更快解決問題（4.3）。</p>`,
    cam: { target: [ST.packets + 0.4, 0, 0.6], az: -6, el: 34, dist: 40 }, lit: 'pk0', look: {}, scene: 'packets',
    fig: "以封包傳送的訊息",
  },
  {
    kicker: '4.1', title: "裝置、系統與網路", sub: "什麼在協同運作",
    body: `
      <p class="lede"><b>運算裝置</b>是能執行程式的實體物件：電腦、平板、伺服器、路由器、智慧感測器。</p>
      <p><b>運算系統</b>是為了共同目的而協同運作的一組運算裝置與程式。</p>
      <p><b>電腦網路</b>是一組互相連接、能夠傳送或接收資料的運算裝置。網路是一種<b>運算系統</b>：它的裝置與程式協同運作來傳送資料。</p>
      <p>圖中逐步建立一個網路。先是 ${M.DEVICES.length} 個各自獨立、都能執行程式的裝置；接著是它們之間的連結，以及沿連結移動的資料：一個網路；最後是把整體視為一個有目的的系統。</p>
      <p>路由器也算是運算裝置。它的程式決定收到的每一筆資料接下來要去哪裡。</p>`,
    cam: { target: [ST.devices - 0.4, 0.6, -0.3], az: -6, el: 30, dist: 34 }, lit: 'devlinks', look: {}, scene: 'devices',
    fig: "裝置、網路、系統",
  },
  {
    kicker: '4.1', title: "路徑與路由選擇", sub: "從傳送者到接收者",
    body: `
      <p class="lede">網路上兩個裝置之間的<b>路徑</b>，是一串直接相連的裝置，從傳送者開始，到接收者結束。</p>
      <p>序列中每一對相鄰的裝置都必須共用一條連結。圖中 A → C → E → B 是一條路徑；A → E → B 不是，因為 A 和 E 並沒有直接相連。</p>
      <p>這個小型網路從 A 到 B 有 ${M.PATHS1.length} 條不重複經過任何裝置的路徑。圖中依序讓封包走過每一條：</p>
      ${pathsTable}
      <p><b>路由選擇</b>是找出從傳送者到接收者的路徑的過程。這裡的路由器可以使用這 ${M.PATHS1.length} 條中的任何一條；路徑越多，網路的選擇就越多，這在有東西壞掉時很重要（4.2）。</p>`,
    cam: { target: [ST.routing, 0.4, 0.3], az: -6, el: 36, dist: 30 }, lit: 'path1', look: {}, scene: 'routing',
    fig: "從 A 到 B 的每一條路徑",
  },
  {
    kicker: '4.1', title: "頻寬", sub: "每秒多少資料",
    body: `
      <p class="lede">電腦網路的<b>頻寬</b>，是在固定時間內最多能傳送的資料量。它通常以<b>每秒位元數</b>來衡量。</p>
      <p>較大的量會使用字首：1 百萬位元是一百萬個位元，所以一條每秒 ${B.wide} 百萬位元（${B.wide} Mbps）的連結，每秒最多能傳送 ${B.wide} 百萬個位元。</p>
      <p>圖中把同一個 ${B.file} 百萬位元的檔案（假想的）經由兩條連結傳送，每個方塊是 1 百萬位元。${B.wide} Mbps 的連結傳完需要 ${B.file} ÷ ${B.wide} = ${M.BW_WIDE} 秒；${B.narrow} Mbps 的連結則需要 ${B.file} ÷ ${B.narrow} = ${M.BW_NARROW} 秒。</p>
      <p>頻寬像水管的寬度，而不是流過水管的東西的速度。圖中每個方塊通過任一條連結都花同樣的 ${B.travel} 秒；較寬的連結只是同時能容納 ${B.wide / B.narrow} 倍的方塊。</p>`,
    cam: { target: [ST.bw + 0.3, 0.2, 0.2], az: -4, el: 36, dist: 40 }, lit: 'pipes', look: {}, scene: 'bw',
    fig: "頻寬：兩條連結，一個檔案",
  },
  {
    kicker: '4.1', title: "網際網路", sub: "網路的網路",
    body: `
      <p class="lede"><b>網際網路</b>是由互相連接的網路所組成的電腦網路，這些網路使用標準化、開放（非專有）的通訊協定。</p>
      <p><b>協定</b>是一套事先約定、規定系統行為的規則。兩個遵循相同協定的裝置，不論由誰製造，都能交換資料。</p>
      <p>圖中的家用網路、學校網路和企業網路（假想的）各自透過路由器與其他網路相連。它們單獨任何一個都不是網際網路；連在一起、使用相同的協定，它們才是網際網路的一部分。</p>
      <p>因為網際網路的協定是<b>開放</b>的，任何人都可以製造遵循這些協定的裝置，使用者因此能輕鬆把更多裝置連上網際網路。</p>
      <p>連上網際網路的<b>管道</b>，取決於能否把一個運算裝置連接到已連上網際網路的裝置。圖中的手機是連到已經連上網際網路的家用路由器而上線，然後它就能連到學校的伺服器。</p>`,
    cam: { target: [ST.internet + 0.4, 0.2, 0.6], az: -4, el: 38, dist: 40 }, lit: 'inet', look: { grow: 0 }, scene: 'internet',
    fig: "網路連接成網際網路",
  },
  {
    kicker: '4.1', title: "動態路由與規模", sub: "沒有事先固定的路線",
    body: `
      <p class="lede">網際網路上的路由選擇通常是<b>動態</b>的：不是事先指定的。</p>
      <p>沒有人會在封包出發前規劃它的整條路線。它抵達的每一台路由器，都會透過目前可用的連結把它轉送往目的地；下一個封包可能走另一條路。圖中，路線在封包前進時一躍點一躍點地在它身後亮起：${M.routeText2(M.ROUTE2N)}。</p>
      <p>系統的<b>可擴充性</b>，是它改變大小與規模以滿足新需求的能力。網際網路在設計時就是可擴充的。</p>
      <p>這裡有一整個新網路加入：一台新路由器連到兩台已經就位的路由器，把它接上，其上的每個裝置都能連到其他每個裝置，其餘部分完全不必更動。網路從 ${M.DEVICES2(M.NET2_OLD)} 個裝置成長到 ${M.DEVICES2(M.NET2)} 個，而路由選擇只是直接找出穿過新部分的路徑。</p>
      <p>開放的協定（任何人都能連線）、動態路由（沒有集中規劃的路線）和許多備援路徑（4.2），讓網際網路得以持續成長。</p>`,
    cam: { target: [ST.internet + 1.6, 0.2, 0.6], az: -4, el: 38, dist: 46 }, lit: 'inetpk', look: { grow: 1 }, scene: 'internet',
    fig: "一個新網路加入",
  },
  {
    kicker: '4.1', title: "封包", sub: "資料塊與中介資料",
    body: `
      <p class="lede">資訊以<b>資料串流</b>的形式在網際網路上傳送。資料串流包含一個個資料塊，這些資料塊被封裝在<b>封包</b>中。</p>
      <p>封包包含一個資料塊和<b>中介資料</b>：關於資料的資料，用來在網際網路上把封包從起點送到終點，並在最後重新組合資料。</p>
      <p>圖中「${M.MSG}」被切成 ${n} 個資料塊。每個資料塊（紅色）都包上一個中介資料標頭（藍色）：封包要去哪裡、從哪裡來，以及它的編號，第三個是「第 3 個封包，共 ${n} 個」。路由器讀取目的地；接收端讀取編號。</p>
      <p>因為每個封包各自行進，封包抵達目的地時可能<b>依序</b>、<b>亂序</b>，或<b>根本沒有抵達</b>。編號讓接收端能整理好順序，並發現缺了什麼。</p>`,
    cam: { target: [ST.packet + 0.2, 0.6, 0.5], az: -4, el: 22, dist: 28 }, lit: 'header', look: {}, scene: 'packet',
    fig: "資料塊變成封包",
  },
  {
    kicker: '4.1', title: "IP、TCP 與 UDP", sub: "三個常見的協定",
    body: `
      <p class="lede">IP、TCP 和 UDP 是網際網路上常用的協定。</p>
      <p><b>IP</b>（網際網路協定）規定網際網路上的裝置如何定址，以及封包如何一台路由器接一台路由器地從一個位址到達另一個位址。它不保證封包會抵達，也不保證依序抵達。</p>
      <p><b>TCP</b>（傳輸控制協定）建立在 IP 之上，讓傳送變得<b>可靠</b>。它為封包編號，接收端確認收到的內容，任何遺失的封包都會重送；資料會完整且依序地交出去。</p>
      <p><b>UDP</b>（使用者資料包協定）同樣建立在 IP 之上，但不加這類檢查：封包送出後，來一個就交出一個。它<b>比較快</b>，但沒有保證：直播影片和通話常使用它，因為在這些情境中，晚到的封包並不比遺失的好。</p>
      <p>圖中兩條通道都遺失了封包 ${U.lost + 1}，而且封包 ${passer + 1} 超過了封包 ${passed + 1}。UDP 交出 ${U.n} 個封包中的 ${U.n - 1} 個，順序為 ${M.TU_ORDER.map(i => i + 1).join(', ')}，在 ${g2(M.UDP_DONE)} 秒完成。TCP 則等待，接收端回報它已有的內容，封包 ${U.lost + 1} 被重送，全部 ${U.n} 個在 ${g2(M.TCP_DONE)} 秒依序送達。</p>`,
    cam: { target: [ST.tcp + 0.6, 0.2, 0.6], az: -4, el: 34, dist: 42 }, lit: 'tcp', look: {}, scene: 'tcp',
    fig: "TCP 與 UDP，遺失一個封包",
  },
  {
    kicker: '4.1', title: "全球資訊網與網際網路", sub: "不是同一回事",
    body: `
      <p class="lede"><b>全球資訊網</b>是由相連的網頁、程式和檔案組成的系統。<b>網際網路</b>則是它所運行的網路的網路。</p>
      <p><b>HTTP</b>（超文字傳輸協定）是全球資訊網使用的協定。點擊連結會向儲存該網頁的伺服器送出對該網頁的 <b>HTTP 請求</b>；伺服器再以 <b>HTTP 回應</b>把網頁送回來。</p>
      <p>全球資訊網<b>使用</b>網際網路：請求與回應和其他任何資料一樣，以封包的形式經過路由器傳送。圖中的網頁和它們之間的連結浮在網路之上；請求與回應則向下進入網路並穿過它。</p>
      <p>所以全球資訊網只是運行在網際網路上的一種東西，並不是網際網路本身。電子郵件、視訊通話和線上遊戲也使用網際網路，卻不屬於全球資訊網。</p>`,
    cam: { target: [ST.web + 0.2, 1.2, 0.2], az: -6, el: 22, dist: 34 }, lit: 'www', look: {}, scene: 'web',
    fig: "網際網路上的全球資訊網",
  },
  {
    kicker: '4.2', title: "容錯", sub: "在故障中持續運作",
    body: `
      <p class="lede">當系統能承受故障並仍持續運作，就稱為<b>容錯</b>。網際網路在設計上就具備容錯能力，它在路由選擇與資料傳輸方面使用了抽象化。</p>
      <p>容錯很重要，因為複雜系統的元件會在意想不到的時刻故障，而且常常是成群故障：一條纜線被切斷、一台路由器斷電、一場風暴摧毀一整個區域。容錯讓使用者能繼續使用網路。</p>
      <p>如果網際網路上某個裝置或連線故障，<b>後續的資料會盡可能改走不同的路線傳送</b>。圖中封包走 ${M.pathText(M.ROUTE4)}。接著連結 ${fa}–${fb} 故障。在這條連結上的封包遺失；還沒走到這裡的封包，會從它們目前所在的路由器改走另一條路線送出，之後的每一個封包都走 ${M.pathText(M.ROUTE4F)}（藍色）。連結修復後，又會再使用原來的路線。</p>
      <p>這之所以可能，是因為有另一條路線。兩個裝置之間只有單一路徑的網路，對這一對裝置就沒有容錯能力。</p>`,
    cam: { target: [ST.fault + 0.5, 0.2, 0.3], az: -6, el: 36, dist: 36 }, lit: 'reroute', look: {}, scene: 'fault',
    fig: "一條連結故障；資料改道",
  },
  {
    kicker: '4.2', title: "備援", sub: "備用路徑，需要付出代價",
    body: `
      <p class="lede"><b>備援</b>是加入額外的元件，在其他元件故障時用來減輕系統故障的影響。</p>
      <p>達成網路備援的一種方式，是讓任兩個相連的裝置之間有<b>不只一條路徑</b>。圖中兩次顯示同樣的六個裝置，並依序讓每一條連結故障。</p>
      <p>左側有 ${R[0].links} 條連結，A 到 B 只有 ${R[0].paths} 條路徑。它的 ${R[0].critical.length} 條連結（${list(R[0].critical.map(linkName))}，紅色）每一條都是<b>單點故障</b>：只要任何一條故障，A 和 B 就被切斷。${list(M.NETL.links.map(l => M.ekey(...l)).filter(k => !R[0].critical.includes(k)).map(linkName))} 的故障對 A 和 B 沒有影響。</p>
      <p>右側有 ${R[1].links} 條連結，有 ${R[1].paths} 條路徑，沒有任何單一故障會讓 A 與 B 斷開：至少要有 ${R[1].cut} 條連結故障才行。要找出網路的弱點，可以一次移除一條連結（或一個裝置），然後問兩個裝置是否仍能互相連到。</p>
      <p>備援往往需要<b>額外的資源</b>（這裡是多建置並運作 ${R[1].links - R[0].links} 條連結），但帶來容錯的好處。兩點之間路由選擇的備援，提高了網際網路的可靠性，並幫助它擴充到更多的裝置與更多的人。</p>`,
    cam: { target: [ST.redund, 0.4, 0.2], az: -4, el: 38, dist: 42 }, lit: 'morelinks', look: {}, scene: 'redund',
    fig: "較少連結，較多連結",
  },
  {
    kicker: '4.3', title: "循序運算與平行運算", sub: "一次一個，或同時進行",
    body: `
      <p class="lede"><b>循序運算</b>是一種運算模型，其中的運算依序執行，一次一個。<b>平行運算</b>則把程式拆成多個較小的循序運算操作，其中一些會同時執行。</p>
      <p>效率可以用兩種解法完成同一項工作所花的時間來比較。一項假想的工作：三個獨立的任務 A（${M.TASKS[0][1]} 秒）、B（${M.TASKS[1][1]} 秒）和 C（${M.TASKS[2][1]} 秒），然後是一個合併它們結果的步驟（${M.COMBINE} 秒），必須等這三個都完成。</p>
      <p><b>循序解法花的時間等於它所有步驟的總和</b>：${M.TASKS.map(t => t[1]).join(' + ')} + ${M.COMBINE} = ${M.SEQ_TIME} 秒。</p>
      <p><b>平行解法花的時間等於它的循序任務，加上它平行任務中最長的那一個</b>。有三個處理器時，A、B、C 同時執行，然後是合併：${Math.max(...M.TASKS.map(t => t[1]))} + ${M.COMBINE} = ${M.PAR3} 秒。</p>
      <p>所以平行運算包含一個<b>平行部分</b>（A、B、C）和一個<b>循序部分</b>（合併）。只有兩個處理器時，最佳安排是 A 放在一個上，B 接著 C 放在另一個上：max(${M.TASKS[0][1]}, ${M.TASKS[1][1]} + ${M.TASKS[2][1]}) + ${M.COMBINE} = ${M.PAR2} 秒。</p>`,
    cam: { target: [ST.par + 0.2, 1.4, 0], az: -4, el: 6, dist: 26 }, lit: 'parrows', look: {}, scene: 'par',
    fig: "同一項工作，循序與平行",
  },
  {
    kicker: '4.3', title: "加速比", sub: "以及它為何趨於平緩",
    body: `
      <p class="lede">平行解法的<b>加速比</b>，是循序完成工作所花的時間，除以平行完成所花的時間。</p>
      <p>對上一頁的工作：三個處理器時是 ${M.SEQ_TIME} ÷ ${M.PAR3} = ${g2(M.speedup(M.SEQ_TIME, M.PAR3))}，兩個處理器時是 ${M.SEQ_TIME} ÷ ${M.PAR2} = ${g2(M.speedup(M.SEQ_TIME, M.PAR2))}。</p>
      <p>使用平行運算的解法比循序解法更能有效擴充：處理器越多，時間越短。但圖中顯示了極限。一項假想的工作有 ${S.tasks} 個相等的任務，每個 ${S.each} 秒，前後有 ${S.before} 秒無法拆分的準備工作和 ${S.after} 秒無法拆分的合併工作：</p>
      ${parTable}
      <p>在解法中增加使用平行運算時，解法的效率仍然<b>受限於循序部分</b>。即使有無窮多個處理器，這項工作至少也要 ${S.seq} 秒，所以它的加速比會一直低於 ${M.SP_ONE} ÷ ${S.seq} = ${M.SP_CAP}。到了某個地步，再增加平行部分，效率就不會有明顯的提升了。</p>`,
    cam: { target: [ST.speed - 0.3, 0.4, 0], az: -4, el: 6, dist: 40 }, lit: 'spcurve', look: {}, scene: 'speed',
    fig: "加速比趨於平緩",
  },
  {
    kicker: '4.3', title: "分散式運算", sub: "許多電腦，一個問題",
    body: `
      <p class="lede"><b>分散式運算</b>是一種運算模型，使用多個裝置來執行一個程式。</p>
      <p>平行運算是在處理器之間分攤工作，分散式運算則是在以網路連接的整台整台電腦之間分攤，每台電腦各有自己的處理器與儲存空間。</p>
      <p>這使得<b>單一電腦無法解決</b>的問題得以解決，無論原因是所需的處理時間還是儲存需求：太大而無法放進一台機器的資料，可以分散到許多台上。</p>
      <p>它也讓大得多的問題能比一台電腦<b>更快</b>解決。圖中（假想的）一項在一台電腦上需要 ${D.hours} 小時的工作，被分成 ${D.parts} 部分。每台電腦處理自己那一部分 ${D.each} 小時，全部同時進行；合併結果再多花 ${D.combine} 小時：共 ${D.total} 小時，加速比為 ${g2(D.one / D.total)}。</p>
      <p>適用與平行運算相同的規則：時間等於循序步驟（這裡是合併結果）加上同時進行的各部分中最長的那一個。</p>`,
    cam: { target: [ST.dist - 0.2, 0.8, 0.8], az: -4, el: 32, dist: 36 }, lit: 'workers', look: {}, scene: 'dist',
    fig: "一項工作分給八台電腦",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  net0: { text: "一個網路：一個傳送者、一個接收者和路由器，以連結相接。傳送者與接收者之間有許多條路徑。", facts: () => [['devices', Object.keys(M.NET0.at).length], ['links', M.NET0.links.length]] },
  pk0: { text: `訊息「${M.MSG}」，分成 ${n} 個有編號的封包。每個封包各走自己的路線；較長的路線較晚抵達。`, facts: s => { const t = at(s, 'packets'); return [['sent', `${M.SENT.filter(x => x <= t).length} of ${n}`], ['arrived', `${M.ARRIVE.filter(x => x <= t).length} of ${n}`], ["抵達順序", arrived.join(', ')]]; } },
  tray: { text: "接收端依封包抵達的順序保存它們，再用它們的編號把資料塊排回正確順序。", facts: s => [['message', at(s, 'packets') > M.T_SORT + 1.2 ? `“${M.MSG}”` : "尚未排序"]] },
  devs: { text: "運算裝置：能執行程式的實體物件。課程與考試說明（CED）中的例子：電腦、平板、伺服器、路由器和智慧感測器。", facts: () => M.DEVICES.map(([, nm], i) => [`${i + 1}`, nm]) },
  devlinks: { text: "電腦網路：互相連接、能夠傳送或接收資料的運算裝置。", facts: () => [['devices', M.DEVICES.length], ['links', M.DEV_LINKS.length]] },
  devsys: { text: "運算系統：為了共同目的而協同運作的裝置與程式。網路是一種運算系統。", facts: () => [["網路是", "一種運算系統"]] },
  net1: { text: "六個裝置和七條連結。路徑只能在共用連結的裝置之間前進。", facts: () => [["從 A 到 B 的路徑", M.PATHS1.length], ["最少躍點", M.PATHS1[0].length - 1]] },
  path1: { text: "路徑：從傳送者到接收者、由直接相連的裝置組成的序列。路由選擇就是找出其中一條。", facts: s => { const r = M.routingAt(at(s, 'routing')); return [['path', `${r.k + 1} of ${M.PATHS1.length}`], ['devices', M.pathText(r.p)], ['hops', r.p.length - 1]]; } },
  pipes: { text: "兩條頻寬不同的連結：各自每秒最多能傳送的資料量。", facts: () => [["寬的連結", `${B.wide} Mbps`], ["窄的連結", `${B.narrow} Mbps`]] },
  bits: { text: `同一個 ${B.file} 百萬位元的檔案在每條連結上，每個方塊代表 1 百萬位元（假想的）。`, facts: s => { const t = at(s, 'bw'); return [[`在 ${B.wide} Mbps`, `${M.received(B.wide, t)} / ${B.file} Mb`], [`在 ${B.narrow} Mbps`, `${M.received(B.narrow, t)} / ${B.file} Mb`]]; } },
  inet: { text: "區域網路透過路由器連接成一個網路的網路，全都使用相同的開放協定。", facts: () => [["相連的網路", M.LOCAL.length - 1], ["手機", "透過家用路由器連線"]] },
  inetpk: { text: "一個封包從一個網路穿越到另一個網路。沒有人事先固定它的路線：每台路由器都會把它轉送出去。", facts: () => [["前往學校", M.routeText2(M.ROUTE2)], ["前往新網路", M.routeText2(M.ROUTE2N)]] },
  stream: { text: `資料串流：「${M.MSG}」，被切成每塊 ${M.CHUNK} 個字元的資料塊。`, facts: () => [['chunks', n]] },
  header: { text: "包在每個資料塊外面的中介資料：目的地和起點，用於路由選擇，以及封包的編號，用於重新組合。", facts: s => { const p = M.packetAt(at(s, 'packet')); return [["已產生的封包", `${Math.min(p.k, n)} of ${n}`], ["標頭包含", "收件者、寄件者、編號"]]; } },
  lanes: { text: `每條通道都是一個傳送者、路由器和一個接收者。途中封包 ${U.lost + 1} 遺失，封包 ${passer + 1} 超過了封包 ${passed + 1}。`, facts: () => [['packets', U.n], ['lost', `packet ${U.lost + 1}`]] },
  tcp: { text: "TCP：接收端回報已抵達的封包，遺失的封包被重送，資料完整且依序地交出去。", facts: () => [['delivered', `全部 ${U.n} 個，依序`], ["完成於", `${g2(M.TCP_DONE)} s`]] },
  udp: { text: "UDP：封包來一個交出一個。不會重送，所以比較快，但可能遺失資料。", facts: () => [['delivered', `${U.n} 中的 ${U.n - 1}：${M.TU_ORDER.map(i => i + 1).join(', ')}`], ["完成於", `${g2(M.UDP_DONE)} s`]] },
  webnet: { text: "網際網路：裝置與路由器相連。全球資訊網傳送的一切都以封包的形式經過它。", facts: () => [["請求的路線", M.pathText(M.REQ)]] },
  www: { text: "全球資訊網：由相連的網頁、程式和檔案組成的系統，儲存在伺服器上，透過網際網路存取。", facts: () => [['pages', 2], ['links', 1]] },
  http: { text: "HTTP，全球資訊網的協定：瀏覽器對網頁的請求，以及伺服器附上網頁的回應。", facts: s => { const w = M.webAt(at(s, 'web')); return [['now', w.page2 > 0.5 ? "顯示第 2 頁" : w.res > 0 ? "回應傳送中" : w.req > 0 ? "請求傳送中" : "顯示第 1 頁"]]; } },
  net4: { text: "七個裝置，從 A 到 B 有不只一條路徑：備援。", facts: () => [["從 A 到 B 的路徑", M.paths(M.NET4, 'A', 'B').length], ['links', M.NET4.links.length]] },
  broken: { text: `連結 ${fa}–${fb}：在迴圈中故障，之後修復。`, facts: s => [['state', M.failed(at(s, 'fault')) ? 'failed' : 'working']] },
  reroute: { text: "紅色：正在使用的路線。藍色：連結故障後資料改走的路線。連結故障時在其上的封包會遺失。", facts: s => [["目前路線", M.pathText(M.failed(at(s, 'fault')) ? M.ROUTE4F : M.ROUTE4)]] },
  fewlinks: { text: "較少連結：比較便宜，但只有一條路徑，而且有好幾條連結只要單獨故障就會讓 A 與 B 斷開（紅色）。", facts: () => [['links', R[0].links], ["A 到 B 的路徑", R[0].paths], ["單點故障", list(R[0].critical.map(linkName))]] },
  morelinks: { text: "較多連結：成本較高、路徑較多，而且沒有任何單一故障會讓 A 與 B 斷線。", facts: () => [['links', R[1].links], ["A 到 B 的路徑", R[1].paths], ["切斷 A 與 B 所需的最少故障數", R[1].cut]] },
  cutmark: { text: "目前故障的連結。從 A 到 B 還有路徑嗎？", facts: s => { const r = M.redundAt(at(s, 'redund')); return [['network', r.side ? "較多連結" : "較少連結"], ["故障的連結", linkName(r.link)], ["A 到 B", M.connected(r.side ? M.NETR : M.NETL, 'A', 'B', [r.link]) ? "仍然連通" : "被切斷"]]; } },
  seqrow: { text: "循序：每個步驟在一個處理器上依序執行。它的時間是各步驟的總和。", facts: () => [['time', `${M.SEQ_TIME} s`]] },
  parrows: { text: "平行：A、B 和 C 在三個處理器上同時進行，接著是循序的合併步驟。它的時間是最長的平行任務加上循序部分。", facts: () => [['time', `${M.PAR3} s`], ['speedup', g2(M.speedup(M.SEQ_TIME, M.PAR3))]] },
  gantt: { text: `${S.tasks} 個每個 ${S.each} 秒的任務被分配到各處理器上，夾在循序步驟之間。`, facts: s => { const k = M.spAt(at(s, 'speed')).n; return [['processors', k], ['time', `${M.spTime(k)} s`]]; } },
  spcurve: { text: `每種處理器數量的加速比。它先上升，再趨於平緩，停在 ${M.SP_CAP} 以下：${S.seq} 秒的循序部分永遠不會縮短。`, facts: s => { const k = M.spAt(at(s, 'speed')).n; return [['processors', k], ['speedup', g2(M.SP_ONE / M.spTime(k))], ['limit', M.SP_CAP]]; } },
  workers: { text: "網路上的八台電腦，每台同時對一部分資料執行程式的一部分。", facts: () => [['computers', D.parts], ["每台小時數", D.each]] },
  coord: { text: "協調者把工作拆開、把各部分送出去，再把結果合併：這是循序部分。", facts: () => [['combining', `${D.combine} h`]] },
  job: { text: `一項對一台電腦來說太慢的工作：${D.hours} 小時（假想的）。分給八台電腦各做一部分，需要 ${D.total} 小時。`, facts: () => [["一台電腦", `${D.one} h`], ['distributed', `${D.total} h`], ['speedup', g2(D.one / D.total)]] },
};
