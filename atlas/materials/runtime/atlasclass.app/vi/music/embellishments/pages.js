// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Notes, chords and figures come from model.js (and ../theory.js); every score is drawn by ../score.js and plays.
import * as M from './model.js';
import { ST, cellAt } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const rnHtml = r => r.replace(/o/, '°').replace(/(\d)(\d)$/, '<sup>$1</sup><sub>$2</sub>').replace(/(\d)$/, '<sup>$1</sup>');
// a grand-staff score from an upper voice, a bass and [onset, numeral] pairs (numerals under the columns they start on)
function grand({ up, lo, rn = [] }, label, o = {}) {
  const on = new Set([...M.voice(up), ...M.voice(lo)].map(e => e.t)), cols = [...on].sort((a, b) => a - b);
  const under = cols.map(t => rn.find(([t0]) => Math.abs(t0 - t) < 1e-6)?.[1] ?? '');
  return score({ staves: [{ clef: 'treble', voices: [{ notes: up }] }, { clef: 'bass', voices: [{ notes: lo }] }], time: o.time ?? '4/4', key: o.key, under: o.under ?? under, play: true, bpm: o.bpm ?? 66, label });
}
const ex = k => grand(M.G[k], `${M.G[k].title} trong C trưởng: ${M.G[k].ncts.map(n => `${T.show(n.n)} ${n.name}`).join(', ') || "một nốt C kéo dài dưới I, IV, V, I"}`);
const n0 = k => M.G[k].ncts[0];
// one voice of the harmonic sequence, a bar to each pair
const hv = v => M.HSEQ.map((c, i) => c[v] + 'h' + (i % 2 && i < M.HSEQ.length - 1 ? ' |' : '')).join(' ');
const how = n => `${M.moveWord(n.in)} vào, ${M.moveWord(n.out)} ra`;
const cam = (k, dist = 20) => { const [x, y] = cellAt(M.G[k].at); return { target: [x, y + 0.2, 0], az: -3, el: 8, dist }; };
const pair = (a, b, dist = 30) => { const [x1, y1] = cellAt(M.G[a].at), [x2, y2] = cellAt(M.G[b].at); return { target: [(x1 + x2) / 2, (y1 + y2) / 2 + 1.4, 0], az: -3, el: 8, dist }; };
const SUS2 = k => { const S = M.SUS_TYPES.find(x => x.fig === k), [u, l] = [S.up, S.lo];
  const tokU = S.held === 'up' ? `${u[0]}h_ ${u[1]}q! ${u[2]}q` : `${u[0]}h ${u[1]}h`, tokL = S.held === 'up' ? `${l[0]}h ${l[1]}h` : `${l[0]}h_ ${l[1]}q! ${l[2]}q`;
  return grand({ up: tokU, lo: tokL, rn: [[0, S.rn[0]], [2, S.rn[1]]] }, `Một âm treo ${S.fig}: chữ số ${S.figs.join(', ')}`, { under: S.held === 'up' ? [S.rn[0], `${S.rn[1]}  ${S.figs[1]}`, `${S.figs[2]}`] : [S.rn[0], `${S.figs[1]}`, `${S.rn[2]}  ${S.figs[2]}`] }); };

