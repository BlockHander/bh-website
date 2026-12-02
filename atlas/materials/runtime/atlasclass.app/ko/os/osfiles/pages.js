// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const n = x => x.toLocaleString('en-US');
const ms = (x, d = 2) => x.toFixed(d);
const size = b => (b >= M.TB ? `${b / M.TB} TB` : b >= M.GB ? `${b / M.GB} GB` : b >= M.MB ? `${b / M.MB} MB` : `${b / M.KB} KB`);

export const PAGES = [
  {
    kicker: "6단원", title: "파일 시스템", sub: "프로그램과 기계보다 오래가는 저장 장치",
    body: `
      <p class="lede">전원이 꺼지면 메모리는 모든 것을 잊습니다. <b>파일 시스템</b>은 데이터를 디스크에 이름 붙은 파일과 폴더로 정리해 두어, 충돌과 재부팅에도 데이터가 살아남게 합니다.</p>
      <p>가장 큰 문제는 디스크가 느리다는 점이고, 회전하는 하드 디스크는 특히 독특하게 느립니다. 블록 하나를 읽으려면 암이 알맞은 트랙으로 <b>탐색</b>(seek)하고, 플래터가 블록을 헤드 아래로 <b>회전</b>시킬 때까지 기다린 다음, 블록을 <b>전송</b>해야 합니다.</p>
      <p>${n(M.RPM)} RPM에서는 한 바퀴에 60,000 ÷ ${n(M.RPM)} = ${ms(M.ROT)} ms가 걸리므로, 평균 대기 시간은 반 바퀴, 즉 ${ms(M.HALF)} ms입니다. 일반적인 드라이브(탐색 ${M.SEEK} ms, 읽기 시작 후 ${M.RATE} MB/s)라면 다음과 같습니다.</p>
      ${tbl(['', 'seek', 'rotation', 'transfer', 'total', 'rate'], [[`랜덤 ${M.BLOCK / M.KB} KB 블록 하나`, `${M.SEEK} ms`, `${ms(M.HALF)} ms`, `${ms(M.XFER, 3)} ms`, `${ms(M.RAND)} ms`, `${ms(M.RAND_RATE)} MB/s`], [`한 번에 읽는 ${M.SEQ} MB`, `${M.SEEK} ms`, `${ms(M.HALF)} ms`, `${M.SEQ / M.RATE * 1000} ms`, `${ms(M.SEQ_MS, 1)} ms`, `${ms(M.SEQ_RATE, 0)} MB/s`]])}
      <p>흩어진 작은 블록을 읽는 것은 긴 구간 하나를 읽는 것보다 약 ${Math.round(M.SEQ_RATE / M.RAND_RATE)}배 느립니다. 이 장의 거의 모든 설계 선택은 관련된 데이터를 가까이 두고 큰 덩어리로 쓰는 것을 목표로 합니다.</p>
      <p>SSD(solid-state drive)는 움직이는 부품이 없어서 랜덤 읽기가 밀리초 대신 수십 마이크로초 걸립니다. 하지만 순차 접근이 여전히 더 빠르고, 아래의 파일 시스템 설계는 둘 다에서 쓰입니다.</p>`,
    cam: { target: [ST.disk + 1.4, 1.2, 0], az: -14, el: 30, dist: 30 }, lit: 'p_platter', look: {}, scene: 'sc_disk',
    fig: "하드 디스크 읽기",
  },
  {
    kicker: "6.1 · 파일과 디렉터리", title: "파일, 디렉터리, 경로", sub: "숫자에 붙인 이름",
    body: `
      <p class="lede">파일 시스템 안에서 파일에는 이름이 없습니다. 파일은 번호로 알려진 <b>아이노드</b>(inode, 인덱스 노드)입니다. 아이노드는 파일의 크기, 소유자, 권한, 시간, 그리고 블록이 디스크 어디에 있는지를 담은 레코드입니다.</p>
      <p><b>디렉터리</b>는 (이름, 아이노드 번호) 쌍의 목록을 내용으로 가진 파일입니다. 디렉터리는 <b>루트</b> <code>/</code>에서 시작해 중첩되며, 루트는 리눅스 ext 파일 시스템에서 아이노드 ${M.INUM[0]}번입니다. 그중 세 개를 보겠습니다.</p>
      ${M.DIRS.map((d, i) => `<p><code>${M.PATH.slice(0, i + 1).join('/').replace('//', '/')}</code> (inode ${M.INUM[i]})</p>${tbl(["파일 이름", 'inode'], d)}`).join('')}
      <p><code>/home/ana/notes.txt</code>를 열려면 커널이 경로를 이름 하나씩 따라갑니다. 루트의 아이노드를 읽어 데이터를 찾고, 그 데이터를 읽어 <code>home</code>을 찾는 식입니다. 파일의 첫 바이트에 닿기 전에 디스크 읽기가 ${M.READS.length}번 필요합니다.</p>
      ${tbl(['read', 'what'], M.READS.map(([k, num, p], i) => [i + 1, `${['inode', "디렉터리 데이터"][k]} ${num} (<code>${p}</code>)`]))}
      <p>그래서 <code>open()</code>은 <b>파일 디스크립터</b>를 반환합니다. 이미 찾은 아이노드를 가리키는 작은 번호이므로, 이후의 <code>read()</code> 호출은 탐색을 건너뜁니다. 커널이 최근 쓴 디렉터리 항목을 캐시하는 이유도 같습니다.</p>
      <p>이름은 그저 항목이므로 파일은 이름을 여러 개 가질 수 있습니다. <code>ln old new</code>는 같은 아이노드에 두 번째 <b>하드 링크</b>를 추가합니다. 아이노드는 링크 수를 세고, 그 수가 0이 될 때만 파일이 삭제됩니다(이름을 지우는 시스템 호출이 <code>unlink</code>인 이유입니다).</p>`,
    cam: { target: [ST.path - 0.4, 2.8, 0], az: -4, el: 12, dist: 50 }, lit: 'p_dirs', look: {}, scene: 'sc_path',
    fig: "경로 찾기",
  },
  {
    kicker: "6.2 · 아이노드", title: "파일의 블록이 있는 곳", sub: "직접 포인터와 간접 포인터",
    body: `
      <p class="lede">파일은 고정 크기 블록(여기서는 ${M.BLOCK / M.KB} KB)에 저장되며, 빈 곳이면 어디든 흩어져 있습니다. 아이노드는 몇 바이트짜리부터 테라바이트급까지 모든 파일에 대해 각 블록의 위치를 알려 주어야 합니다.</p>
      <p>ext2 파일 시스템(과 ext3)은 아이노드마다 포인터 15개를 쓰며, 각 포인터는 ${M.PTR}바이트입니다.</p>
      <ul>
        <li><b>직접 포인터 ${M.DIRECT}개</b>: 파일의 처음 ${M.DIRECT}개 블록을 가리킵니다.</li>
        <li><b>단일 간접</b> 포인터 하나: 포인터만 가득 담은 블록을 가리키며, 그 수는 ${n(M.BLOCK)} ÷ ${M.PTR} = ${n(M.PER)}개입니다.</li>
        <li><b>이중 간접</b> 포인터 하나: 포인터 블록들을 가리키는 포인터 블록을 가리킵니다.</li>
        <li><b>삼중 간접</b> 포인터 하나: 한 단계 더 깊습니다.</li>
      </ul>
      ${tbl(["어느 포인터", "닿는 블록 수", 'bytes'], [['direct', M.DIRECT, size(M.REACH[0])], ["단일 간접", n(M.PER), size(M.REACH[1])], ["이중 간접", `${n(M.PER)}² = ${n(M.PER ** 2)}`, size(M.REACH[2])], ["삼중 간접", `${n(M.PER)}³`, size(M.REACH[3])]])}
      <p>(여기서 1 KB = 1,024바이트입니다.) 대부분의 파일인 작은 파일은 직접 포인터만으로 충분하고, 드문 거대 파일만 단계가 더 늘어나는 비용을 치릅니다. 포인터만으로는 약 ${size(M.REACH[3])}까지 닿을 수 있지만, ext2는 다른 이유로 파일을 2 TB로 제한합니다.</p>
      <p>바이트 <i>x</i>를 찾으려면 블록 크기로 나누어 파일의 블록 번호를 구한 뒤, 따라갑니다.</p>
      ${tbl(['byte', "파일 블록", "어느 포인터", 'index', "디스크 읽기"], M.OFFS.map((o, i) => [n(o), n(M.LOCS[i].block), M.LOCS[i].label, M.LOCS[i].idx.join(', '), M.LOCS[i].reads]))}
      <p>예를 들어 ${n(M.OFFS[2])} ÷ ${n(M.BLOCK)} = ${n(M.LOCS[2].block)}(내림)입니다. 직접 블록 ${M.DIRECT}개와 단일 간접 블록 ${n(M.PER)}개를 빼면 ${n(M.LOCS[2].block - M.DIRECT - M.PER)}이고, 이중 간접 블록의 ${M.LOCS[2].idx[0]}번째 항목, 그다음 그것이 가리키는 블록의 ${M.LOCS[2].idx[1]}번째 항목입니다. (최신 ext4는 대신 <b>익스텐트</b>(extent)를 기록합니다. “${M.BLOCK / M.KB} KB 블록 5,000~5,999”처럼 연속된 구간 전체를 항목 하나로 나타냅니다.)</p>`,
    cam: { target: [ST.inode + 0.4, 3.0, 0], az: -4, el: 12, dist: 48 }, lit: 'p_ptrs', look: {}, scene: 'sc_inode',
    fig: "아이노드의 포인터",
  },
  {
    kicker: "6.3 · 디스크 레이아웃", title: "디스크 위의 파일 시스템", sub: "슈퍼블록, 비트맵, 아이노드, 데이터",
    body: `
      <p class="lede">여기 (아주 작은) 파일 시스템 전체가 있습니다. 대부분의 유닉스 파일 시스템처럼 배치된, ${M.BLOCK / M.KB} KB 블록 ${M.NBLK}개짜리 디스크입니다.</p>
      ${tbl(['blocks', 'region', 'holds'], M.REGIONS.map(([, name, a, b]) => [b - a > 1 ? `${a}–${b - 1}` : a, name, { superblock: "파일 시스템의 크기와 나머지 모든 것의 위치", 'inode bitmap': "아이노드마다 1비트: 사용 중 또는 비어 있음", 'data bitmap': "데이터 블록마다 1비트: 사용 중 또는 비어 있음", 'inode table': `아이노드 자체: ${M.ISIZE}바이트 아이노드, 블록당 ${M.BLOCK / M.ISIZE}개, 모두 ${M.NINODES}개`, 'data region': `파일과 디렉터리 내용을 담은 ${M.NDATA}개 블록` }[name]]))}
      <p>아이노드 번호는 그 위치를 알려 줍니다. 아이노드 <i>n</i>은 테이블의 바이트 <i>n</i> × ${M.ISIZE} 위치에 있습니다. 아이노드 ${M.FILE_INUM}번은 바이트 ${n(M.FILE_INUM * M.ISIZE)}에서 시작하며, 이는 테이블의 ${Math.floor(M.FILE_INUM * M.ISIZE / M.BLOCK)}번째 블록, 즉 디스크 블록 ${M.inodeBlock(M.FILE_INUM)}에 있습니다.</p>
      <p>그림은 이 파일에 블록 하나를 덧붙입니다. 디스크의 세 곳에 쓰기 세 번이 필요합니다.</p>
      ${tbl(['write', "블록으로", 'why'], M.APPEND.map(([w, b], i) => [w, b, ["데이터 블록 표시 " + M.NEW_BLOCK + ' used', "새 블록을 가리키는 포인터를 추가하고 크기를 늘림", "새 데이터 자체"][i]]))}
      <p>실제 파일 시스템은 디스크를 이런 그룹 여러 개(ext4의 <b>블록 그룹</b>)로 나누고, 그룹마다 자기 비트맵과 아이노드를 두며, 파일의 아이노드와 데이터를 같은 그룹 안에 서로 가깝게 두려 합니다. 그러면 탐색이 짧아집니다.</p>`,
    cam: { target: [ST.layout, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'p_regions', look: {}, scene: 'sc_layout',
    fig: "블록 예순네 개",
  },
  {
    kicker: "6.4 · 충돌 일관성", title: "충돌과 저널링", sub: "먼저 미리 쓰고, 그다음 제자리에 쓰기",
    body: `
      <p class="lede">지난 페이지의 덧붙이기는 블록 세 개를 씁니다. 디스크는 이를 하나씩 쓰며, 둘 사이 어디에서든 전원이 나갈 수 있습니다.</p>
      ${tbl(["이 블록들만 디스크에 닿았음", "남은 것"], M.PARTIAL.map(([w, r]) => [w.join(' + '), r]))}
      <p>초기 유닉스는 충돌 뒤에 <code>fsck</code>를 실행했습니다. 모든 아이노드, 비트맵, 디렉터리를 훑어 서로 맞지 않는 것을 고치는 방식입니다. 동작은 하지만 디스크 전체를 읽어야 해서, 큰 디스크에서는 몇 시간이 걸립니다.</p>
      <p>현대 파일 시스템(ext3, ext4, NTFS, XFS)은 대신 <b>저널링</b>을 합니다. 데이터베이스의 선행 기록 로그(write-ahead log)와 같은 발상입니다. 실제 블록을 건드리기 전에, 하려는 일을 적은 메모를 저널이라는 예약된 영역에 먼저 씁니다.</p>
      <ol>
        <li><b>저널 쓰기:</b> 트랜잭션 시작 블록, 그다음 새 아이노드, 비트맵, 데이터의 복사본: ${M.TX.slice(0, 4).join(', ')}.</li>
        <li><b>저널 커밋:</b> 이것들이 디스크에 안전하게 기록되면 트랜잭션 종료 블록 ${M.TX[4]}을 씁니다. 섹터 하나이므로 디스크는 전부 쓰거나 아예 쓰지 않습니다.</li>
        <li><b>체크포인트:</b> 블록을 실제 위치에 씁니다.</li>
        <li><b>해제:</b> 트랜잭션을 완료로 표시하여 그 저널 공간을 다시 쓸 수 있게 합니다.</li>
      </ol>
      <p>충돌 뒤에 복구는 저널의 커밋된 트랜잭션을 모두 다시 실행하고(redo 로깅), ${M.TX[4]}이 없는 트랜잭션은 무시합니다. 저널의 끝부분만 읽으므로 복구는 몇 초면 끝납니다.</p>
      <p>모든 데이터 블록을 두 번 복사하는 것은 비싸므로, ext3와 ext4는 기본으로 <b>ordered</b> 모드에서 메타데이터만 저널링합니다. 데이터 블록을 먼저 제자리에 쓰고, 그다음 아이노드와 비트맵을 저널링합니다. 그러면 포인터가 가리키는 데이터보다 먼저 커밋되는 일이 없습니다.</p>`,
    cam: { target: [ST.journal + 0.2, 2.4, 0], az: -4, el: 18, dist: 38 }, lit: 'p_journal', look: {}, scene: 'sc_journal',
    fig: "저널링 쓰기",
  },
  {
    kicker: "6.5 · RAID", title: "RAID", sub: "여러 디스크를 하나처럼, 더 빠르고 더 안전하게",
    body: `
      <p class="lede">디스크는 고장 납니다. <b>RAID</b>(redundant array of inexpensive disks, 패터슨, 깁슨, 카츠, 1988)는 여러 디스크를 묶어 더 크고, 더 빠르고, 더 믿을 만한 디스크 하나로 만듭니다. 각각 ${M.DISKTB} TB인 디스크 ${M.NDISK}개가 있다고 합시다.</p>
      ${tbl(['level', 'how', 'usable', "잃어도 되는 디스크 수"], M.RAID.map(([l, h, c, f]) => [l, h, `${c} TB`, f === 1 && l === 'RAID 1' ? "1 (각 쌍에서 하나)" : f]))}
      <ul>
        <li><b>RAID 0</b>은 연속된 블록을 디스크에 나누어 놓으므로, 큰 읽기가 ${M.NDISK}개를 모두 한꺼번에 씁니다. 복사본이 없어서 디스크 하나만 잃어도 배열 전체를 잃습니다.</li>
        <li><b>RAID 1</b>은 모든 블록을 디스크 두 개에 씁니다. 공간의 절반이 복사본에 쓰입니다.</li>
        <li><b>RAID 5</b>는 스트라이프마다 <b>패리티</b> 블록 하나를 둡니다. 나머지 블록의 비트별 XOR입니다. 디스크 하나 분량의 공간으로 어느 한 디스크의 고장을 막습니다.</li>
      </ul>
      <p>이것을 가능하게 하는 것이 XOR입니다. 데이터 블록 세 개로 된 스트라이프 하나를 봅시다(간단히 각각 4비트).</p>
      ${tbl(['', "디스크 0", "디스크 1", "디스크 2", 'parity'], [['bits', ...M.PBYTES.map(M.bits), M.bits(M.PARITY)]])}
      <p>디스크 1이 죽으면 살아남은 것들을 XOR합니다. ${M.bits(M.PBYTES[0])} ⊕ ${M.bits(M.PBYTES[2])} ⊕ ${M.bits(M.PARITY)} = ${M.bits(M.PBYTES[0] ^ M.PBYTES[2] ^ M.PARITY)}, 잃은 블록입니다. 패리티는 스트라이프마다 디스크를 옮겨 가므로(그림 참고) 어느 한 디스크가 모든 패리티 쓰기를 떠맡지 않습니다.</p>
      <p>대가는 작은 쓰기입니다. 블록 하나를 바꾸려면 옛 값과 옛 패리티를 읽고 둘 다 써야 하므로, 1회 쓰기에 디스크 연산이 4회 듭니다. 그리고 RAID는 백업이 아닙니다. 지운 파일은 모든 디스크에서 한꺼번에 지워집니다.</p>`,
    cam: { target: [ST.raid + 0.4, 2.4, 0], az: -6, el: 16, dist: 34 }, lit: 'p_disks', look: {}, scene: 'sc_raid',
    fig: "디스크 하나를 잃은 RAID 5",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_platter: { text: "플래터는 일정한 속도로 돌며, 원하는 섹터(빨간색)가 헤드 아래로 돌아와야 합니다.", facts: () => [['speed', `${n(M.RPM)} RPM`], ["한 바퀴", `${ms(M.ROT)} ms`], ["평균 대기 시간", `${ms(M.HALF)} ms`]] },
  p_arm: { text: "랜덤 읽기 1회: 탐색, 회전 대기, 그다음 전송. 전송은 비교하면 아주 짧습니다.", facts: s => [['now', M.diskAt(at(s, 'k_disk')).phase], ["일반적인 탐색 시간", `${M.SEEK} ms`]] },
  p_dirs: { text: "각 디렉터리는 이름과 아이노드 번호의 표입니다.", facts: () => M.DIRS.map((d, i) => [M.PATH[i], `inode ${M.INUM[i]}`]) },
  p_inodes: { text: "아이노드: 파일의 크기, 소유자, 시간, 블록 포인터. 이름은 없습니다.", facts: s => { const k = M.pathAt(at(s, 'k_path')).k; return [["지금까지 읽은 횟수", k], ["파일에 닿기까지", M.READS.length]]; } },
  p_ptrs: { text: "아이노드의 포인터 15개: 직접 12개, 그다음 단일, 이중, 삼중 간접.", facts: () => [['direct', M.DIRECT], ["블록당 포인터 수", n(M.PER)]] },
  p_iblocks: { text: "간접 블록: 포인터로 가득 찬 블록.", facts: s => { const l = M.LOCS[M.inodeAt(at(s, 'k_inode')).i]; return [['byte', n(M.OFFS[M.inodeAt(at(s, 'k_inode')).i])], ["어느 포인터", l.label], ['reads', l.reads]]; } },
  p_regions: { text: "디스크의 블록 64개: 슈퍼블록, 비트맵 둘, 아이노드 테이블, 그다음 데이터.", facts: () => M.REGIONS.map(([, nm, a, b]) => [nm, b - a]) },
  p_writes: { text: "덧붙이기는 세 곳을 건드립니다. 데이터 비트맵, 아이노드, 새 데이터 블록입니다.", facts: () => M.APPEND.map(([w, b]) => [w, `block ${b}`]) },
  p_journal: { text: "저널: 트랜잭션을 여기에 먼저 쓰고, TxE로 커밋합니다.", facts: s => [['step', M.journalAt(at(s, 'k_journal')).step]] },
  p_home: { text: "블록의 실제 위치. 커밋 뒤(체크포인트)에만 씁니다.", facts: s => [['checkpointed', `3개 중 ${M.journalAt(at(s, 'k_journal')).cp}개`]] },
  p_disks: { text: "RAID 5의 디스크 네 개: 데이터가 디스크에 나뉘어 있고, 스트라이프마다 패리티 블록이 하나 있습니다.", facts: () => [['usable', `${M.NDISK * M.DISKTB} TB 중 ${(M.NDISK - 1) * M.DISKTB} TB`], ["잃어도 되는 수", "디스크 1개"]] },
  p_parity: { text: "패리티: 스트라이프의 데이터 블록들의 XOR. 살아남은 블록을 XOR하면 잃은 블록을 재구성할 수 있습니다.", facts: () => [['data', M.PBYTES.map(M.bits).join(' ⊕ ')], ['parity', M.bits(M.PARITY)]] },
};