export const PAGES = [
  {
    kicker: "Chương 6", title: "Nốt trang trí và mô-típ", sub: "âm ngoài hợp âm, âm treo, mô-típ và chuỗi tiến",
    body: `
      <p class="lede">Một giai điệu chỉ hát các âm hợp âm sẽ nghe như một điệu thánh ca bị mài hết góc cạnh. Các nhà soạn nhạc tô điểm các âm hợp âm bằng những nốt không thuộc hợp âm: <b>âm trang trí</b>.</p>
      <p>Đây là một giai điệu trơn, mỗi phách một âm hợp âm trên I–IV–V–I:</p>
      ${grand({ up: M.OPEN_PLAIN, lo: M.OPEN.lo, rn: M.OPEN.rn }, "Một giai điệu trơn gồm các âm hợp âm trên I, IV, V, I trong C trưởng")}
      <p>Và cùng giai điệu ấy được trang trí, như hình phát nó. Các nốt đỏ không thuộc hợp âm mà chúng vang cùng:</p>
      ${grand(M.OPEN, `Giai điệu được trang trí: ${M.OPEN.ncts.map(n => `${T.show(n.n)} ${n.name}`).join(', ')}`, { bpm: 60 })}
      <p>${sh(M.OPEN.ncts[0].n)} đến sớm, trước hợp âm của nó (một <b>âm đón trước</b>); ${sh(M.OPEN.ncts[1].n)} lấp khoảng trống giữa hai âm hợp âm (một <b>âm qua</b>); ${sh(M.OPEN.ncts[2].n)} được giữ sang chủ âm cuối và va chạm với nó trước khi lắng xuống (một <b>âm treo ${M.OPEN.ncts[2].fig}</b>).</p>
      <p>Chương này gọi tên mọi âm trang trí thông dụng theo cách chúng được vào và rời đi, rồi chuyển sang các mô hình mà giai điệu được xây dựng từ đó: <b>mô-típ</b> và các biến đổi của chúng, cùng <b>chuỗi tiến giai điệu</b> và <b>chuỗi tiến hòa thanh</b>.</p>`,
    cam: { target: [ST.open + 0.4, 1.9, 0], az: -4, el: 8, dist: 44 }, lit: 'open', look: { rhythm: 0 }, scene: 'open',
    fig: "Một giai điệu, ba âm trang trí",
  },
  {
    kicker: '6.1', title: "Âm qua", sub: "âm ngoài hợp âm; một bước giữa hai âm hợp âm",
    body: `
      <p class="lede"><b>Âm ngoài hợp âm</b> (hay âm không hòa thanh) là một nốt nằm ngoài hợp âm đang vang cùng nó. Phần lớn được phân loại theo cách chúng được <b>vào</b> (từ nốt đứng trước) và <b>giải quyết</b> (tới nốt đứng sau), và theo vị trí của chúng trong phách.</p>
      <p><b>Âm qua</b> (P) lấp khoảng giữa hai âm hợp âm khác nhau cách nhau một quãng ba: vào theo bậc và rời đi theo bậc <b>cùng chiều</b>. Nó có thể đi lên hoặc đi xuống.</p>
      ${ex('pt')}
      <p>${sh(n0('pt').n)} ở trên rơi vào nửa sau của phách, giữa các phách: nó <b>không nhấn</b>, loại thông thường. Dời nó lên đúng phách, nơi hợp âm ${n0('apt').chord} bắt đầu, và nó trở thành <b>âm qua nhấn</b>: nghịch âm vang cùng hợp âm mới và giải quyết vào đó nửa phách sau.</p>
      ${ex('apt')}
      <p>Vài từ liên quan: <b>nốt hoa mỹ</b> hay <b>nốt trang sức</b> tô điểm một nốt (<b>láy rền</b> luân phiên nhanh một nốt với nốt ngay trên nó); <b>sự chuẩn bị</b> là nốt đứng trước một âm ngoài hợp âm và <b>sự giải quyết</b> là âm hợp âm mà nó đi tới.</p>
      <p>Để tìm âm ngoài hợp âm trong một bản nhạc, trước hết gọi tên hợp âm, rồi kiểm tra từng nốt giai điệu so với nó. Một nốt ngoài hợp âm là âm ngoài hợp âm; gọi tên nó từ các nốt hai bên.</p>`,
    cam: pair('pt', 'apt', 50), lit: 'pt', look: {}, scene: 'nct',
    fig: "Âm qua, không nhấn và nhấn",
  },
  {
    kicker: '6.1', title: "Âm láng giềng", sub: "bước đi và bước lại",
    body: `
      <p class="lede"><b>Âm láng giềng</b> (N) rời một âm hợp âm theo bậc và quay thẳng về nó: vào theo bậc, rời đi theo bậc <b>ngược chiều</b>, nên nó bắt đầu và kết thúc trên cùng một cao độ.</p>
      <ul>
        <li><b>Láng giềng trên</b> (UN): cao hơn âm hợp âm một bậc. Ở đây ${sh(n0('nt').n)} tô điểm ${sh(M.voice(M.G.nt.up)[0].notes[0])}.</li>
        <li><b>Láng giềng dưới</b> (LN): thấp hơn một bậc. Ở đây ${sh(M.G.nt.ncts[1].n)}.</li>
      </ul>
      ${ex('nt')}
      <p>Cả hai đều không nhấn ở trên (ở nửa sau của phách), như thường lệ. <b>Láng giềng nhấn</b> vang lên đúng phách và giải quyết sau đó.</p>
      <p>Trong giọng thứ, láng giềng dưới của chủ âm thường là âm dẫn nâng lên (trong A thứ, G♯ thay vì G), thấp hơn một nửa cung.</p>
      ${score({ clef: 'treble', key: 'G', time: '3/4', notes: "G4q A4e! G4e F#4e! G4e | B4q C5e! B4e A4q | G4h.", play: true, bpm: 80, label: "G trưởng: láng giềng trên và dưới quanh G4, một láng giềng trên quanh B4" })}
      <p>Âm qua và âm láng giềng là hai loại bạn sẽ gặp nhiều nhất, và là hai loại duy nhất kỳ thi yêu cầu bạn viết vào dòng bè trầm của riêng mình.</p>`,
    cam: cam('nt', 30), lit: 'nt', look: {}, scene: 'nct',
    fig: "Láng giềng trên và dưới",
  },
  {
    kicker: '6.2', title: "Viết âm qua và âm láng giềng", sub: "làm sống động dòng bè trầm thánh ca bằng nốt móc đơn",
    body: `
      <p class="lede">Khi bạn soạn một dòng bè trầm theo phong cách thánh ca thế kỷ 18, khung là các nốt đen, mỗi phách một hợp âm. Vài nốt móc đơn, dùng như <b>âm qua hoặc âm láng giềng không nhấn</b>, giữ cho nó chuyển động.</p>
      <p>Chúng nghe hay nhất ở ba chỗ:</p>
      <ul>
        <li>Dưới một <b>bè soprano giữ dài</b>: hai nốt móc đơn ở bè trầm dưới một nốt đen của soprano, nên một bè chuyển động trong khi bè kia giữ.</li>
        <li>Theo <b>quãng ba hoặc quãng sáu song song</b> (quãng mười) với soprano, cả hai bè cùng đi qua.</li>
        <li>Trong <b>hoán đổi bè</b>: soprano và bè trầm đổi nhau hai âm hợp âm (I<sup>6</sup> sang I), mỗi bè lấp quãng ba bằng một âm qua.</li>
      </ul>
      ${grand(M.BASSLINE, "Một dòng bè trầm với các âm qua: dưới một nốt E giữ dài, rồi hoán đổi bè với soprano", { bpm: 72 })}
      <p>Trong hình, bè trầm ô nhịp 1 leo ${M.voice(M.BASSLINE.lo).slice(0, 5).map(e => sh(e.notes[0])).join('–')} dưới bè soprano giữ ${sh(M.voice(M.BASSLINE.up)[0].notes[0])}; ở ô nhịp 2 bè trầm đi xuống ${M.voice(M.BASSLINE.lo).slice(5, 8).map(e => sh(e.notes[0])).join('–')} trong khi soprano đi lên ${M.voice(M.BASSLINE.up).slice(2, 5).map(e => sh(e.notes[0])).join('–')}: một hoán đổi bè.</p>
      <p>Quãng mười song song: các âm qua di chuyển cùng nhau, cách nhau một quãng mười.</p>
      ${grand({ up: "C5e B4e! A4q G4q G4q", lo: "A2e G2e! F2q E2q G2q", rn: [[0, 'vi'], [1, 'IV'], [2, 'I6'], [3, 'V']] }, "Các âm qua theo quãng mười song song ở soprano và bè trầm", { bpm: 72 })}
      <p>Giữ chúng không nhấn (lệch phách) và kiểm tra các nốt móc đơn xem có quãng năm và quãng tám song song với soprano không, đếm nốt trên phách và âm qua.</p>`,
    cam: { target: [ST.bass, 0.8, 0], az: -3, el: 8, dist: 42 }, lit: 'bassline', look: {}, scene: 'bass',
    fig: "Một dòng bè trầm đi qua",
  },
  {
    kicker: '6.3', title: "Appoggiatura và âm thoát", sub: "một bước nhảy và một bước liền bậc, theo thứ tự ngược nhau",
    body: `
      <p class="lede">Hai âm ngoài hợp âm kết hợp một bước nhảy và một bước liền bậc. Cái nào đến trước giúp phân biệt chúng.</p>
      <p><b>Appoggiatura</b> (APP) được vào bằng <b>bước nhảy</b> và giải quyết bằng <b>bước liền bậc</b>, thường theo chiều ngược lại. Nó thường được nhấn: rơi vào phách, đối nghịch với hợp âm, và nghiêng về phía sự giải quyết của nó.</p>
      ${ex('app')}
      <p>Ở đây ${sh(n0('app').n)} nhảy vào trên hợp âm ${n0('app').chord} và bước xuống ${sh(M.voice(M.G.app.up)[2].notes[0])}.</p>
      <p><b>Âm thoát</b> (ET, hay échappée) thì ngược lại: được vào bằng <b>bước liền bậc</b> và rời đi bằng <b>bước nhảy</b>, thường theo chiều ngược lại. Nó thường không nhấn, một cú hất nhẹ ra khỏi dòng nhạc.</p>
      ${ex('et')}
      <p>Ở đây ${sh(n0('et').n)} bước lên từ ${sh(M.voice(M.G.et.up)[0].notes[0])} và nhảy xuống ${sh(M.voice(M.G.et.up)[2].notes[0])}, một cách phổ biến để tô điểm ${deg(2)}–${deg(1)} ở chỗ kết.</p>
      <p>Hãy nghe bước nhảy: vào nghịch âm (appoggiatura) hay ra khỏi nó (âm thoát).</p>`,
    cam: pair('app', 'et', 50), lit: 'app', look: {}, scene: 'nct',
    fig: "Nhảy vào hoặc nhảy ra",
  },
  {
    kicker: '6.3', title: "Âm đón trước và nốt kéo dài", sub: "đến sớm; đứng yên một chỗ",
    body: `
      <p class="lede"><b>Âm đón trước</b> (ANT) cho vang một nốt của hợp âm kế tiếp sớm hơn, ngay trước khi hợp âm đó đến. Nó được vào bằng bước liền bậc (thường thấy) và rời đi bằng <b>lặp lại cùng cao độ</b> khi hợp âm bắt kịp.</p>
      ${ex('ant')}
      <p>${sh(n0('ant').n)} vang trên ${n0('ant').chord} (nơi nó là nghịch âm), rồi được lặp lại khi hợp âm chủ đến. Âm đón trước không nhấn và rất phổ biến ở chỗ kết, thường trên chủ âm.</p>
      <p><b>Nốt kéo dài</b> (PED) là một nốt được giữ (hoặc lặp lại) trong khi các hòa âm phía trên nó thay đổi, một số hợp âm không chứa nó. Nó thuận tai ở chỗ bắt đầu và kết thúc, nghịch tai ở giữa. Nốt kéo dài thường ở bè trầm, trên chủ âm hoặc âm át.</p>
      ${ex('ped')}
      <p>${sh(M.PEDAL.n)} được giữ thuộc về I và IV (F A C trên C), nhưng va chạm với ${M.PEDAL.against.join(' and ')}. Nốt kéo dài ở bè trên là <b>nốt kéo dài đảo</b>.</p>`,
    cam: pair('ant', 'ped', 50), lit: 'ant', look: {}, scene: 'nct',
    fig: "Đến sớm, và được giữ",
  },
  {
    kicker: '6.3', title: "Phân loại âm ngoài hợp âm", sub: "cách vào, giải quyết, nhấn",
    body: `
      <p class="lede">Mọi âm ngoài hợp âm trong chương này đều có thể được gọi tên từ ba câu hỏi: nó được vào thế nào, rời đi thế nào, và có rơi vào phách không?</p>
      ${tbl(["âm ngoài hợp âm", "được vào bằng", "rời đi bằng", 'usually'], [
        ["âm qua (P)", 'step', "bước liền bậc, cùng chiều", "không nhấn (có thể nhấn)"],
        ["âm láng giềng (UN, LN)", 'step', "bước liền bậc, về lại cùng nốt", 'unaccented'],
        ["appoggiatura (APP)", 'leap', "bước liền bậc, thường ngược chiều", 'accented'],
        ["âm thoát (ET)", 'step', "bước nhảy, thường ngược chiều", 'unaccented'],
        ["âm đón trước (ANT)", "bước liền bậc (hoặc bước nhảy)", "cùng nốt", 'unaccented'],
        ["âm treo (SUS)", "cùng nốt (được giữ)", "bước xuống", 'accented'],
        ["âm trễ (RET)", "cùng nốt (được giữ)", "bước lên", 'accented'],
        ["nốt kéo dài (PED)", "cùng nốt (được giữ)", "cùng nốt", "giữ qua nhiều hợp âm"],
      ])}
      <p>Hình bày chúng cạnh nhau; trong mỗi loại, các cung xanh lam là sự vào và sự giải quyết. Trong C trưởng trên các hợp âm này:</p>
      ${tbl(['example', 'note', 'against', 'in', 'out', 'beat'], M.GALLERY.filter(g => !g.pedal).flatMap(g => M.G[g.key].ncts.map(n => [n.name, sh(n.n), n.chord, M.moveWord(n.in), M.moveWord(n.out), n.accented ? 'on' : 'off'])))}
      <p>Trong kỳ thi, kiểm tra hợp âm trước: một nốt thuộc hợp âm không phải âm ngoài hợp âm, dù nó di chuyển thế nào. Rồi đọc chuyển động hai bên, rồi đến phách.</p>`,
    cam: { target: [ST.nct, 0.6, 0], az: -2, el: 6, dist: 88 }, lit: 'et', look: {}, scene: 'nct',
    fig: "Chín âm trang trí",
  },
  {
    kicker: '6.4', title: "Âm treo", sub: "chuẩn bị, treo, giải quyết; 4–3, 7–6, 9–8, 2–3",
    body: `
      <p class="lede"><b>Âm treo</b> giữ một nốt từ hợp âm này sang hợp âm kế tiếp, nơi nó là nghịch âm, rồi giải quyết nó đi xuống theo bậc. Nghịch âm đến từ việc bè kia di chuyển trong khi bè này đứng yên.</p>
      <ol>
        <li><b>Chuẩn bị</b>: nốt vang như một thuận âm (một âm hợp âm) trong hợp âm đầu.</li>
        <li><b>Treo</b>: nó được nối hoặc giữ khi hợp âm đổi; giờ nó là nghịch âm, trên phách mạnh.</li>
        <li><b>Giải quyết</b>: nó đi xuống một bậc tới một âm hợp âm của hợp âm mới.</li>
      </ol>
      <p>Âm treo được gọi tên bằng hai số quãng phía trên bè trầm: nghịch âm, rồi sự giải quyết của nó. Bốn loại thông dụng:</p>
      ${tbl(['suspension', "chữ số (chuẩn bị, treo, giải quyết)", "bè bị treo"], M.SUS_TYPES.map(S => [S.fig, S.figs.join(', '), S.held === 'up' ? "một bè trên" : "bè trầm"]))}
      ${SUS2('4–3')} ${SUS2('7–6')}
      ${SUS2('9–8')} ${SUS2('2–3')}
      <p>Trong <b>2–3</b>, bè trầm là bè bị treo: nó giữ trong khi bè trên di chuyển để tạo quãng hai, rồi bè trầm đi xuống một bậc để tạo quãng ba. 9–8 tính là quãng chín (không phải quãng hai) và giải quyết về quãng tám phía trên bè trầm; hình lần lượt xoay qua cả bốn.</p>`,
    cam: { target: [ST.sus, 2.4, 0], az: -3, el: 8, dist: 38 }, lit: 'suspension', look: {}, scene: 'sus',
    fig: "Giữ, va chạm, giải quyết",
  },
  {
    kicker: '6.4', title: "Viết âm treo", sub: "bè trầm đánh số, bốn bè, đánh lại và chuỗi",
    body: `
      <p class="lede">Trong một bè trầm đánh số hay một chuỗi hợp âm bằng chữ số La Mã, chữ số Ả Rập có thể đòi hỏi một âm treo: <b>4–3</b> dưới một nốt bè trầm nghĩa là một quãng bốn phía trên nó di chuyển tới quãng ba, một âm treo 4–3.</p>
      ${score({ clef: 'bass', time: '4/4', notes: "C3h G2q G2q | C3w", under: ['', '4', '3', ''], play: true, bpm: 66, label: "Một bè trầm đánh số: dưới G, 4 rồi 3" })}
      <p>Được thực hiện trong bốn bè, soprano chuẩn bị C trên I, giữ nó khi bè trầm di chuyển tới G, và giải quyết về B trên V:</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.SUS_SATB.S, stem: 'up' }, { notes: M.SUS_SATB.A, stem: 'down' }] }, { clef: 'bass', voices: [{ notes: M.SUS_SATB.T, stem: 'up' }, { notes: M.SUS_SATB.B, stem: 'down' }] }],
        time: '4/4', under: ['I', "V  4", '3', 'I'], play: true, bpm: 66, label: "Bốn bè: I, V với âm treo 4–3 ở soprano, I" })}
      <p>Khi bạn viết một âm treo:</p>
      <ul>
        <li>Chuẩn bị nó như một thuận âm, dài ít nhất bằng âm treo, trên phách yếu hơn.</li>
        <li>Đặt âm treo trên phách mạnh hơn; giải quyết nó <b>đi xuống theo bậc</b>.</li>
        <li>Đừng nhân đôi nốt giải quyết ở bè khác (trừ bè trầm trong 9–8), để nó không bị nghe trước khi âm treo giải quyết.</li>
      </ul>
      <p><b>Âm treo đánh lại</b> đánh lại nốt giữ thay vì nối nó. Nó vẫn là âm treo: cùng sự chuẩn bị, cùng cao độ, cùng sự giải quyết.</p>
      ${grand({ up: M.CHAIN_REART, lo: M.CHAIN.lo, rn: M.CHAIN.rn }, "Một chuỗi âm treo 7–6 đánh lại", { bpm: 72 })}
      <p>Trong một <b>chuỗi âm treo</b>, mỗi sự giải quyết trở thành sự chuẩn bị của âm kế tiếp. Hình chơi ba âm treo 7–6 liên tiếp trên bè trầm đi xuống theo bậc: ${M.CHAIN.ncts.map(n => `${sh(n.n)} (${n.fig})`).join(', ')}.</p>`,
    cam: { target: [ST.chain, 0.8, 0], az: -3, el: 8, dist: 42 }, lit: 'chain', look: {}, scene: 'chain',
    fig: "Một chuỗi âm treo 7–6",
  },
  {
    kicker: '6.4', title: "Âm trễ", sub: "âm treo giải quyết đi lên",
    body: `
      <p class="lede"><b>Âm trễ</b> (RET), còn gọi là <b>âm treo giải quyết đi lên</b>, được chuẩn bị và giữ như âm treo nhưng giải quyết <b>đi lên</b> theo bậc.</p>
      ${ex('ret')}
      <p>Ở đây âm dẫn ${sh(n0('ret').n)} được giữ từ V sang I, ở quãng ${n0('ret').fig.split('–')[0]} phía trên bè trầm mới, và chỉ sau đó mới đi lên ${sh(M.voice(M.G.ret.up)[2].notes[0])}: một âm trễ ${n0('ret').fig}. Trong hình nó nằm dưới âm treo 4–3: cùng ba bước, bước cuối đi theo chiều khác.</p>
      <p>Âm trễ thông dụng nhất chính là loại này, âm dẫn bị trì hoãn trên đường về chủ âm (7–8), hay quãng ba của hợp âm bị trì hoãn từ bên dưới (2–3 ở bè trên).</p>
      ${listen(M.playOf(M.G.sus.up, M.G.sus.lo), { bpm: 66, text: "Âm treo (giải quyết đi xuống)" })} ${listen(M.playOf(M.G.ret.up, M.G.ret.lo), { bpm: 66, text: "Âm trễ (giải quyết đi lên)" })}
      <p>Trong kỳ thi AP, bạn viết âm treo, nhưng chỉ nhận biết âm trễ.</p>`,
    cam: pair('sus', 'ret', 48), lit: 'ret', look: {}, scene: 'nct',
    fig: "Giải quyết đi xuống, giải quyết đi lên",
  },
  {
    kicker: '6.5', title: "Mô-típ", sub: "lặp lại, dời giọng, đảo, ngược",
    body: `
      <p class="lede"><b>Mô-típ</b> là một ý tưởng ngắn về giai điệu hoặc tiết tấu xuất hiện lại và được phát triển xuyên suốt bản nhạc. Các câu nhạc được xây từ mô-típ; nhà soạn nhạc biến đổi chúng bằng những thủ pháp gọi là <b>biến đổi mô-típ</b> (hay <b>biến đổi chủ đề</b>).</p>
      <p>Mô-típ của hình, hai bước đi lên và một bước nhảy xuống:</p>
      ${score({ clef: 'treble', time: '2/4', notes: M.MOTIVE, play: true, bpm: 80, label: "Mô-típ: C D E, xuống G" })}
      <p>Một số thủ pháp chỉ đổi cao độ; một số đổi cả cao độ lẫn tiết tấu:</p>
      ${tbl(['procedure', "điều thay đổi", "mô-típ trở thành"], M.PITCH_SET.map(k => [M.X[k].name, M.X[k].what, M.X[k].ns.map(x => sh(x.n)).join(' ')]))}
      ${score({ clef: 'treble', time: '2/4', notes: M.PITCH_SET.map(k => M.X[k].tokens).join(' | '), under: M.PITCH_SET.flatMap(k => M.X[k].ns.map((_, i) => i ? '' : M.X[k].name.toLowerCase())), play: true, bpm: 80, label: "Lặp lại, dời giọng, đảo và ngược của mô-típ" })}
      <p><b>Lặp lại</b> là nguyên văn. <b>Dời giọng</b> chuyển mọi nốt đi cùng một quãng (ở đây trong giọng; nếu lặp ngay lập tức, nó tạo thành chuỗi tiến, 6.6). <b>Đảo giai điệu</b> lật ngược mỗi quãng: đi lên một bậc thành đi xuống một bậc. <b>Ngược</b> chơi mô-típ từ cuối về đầu, cả cao độ lẫn tiết tấu.</p>`,
    cam: { target: [ST.motive - 1, 0.3, 0], az: -3, el: 6, dist: 36 }, lit: 'transformed', look: { rhythm: 0 }, scene: 'motive',
    fig: "Một mô-típ được biến đổi",
  },
  {
    kicker: '6.5', title: "Biến đổi tiết tấu", sub: "kéo giãn, rút ngắn, chia nhỏ, mở rộng",
    body: `
      <p class="lede">Hai thủ pháp chỉ đổi tiết tấu. <b>Kéo giãn</b> làm dài mọi trường độ, thường nhân đôi; <b>rút ngắn</b> làm ngắn mọi trường độ, thường giảm một nửa. Cao độ giữ nguyên.</p>
      ${score({ clef: 'treble', time: '2/4', notes: `${M.X.augmentation.tokens} | ${M.X.diminution.tokens} rq`, play: true, bpm: 80, label: "Mô-típ kéo giãn, rồi rút ngắn" })}
      <p>Hai thủ pháp nữa đổi độ dài của nó. <b>Chia nhỏ</b> lấy một phần của mô-típ (một mảnh) và chỉ phát triển riêng phần đó, thường lặp lại; <b>mở rộng</b> làm mô-típ dài thêm bằng cách thêm nốt, thường ở cuối.</p>
      ${tbl(['procedure', "điều thay đổi", "mô-típ trở thành"], M.RHYTHM_SET.map(k => [M.X[k].name, M.X[k].what, M.voice(M.X[k].tokens).map(e => `${sh(e.notes[0])}<sub>${e.d}</sub>`).join(' ')]))}
      ${score({ clef: 'treble', time: '2/4', notes: `${M.X.fragmentation.tokens} | ${M.X.extension.tokens}`, play: true, bpm: 80, label: "Chia nhỏ, rồi mở rộng mô-típ" })}
      <p>Trường độ ở trên: <sub>s</sub> nốt móc kép, <sub>e</sub> nốt móc đơn, <sub>q</sub> nốt đen, <sub>h</sub> nốt trắng. Trong kỳ thi bạn nghe hoặc thấy một mô-típ và một đoạn sau đó rồi gọi tên thủ pháp. Kiểm tra cao độ trước (giống, dời, lộn ngược, ngược), rồi tiết tấu (dài hơn, ngắn hơn), rồi độ dài (cắt, kéo dài).</p>`,
    cam: { target: [ST.motive - 1, 0.3, 0], az: -3, el: 6, dist: 36 }, lit: 'transformed', look: { rhythm: 1 }, scene: 'motive',
    fig: "Dài hơn, ngắn hơn, cắt, mở rộng",
  },
  {
    kicker: '6.6', title: "Chuỗi tiến giai điệu", sub: "một đoạn được lặp lại ở một mức cao độ khác",
    body: `
      <p class="lede"><b>Chuỗi tiến giai điệu</b> là một đoạn giai điệu được theo sau ngay lập tức bởi một hay nhiều lần dời giọng của nó. Quãng dời giọng thường giữ nguyên: một chuỗi tiến đi xuống một bậc cứ tiếp tục đi xuống một bậc.</p>
      ${score({ clef: 'treble', time: '3/4', notes: M.SEQ_ALL, under: [...M.SEQ.flatMap((_, k) => M.voice(M.SEQ_SEG).map((e, i) => i ? '' : `${k + 1}`)), '', '', ''], play: true, bpm: 96, label: "Một đoạn G F E C, rồi cùng đoạn ấy thấp hơn một bậc hai lần, rồi một chỗ kết" })}
      <p>Ở đây đoạn ${M.voice(M.SEQ[0]).map(e => sh(e.notes[0])).join(' ')} được theo sau bởi ${M.SEQ.slice(1).map(s => M.voice(s).map(e => sh(e.notes[0])).join(' ')).join(', then ')}: mỗi lần phát biểu thấp hơn một bậc.</p>
      <ul>
        <li>Thường một chuỗi tiến có hai hoặc ba lần phát biểu, hiếm khi nhiều hơn: sau đó nó bắt đầu nghe máy móc.</li>
        <li>Trong một giọng, các quãng điều chỉnh theo thang âm (chuỗi tiến <b>diatonic</b> hay chuỗi tiến giọng: quãng ba trưởng có thể thành thứ). Nếu mọi quãng được giữ chính xác, kể cả dấu hóa, đó là chuỗi tiến <b>thực</b>.</li>
        <li>Chuỗi tiến không phải là lặp lại: đoạn nhạc phải chuyển sang một mức cao độ mới.</li>
      </ul>
      <p>Chuỗi tiến giai điệu thường đi cùng một chuỗi tiến hòa thanh, ở trang kế.</p>`,
    cam: { target: [ST.mseq, 1.6, 0], az: -3, el: 6, dist: 54 }, lit: 'mseq', look: {}, scene: 'mseq',
    fig: "Thấp hơn một bậc, hai lần",
  },
  {
    kicker: '6.7', title: "Chuỗi tiến hòa thanh", sub: "một mẫu hợp âm được lặp lại ở một mức cao độ khác; quãng năm đi xuống",
    body: `
      <p class="lede"><b>Chuỗi tiến hòa thanh</b> là một đoạn hợp âm được theo sau ngay lập tức bởi một hay nhiều lần dời giọng của nó, cũng thường theo một quãng không đổi.</p>
      <p>Phổ biến nhất là <b>chuỗi tiến quãng năm đi xuống</b> (chuỗi tiến vòng): mỗi âm gốc đi xuống một quãng năm (hoặc lên một quãng bốn) tới âm kế tiếp. Trong C trưởng cặp I–IV được dời xuống một bậc, ba lần:</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: hv(0), stem: 'up' }, { notes: hv(1), stem: 'down' }] }, { clef: 'bass', voices: [{ notes: hv(2), stem: 'up' }, { notes: hv(3), stem: 'down' }] }],
        time: '2/2', under: M.HSEQ_RN, play: true, bpm: 88, label: `Chuỗi tiến quãng năm đi xuống: ${M.HSEQ_RN.join(' ')}` })}
      <p>Các âm gốc: ${M.HSEQ.map(c => sh(M.rootOf(c))).join(' → ')}. Mẫu của hai hợp âm đầu, cả các bè, được lặp lại thấp hơn một bậc mỗi lần.</p>
      <p>Bên trong một chuỗi tiến, mô hình lấn át một số thói quen thông thường: ở đây vii° đứng ở thể gốc, và cách dàn bè nghiêm ngặt nhân đôi âm gốc của nó, tức âm dẫn. Cả hai được chấp nhận vì logic của chuỗi tiến dẫn dắt đôi tai.</p>
      <p>Các chuỗi tiến hòa thanh khác dời mẫu lên một bậc (ví dụ, bằng cách xen kẽ thể gốc và thể đảo thứ nhất, chuỗi 5–6 đi lên) hoặc xuống một quãng ba. Hãy nghe một mẫu hợp âm ngắn cứ bắt đầu lại cao hơn hoặc thấp hơn một bậc; soprano thường tạo một chuỗi tiến giai điệu cùng lúc.</p>`,
    cam: { target: [ST.hseq + 0.6, 1.2, 0], az: -3, el: 6, dist: 56 }, lit: 'hseq', look: {}, scene: 'hseq',
    fig: "Quãng năm đi xuống",
  },
];

const nfacts = k => () => { const n = n0(k); return [['note', T.show(n.n)], ['against', `${n.chord} (${M.chordTones(n.chord).map(sh).join(' ')})`], ['approached', M.moveWord(n.in)], ['left', M.moveWord(n.out)], ['beat', n.accented ? "đúng phách (nhấn)" : "giữa các phách (không nhấn)"], ...n.fig ? [['figures', n.fig]] : []]; };
export const PLATES = {
  open: { text: "Một giai điệu gồm các âm hợp âm, được trang trí: mỗi nốt đỏ vang đối nghịch với một hợp âm mà nó không thuộc về, và được gọi tên theo cách nó đến và rời đi.", facts: () => M.OPEN.ncts.map(n => [T.show(n.n), `${n.name}${n.fig ? ` ${n.fig}` : ''}, ${how(n)}`]) },
  pt: { text: "Âm qua lấp một quãng ba giữa hai âm hợp âm: bước vào, bước tiếp cùng chiều. Giữa các phách nó không nhấn.", facts: nfacts('pt') },
  apt: { text: "Âm qua nhấn rơi vào phách, vang cùng hợp âm mới trước khi bước vào hợp âm đó.", facts: nfacts('apt') },
  nt: { text: "Âm láng giềng bước ra khỏi một âm hợp âm và quay thẳng về: ở trên nó (láng giềng trên) hoặc ở dưới nó (láng giềng dưới).", facts: () => M.G.nt.ncts.map(n => [n.name, `${T.show(n.n)}, ${how(n)}`]) },
  app: { text: "Appoggiatura nhảy vào một nghịch âm trên phách và giải quyết theo bậc, thường theo chiều ngược lại.", facts: nfacts('app') },
  et: { text: "Âm thoát bước ra khỏi một âm hợp âm, lệch phách, rồi nhảy theo chiều ngược lại tới hợp âm kế tiếp.", facts: nfacts('et') },
  sus: { text: "Một âm treo: được chuẩn bị như âm hợp âm, giữ khi bè trầm đổi (giờ là nghịch âm), giải quyết đi xuống theo bậc.", facts: nfacts('sus') },
  ant: { text: "Âm đón trước cho vang sớm một nốt của hợp âm kế tiếp; khi hợp âm đến, nốt được lặp lại.", facts: nfacts('ant') },
  ped: { text: "Nốt kéo dài: một nốt giữ dưới hòa âm thay đổi. Nó thuộc một số hợp âm phía trên nó và va chạm với những hợp âm khác.", facts: () => [['held', T.show(M.PEDAL.n)], ["các hợp âm phía trên", M.G.ped.rn.map(([, r]) => r).join(' – ')], ["nghịch với", M.PEDAL.against.join(', ')]] },
  ret: { text: "Âm trễ là âm treo giải quyết đi lên: ở đây âm dẫn được giữ sang hợp âm chủ.", facts: nfacts('ret') },
  bassline: { text: "Các nốt đen được làm sinh động bằng các âm qua nốt móc đơn: dưới soprano giữ dài ở ô nhịp 1, trong hoán đổi bè ở ô nhịp 2.", facts: () => [["các âm qua ở bè trầm", M.BASSLINE.loN.map(n => T.show(n.n)).join(', ')], ["âm qua ở soprano", M.BASSLINE.upN.map(n => T.show(n.n)).join(', ')], ['all', "không nhấn, bước–bước"]] },
  susstaff: { text: "Âm treo được đo so với bè trầm: các số của nó là các quãng phía trên bè trầm, quãng kép được rút gọn (trừ số 9 của 9–8).", facts: () => [["khuông nhạc trên", 'treble'], ["khuông nhạc dưới", 'bass']] },
  suspension: { text: "Chuẩn bị (một thuận âm), treo (nốt được giữ, giờ nghịch với bè trầm mới), giải quyết (xuống một bậc). Bốn loại lần lượt xoay trong hình.", facts: s => { const a = M.susAt(s); return [['type', a.T.fig], ['now', M.PHASE[a.ph]], ['figures', a.T.figs.join(', ')], ["bè được giữ", a.T.held === 'up' ? 'upper' : 'bass']]; } },
  chain: { text: "Một chuỗi âm treo: mỗi sự giải quyết được giữ sang để thành sự chuẩn bị kế tiếp, trên bè trầm đi xuống theo bậc.", facts: () => M.CHAIN.ncts.map(n => [T.show(n.n), `${n.fig} over ${n.chord}`]) },
  motive: { text: "Mô-típ: một ý tưởng ngắn xuất hiện lại và được phát triển. Hai bước đi lên, rồi nhảy xuống một quãng sáu.", facts: () => [['notes', M.voice(M.MOTIVE).map(e => T.show(e.notes[0])).join(' ')], ['rhythm', "móc đơn, móc đơn, đen, đen"]] },
  transformed: { text: "Mô-típ được biến đổi. Mỗi nốt trượt từ chỗ của nó trong mô-típ tới chỗ mà thủ pháp đặt nó.", facts: s => { const a = M.motiveAt(s, false); return [['procedure', a.x.name], ["điều thay đổi", a.x.what], ['notes', a.x.ns.map(x => T.show(x.n)).join(' ')]]; } },
  mseq: { text: "Một chuỗi tiến giai điệu: đoạn nhạc, rồi cùng đoạn ấy thấp hơn một bậc, rồi lại nữa.", facts: s => { const a = M.seqAt(s); return [['statement', a.k < M.SEQ.length ? `${a.k + 1} of ${M.SEQ.length}` : 'cadence'], ['interval', "xuống một bậc mỗi lần"]]; } },
  statements: { text: "Ba lần phát biểu của một đoạn, mỗi lần thấp hơn một bậc diatonic.", facts: () => M.SEQ.map((s, k) => [`statement ${k + 1}`, M.voice(s).map(e => sh(e.notes[0])).join(' ')]) },
  hseq: { text: "Chuỗi tiến quãng năm đi xuống: cặp I–IV và các lần dời xuống một bậc của nó.", facts: s => { const a = M.hseqAt(s), k = Math.min(a.k, M.HSEQ.length - 1); return [['chord', M.HSEQ_RN[k]], ['root', sh(M.rootOf(M.HSEQ[k]))], ['pair', `${Math.floor(k / 2) + 1} trên 4`]]; } },
  roots: { text: "Các âm gốc lần lượt đi xuống một quãng năm và lên một quãng bốn, nên âm gốc của mỗi hợp âm cao hơn âm gốc của hợp âm sau một quãng năm.", facts: () => [['roots', M.HSEQ.map(c => sh(M.rootOf(c))).join(' ')]] },
};
