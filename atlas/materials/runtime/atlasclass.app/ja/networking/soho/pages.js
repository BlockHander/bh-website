// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every fact from the AP Networking framework, Unit 2.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const P0 = M.PING_STATS[0], P1 = M.PING_STATS[1], [cA, cB, cC] = M.CLASSES;
const S = M.sohoById, wired = M.SOHO_LINKS.filter(l => l[2] === 'wired').length, wless = M.SOHO_LINKS.filter(l => l[2] === 'wireless').length;
const hexTable = tbl(['step', 'divide', 'quotient', 'remainder', "16進数の1桁"], M.HEX_STEPS.map(([n, q, r], i) => [i + 1, `${n} ÷ 16`, q, r, M.hex(r)]));
const camTable = tbl(['device', "MACアドレス", 'port'], M.CAM.map(([d, m, p]) => [d, m, p]));
const classTable = tbl(['class', "ネットワークID", "デフォルトのマスク", "ホストアドレス"], M.CLASSES.map(c => [c.cls, c.net > 1 ? `${c.net} octets` : "1 オクテット", c.mask, `${M.comma(c.hosts)}（約 ${c.cls === 'A' ? "17百万" : c.cls === 'B' ? '65,000' : '254'}）`]));
const kindTable = tbl(['kind', 'range', "用途"], [
  ...M.PRIVATE.map(([c, a, b]) => [`プライベート、クラス ${c}`, `${a}–${b}`, "LANの内側だけ"]),
  ['APIPA', `${M.APIPA[0]}–${M.APIPA[1]}`, "DHCPサーバーが応答しなかった"],
  ['loopback', M.LOOPBACK, "機器自身、テスト用"],
  ['public', "それ以外はすべて使用中", "インターネットから到達できる"]]);
const mediaTable = tbl(['medium', 'cost', 'installation', 'speed', 'interference'], M.MEDIA.filter(m => m.id !== 'stp').map(m => [m.id === 'utp' ? "ツイストペア（UTPまたはSTP）" : m.name, m.cost, m.install, m.speed, m.id === 'utp' ? "EMIが多いならSTP、ほとんどの設置ではUTP" : m.emi]));
const ruleTable = tbl(['#', 'action', 'direction', 'protocol', 'port', 'for'], M.RULES.map((r, i) => [i + 1, ...r]));
const ipv4Table = tbl(['octet', 'bits', 'decimal'], M.IPV4_BITS.split('.').map((b, i) => [i + 1, b, M.fromBits(b)]));
const gwParts = M.GATEWAY_PARTS;

export const PAGES = [
  {
    kicker: "第2章", title: "共有する接続を管理する", sub: "家庭や小規模オフィスのネットワーク",
    body: `
      <p class="lede">家庭や小規模オフィスのすべての機器が、1本のインターネット接続を共有します。これが <b>SOHO</b>（small office/home office、小規模オフィス・自宅オフィス）ネットワークです。</p>
<p>図（仮の例）では、ワイヤレスゲートウェイがISPからインターネットを引き込み、共有します。スイッチが有線の機器をつなぎ、${wless} 台の機器は無線でつながります。スマートフォンがウェブサイトを読み込む間に、デスクトップは印刷し、ノートパソコンはネットワークストレージにファイルを保存します。すべて同時に、1つのネットワークの上で行われます。</p>
<p>多くの機器で共有するぶん、問題の起こる余地が増え、計画すべきことも増えます：どのアドレスが誰のものか、どのケーブルや接続を使うか、何を守るか。</p>
<p>ここは AP Networking の第2単元で、全4単元の2番目です。単元1では1台の機器の接続を管理しました。この単元では共有ネットワークを管理します：トラブルシューティング（2.1）、アドレスを含めた文書化（2.2）、アップグレード（2.3）、メディアサーバーなどの機能の追加とAIの助言の確認（2.4）、そして保護（2.5、2.6）です。単元3では、さらに多くの接続を持つネットワークへ進みます。</p>`,
    cam: { target: [ST.soho - 0.4, 0.2, -0.8], az: -6, el: 40, dist: 40 }, lit: 'flows', look: { doc: 0 }, scene: 'soho',
    fig: "SOHOネットワーク",
  },
  {
    kicker: '2.1', title: "よくある対処とインジケーターランプ", sub: "自分のSOHOネットワークをトラブルシューティングする",
    body: `
      <p class="lede">ネットワークが遅い、または接続できない、というのは、SOHOネットワークでよくある問題です。どの機器やどの物理的な接続が原因にもなりえます。</p>
<p>多くの問題は<b>よくある対処</b>で解決します：ネットワークルーターや無線アクセスポイントを再起動する。ゆるんだ、または抜けたケーブルを<b>差し直す</b>（抜いてもう一度差す）。損傷したケーブルやコネクターを交換する。それでも直らなければ、診断情報を集めてトラブルシューティングを続けます。</p>
<p>ハードウェアの故障や接続の切断は、ルーター、スイッチ、アクセスポイントの<b>インジケーターランプ</b>に表れます。読み方は機器のマニュアルやラベルで確認します。一般的には次のとおりです：</p>
${tbl(['light', "示す可能性のあること"], [["点灯または点滅する緑", "正常に動作"], ["赤またはオレンジ", "ハードウェアの問題または接続の障害"], ['unlit', "ポートまたはケーブルの故障、またはケーブルが抜けている"]])}
<p>赤、オレンジ、消灯のランプには、<b>別のEthernetケーブル</b>を試すか、ケーブルを<b>別のポート</b>に差します。図（青は緑のランプを表します）では、ポート ${M.LIGHTS.events[0].port + 1} が赤に変わり、${M.LIGHTS.events[0].fixWith} で直ります。ポート ${M.LIGHTS.events[1].port + 1} は消灯し、${M.LIGHTS.events[1].fixWith} で直ります。</p>`,
    cam: { target: [ST.lights + 0.4, 0.6, 0.6], az: -6, el: 30, dist: 36 }, lit: 'leds', look: {}, scene: 'lights',
    fig: "スイッチのランプを読む",
  },
  {
    kicker: '2.1', title: "ping でテストする", sub: "応答時間と失われたパケット",
    body: `
      <p class="lede">ネットワークの混雑やハードウェアの故障で、アプリ、ウェブサイト、サービスが遅くなったり、到達できなくなったりします。コマンドラインツールの <b>ping</b> で、接続と応答時間を確認できます。</p>
<p><code>ping ${M.PING.host}</code> は外部への接続をテストします：Googleの公開サーバーの1つにリクエストを送り、各応答の時間を測ります。</p>
<p><b>応答時間が ${M.PING.slow} ms を超える</b>、または<b>パケットが失われる</b>場合は、混雑かハードウェアの問題を示している可能性があります。<b>応答がない、またはパケット損失が100%</b>の場合は、ローカルでの切断や故障を示している可能性があります。</p>
<p>図（時間は仮の値）では、${M.PING.runs[0].how} 接続のノートパソコンが、${P0.sent} 件中 ${P0.received} 件の応答を受け取り、損失は ${P0.loss}%、平均 ${P0.avg} ms です：混雑か、電波が弱いことが原因です。</p>
<p>応答時間が ${M.PING.slow} ms 以上、またはパケット損失が1～2%を超えるときは、<b>無線ではなく有線接続にする</b>、<b>大きなダウンロードを一時停止する</b>、<b>機器をアクセスポイントに近づける</b>、といった方法を試します。Ethernetで接続すると、同じノートパソコンは ${P1.sent} 件中 ${P1.received} 件の応答を受け取り、平均 ${P1.avg} ms です。</p>`,
    cam: { target: [ST.ping - 0.6, 1.4, 0.2], az: -4, el: 22, dist: 44 }, lit: 'echo', look: {}, scene: 'ping',
    fig: "ping 8.8.8.8、無線と有線",
  },
  {
    kicker: '2.1', title: "IP設定を確認する", sub: "APIPAアドレスとループバックアドレス",
    body: `
      <p class="lede">IP設定が正しくないと、機器は通信できません。<b>ipconfig</b>（Windows）または <b>ifconfig</b>（Linux）で確認します。</p>
<p><b>${M.APIPA[0]}～${M.APIPA[1]}</b> の範囲のアドレスは <b>APIPA</b>（Automatic Private IP Addressing）アドレスです：機器にアドレスを割り当てる際に問題が起きたということです。ネットワークから切断して再接続するか、アドレスを解放して更新して直します：<code>ipconfig /release</code>、続いて <code>ipconfig /renew</code>。</p>
<p>図（仮の例）では、ノートパソコンが ${M.IPC.apipa} を示しています。解放と更新のあと、ルーターのDHCPサーバーが、${M.IPC.ip}、マスク ${M.IPC.mask}、ゲートウェイ ${M.IPC.gw} を割り当てます。</p>
<p><b>ループバック</b>アドレス ${M.LOOPBACK} だけは、機器がどのネットワークにもつながっていない可能性を示します。データを送れるのは自分自身だけです。Wi-Fiとネットワークアダプターが有効かを確認し、再起動します。</p>
<p>そのうえで<b>確認</b>します：機器がインターネットやネットワーク上の資源（共有ドライブ、プリンター、サーバー）に届き、ウェブサイトやサービスが遅れずに読み込まれること。そうでなければ、新しい診断情報を集めて、ほかの解決策を試します。</p>`,
    cam: { target: [ST.ipcfg + 0.6, 1.4, 0.2], az: -4, el: 20, dist: 36 }, lit: 'ipccli', look: {}, scene: 'ipcfg',
    fig: "ipconfig、/release、/renew",
  },
  {
    kicker: '2.2', title: "ノード、ホスト、MACアドレス", sub: "自分のネットワークを文書化する",
    body: `
      <p class="lede"><b>ノード</b>とは、ネットワークにつながっているあらゆる機器です。<b>ホスト</b>とは、コンピューターやプリンターのように、データを送受信するノードで、<b>エンドポイント</b>と呼ばれることもよくあります。スイッチ、ルーター、アクセスポイントはノードですが、ホストではありません。</p>
<p>機器が接続するには<b>ネットワークインターフェースカード</b>（NIC）が必要です。どのNICにも<b>MAC</b>（media access control）アドレスがあり、物理アドレス、ハードウェアアドレスとも呼ばれます。NICに焼き付けられていて、機器が別のネットワークに移っても変わりません。</p>
<p>MACアドレスは <b>${M.MAC_BITS} ビット</b>の識別子で、16進数 ${M.HEX_DIGITS} 桁で書きます。前半の <b>OUI</b>（Organizationally Unique Identifier）は製造元を表し（図では青）、後半は機器を表します（赤）。同じアドレスを3つの形式で示します：</p>
${tbl(['format', 'example'], M.MAC_FORMATS.map((f, i) => [["区切りなし", 'colons', 'hyphens'][i], f]))}
<p><b>16進数</b>は16を基数とし、数字は 0～9 と A～F です。16進数1桁は4ビットを表すので、2進数よりずっと簡潔です。10進数から変換するには、16で割って余りを16進数の1桁として書き留め、商をまた16で割ることを、商が0になるまで繰り返します。桁は最後から最初の順に読みます。${M.HEX.n} は ${M.HEX_OUT} です：</p>
${hexTable}`,
    cam: { target: [ST.mac + 0.2, 1.0, 0.2], az: -4, el: 26, dist: 30 }, lit: 'oui', look: {}, scene: 'mac',
    fig: "NICとそのMACアドレス",
  },
  {
    kicker: '2.2', title: "CAMテーブル", sub: "スイッチが機器を見つける仕組み",
    body: `
      <p class="lede">スイッチは、物理的につながっている機器のMACアドレスを、<b>連想メモリ</b>（CAM: content addressable memory）テーブルに記憶します。</p>
<p>テーブルには、各MACアドレスがどのポートにあるかが書かれています。そのため、スイッチはデータをすべてのポートにブロードキャストせず、宛先の機器のポートだけに送ります。枠組みの例：</p>
${camTable}
<p>機器Aが機器Bにデータを送るとき、スイッチはBのMACアドレスを調べ、ポート ${M.CAM[1][2]} だけにデータを転送します。機器Cにはデータが見えません。図では、AがBに送り、次にCがAに送り、そのたびにテーブルの1行が光ります。</p>`,
    cam: { target: [ST.cam + 0.6, 0.8, 0.4], az: -4, el: 32, dist: 32 }, lit: 'camtable', look: {}, scene: 'cam',
    fig: "スイッチとそのCAMテーブル",
  },
  {
    kicker: '2.2', title: "IPv4アドレス", sub: "4つのオクテットに分かれた32ビット",
    body: `
      <p class="lede"><b>IP</b>（Internet Protocol）アドレスは<b>論理</b>アドレスで、特定のネットワーク上の機器に割り当てられます。機器が別のネットワークに移ると、IPアドレスは通常変わりますが、MACアドレスは変わりません。</p>
<p><b>IPv4</b> アドレスは32ビットの数で、<b>オクテット</b>と呼ぶ8ビットずつの4つの部分に分かれます。<b>ドット付き10進表記</b>で書きます：各オクテットを0から255の10進数にし、ピリオドで区切ります。</p>
<p>オクテットを変換するには、1になっているビットの位の値（128、64、32、16、8、4、2、1）を足します。枠組みの例の ${M.IPV4_BITS} は ${M.IPV4} です：</p>
${ipv4Table}
<p>IPv4アドレスは2つの部分からなります：ローカルネットワーク上のすべての機器が共有する<b>ネットワークID</b>と、その中の各機器を識別する<b>ホストID</b>です。</p>`,
    cam: { target: [ST.ipv4, 0.8, 0.2], az: -4, el: 24, dist: 34 }, lit: 'bits', look: {}, scene: 'ipv4',
    fig: "ビットからドット付き10進表記へ",
  },
  {
    kicker: '2.2', title: "クラスとサブネットマスク", sub: "ネットワークビットとホストビット",
    body: `
      <p class="lede">IPv4アドレスのネットワークIDは、ネットワークの<b>クラス</b>によって1～3オクテットになります。ホストIDの大きさが、ネットワークに収められるホストの数を決めます。</p>
<p><b>クラスフルアドレッシング</b>は、IPv4アドレス空間を5つのクラスに分けます。クラスDとEは、ほかの用途（マルチキャストと実験用）のために予約されています。</p>
${classTable}
<p>すべてのIPv4アドレスは<b>サブネットマスク</b>と組になっていて、マスクの1がネットワークビット、0がホストビットを示します。255.255.0.0 では最初の2オクテットがネットワークビット、あとの2オクテットがホストビットです。255.255.255.0 では4番目のオクテットだけがホストアドレス用です。</p>
<p><i>h</i> ビットのホストIDには、2<sup><i>h</i></sup> − 2 個のホストアドレスがあります：すべて0はネットワーク自体を表し、すべて1はそのブロードキャストアドレスです。クラスC：2<sup>${cC.hostBits}</sup> − 2 = ${cC.hosts}。クラスB：2<sup>${cB.hostBits}</sup> − 2 = ${M.comma(cB.hosts)}。クラスA：2<sup>${cA.hostBits}</sup> − 2 = ${M.comma(cA.hosts)}。最初のオクテットで見ると、クラスAのアドレスは ${cA.first.join('–')} で始まり、クラスBは ${cB.first.join('–')}、クラスCは ${cC.first.join('–')} で始まります。</p>`,
    cam: { target: [ST.mask, 0.8, 0.2], az: -4, el: 24, dist: 34 }, lit: 'maskblocks', look: {}, scene: 'mask',
    fig: "マスクに重ねたアドレス",
  },
  {
    kicker: '2.2', title: "パブリック、プライベート、APIPA、ループバック", sub: "IPv4アドレスの種類",
    body: `
      <p class="lede"><b>パブリック</b>アドレスは一意で、ISPが割り当てます。インターネットから直接到達できる機器を識別し、インターネットやほかのネットワークとの通信に使います。</p>
<p><b>プライベート</b>アドレスは、LAN（ローカルエリアネットワーク）の中だけで使います。インターネット上のルーターは、プライベートIPアドレス宛てのデータをすべて破棄します。そのため、プライベートアドレスの機器は外から直接アクセスできず、セキュリティの層が1つ増えます。</p>
${kindTable}
<p><b>APIPA</b> は、IPの割り当てと設定を自動化する <b>DHCP</b>（Dynamic Host Configuration Protocol）サーバーが使えない、または誤って設定されているときに、ホストにアドレスを自動で割り当てます。<b>ループバック</b>アドレスは、機器が自分自身にデータを送ってテストするためのもので、${M.LOOPBACK} は自分のコンピューターを指します。</p>
<p>図（仮のアドレス）では、ノートパソコンのリクエストはルーターのパブリックアドレス ${M.KINDS.pub} を通って外へ出ます。プライベートアドレスである ${M.KINDS.stray} 宛てのインターネットからのデータは破棄されます。ノートパソコンが ${M.LOOPBACK} に ping を送ると、その通信はノートパソコンの外に出ません。</p>`,
    cam: { target: [ST.kinds + 0.2, 0.6, 0.2], az: -4, el: 34, dist: 38 }, lit: 'edge', look: {}, scene: 'kinds',
    fig: "内側はプライベート、外側はパブリック",
  },
  {
    kicker: '2.2', title: "ARP", sub: "IPアドレスからMACアドレスへ",
    body: `
      <p class="lede"><b>アドレス解決プロトコル</b>（ARP）は、機器のIPアドレスをMACアドレスに対応づけ、データが正しい機器に届くようにします。</p>
<p>同じローカルネットワーク上の別の機器に送るには、その機器のMACアドレスを知る必要があります。そこで、知っている宛先のIPアドレスを入れた <b>ARPリクエスト</b>を、ネットワーク上のすべての機器に送ります。</p>
<p>そのIPアドレスを持つ機器だけが、自分のMACアドレスを含む <b>ARP応答</b>で答えます。</p>
<p>図（仮のアドレス）では、ノートパソコン ${M.ARP.from[1]} が全員に「${M.ARP.target[1]} は誰？」と尋ねます。プリンターが、ノートパソコンだけに「${M.ARP.target[1]} の MAC は ${M.ARP.target[2]}」と答えます。デスクトップとNASはリクエストを無視します。</p>`,
    cam: { target: [ST.arp, 0.6, 0.4], az: -4, el: 34, dist: 36 }, lit: 'arpreq', look: {}, scene: 'arp',
    fig: "ARPリクエストと応答",
  },
  {
    kicker: '2.2', title: "SOHOネットワークを文書化する", sub: "機器、アドレス、接続",
    body: `
      <p class="lede"><b>ネットワーク図</b>は、ネットワークを構築する前に計画し、設定したあとで記録するためのものです。ルーター、スイッチ、アクセスポイント、サーバー、エンドポイントを示し、<b>有線の接続は実線</b>、<b>無線の接続は破線</b>で描き、各機器のMACアドレスとIPアドレスも載せて、トラブルシューティングや拡張に役立てます。</p>
<p>SOHOネットワークは、1つのLANで少人数の利用者に対応します。ルーター、スイッチ、アクセスポイント、エンドポイント、ファイアウォール、ケーブルなどで構成されるのが一般的です：</p>
${tbl(['device', 'role'], [['router', "ローカルネットワークとほかのネットワークの間でデータを振り分ける。モデムと一体のことが多く、ISP経由でインターネットに接続する"], ['switch', "有線の機器をつなぎ、LAN内の通信を管理する"], ["無線アクセスポイント（WAP）", "ルーターやスイッチに接続して、無線接続を提供する"], ["ワイヤレスゲートウェイ", `${gwParts.slice(0, 3).join(', ')}と${gwParts[3].replace('wireless access point', 'WAP')}を1台にまとめた機器`], ['endpoints', "ノートパソコン、PC、プリンター、NAS、サーバー、3Dプリンター、VoIP電話、IoT機器、携帯電話"]])}
<p>内部の有線接続には、<b>ツイストペア</b>（Ethernet）ケーブルが最もよく使われます。<b>同軸</b>ケーブルや<b>光ファイバー</b>ケーブルは、ISPが外部からSOHOルーターにつなぐときによく使います。</p>
<p>図の構成：有線の接続 ${wired} 本、無線 ${wless} 本、そしてISPからの同軸回線です。ゲートウェイをクリックすると、${gwParts.length} つの部品に分解できます。</p>`,
    cam: { target: [ST.soho, 0.2, -0.8], az: -4, el: 52, dist: 46 }, lit: 'gateway', look: { doc: 1 }, scene: 'soho',
    fig: "ネットワーク図",
  },
  {
    kicker: '2.3', title: "エンドポイントを選ぶ", sub: "自分のネットワークをアップグレードする",
    body: `
      <p class="lede">どのエンドポイントを追加するかは、利用者が何をしたいかで決まります。</p>
${tbl(['endpoint', 'examples', "向いている用途"], [['computers', "デスクトップ、ノートパソコン、サーバー", "高い対話性、マルチタスク、処理能力が必要な作業：コンテンツ制作、ソフトウェア開発、データ分析"], ["IoT機器", "サーモスタット、家電、スマートテレビ、セキュリティシステム、フィットネストラッカー、医療用モニター", "作業の自動化、環境の監視、メディアのストリーミング、遠隔操作"], ["モバイル機器", "スマートフォン、タブレット、携帯ゲーム機", "柔軟な外出先での通信、素早いデータ入力、アプリへのモバイルアクセス"], ['specialized', "プリンターとスキャナー、VoIP電話、POS（point-of-sale）端末", "文書、インターネット経由の音声通話、取引と在庫"]])}
<p><b>モノのインターネット</b>（IoT）機器とは、ほかの機器やインターネットにつなげられる身近な品物のことです。モバイル機器は、無線で接続する小さくて軽いエンドポイントです。</p>
<p>動画編集をする人にはコンピューターが、店にはPOS端末が、誰かが着く前に暖房を入れたい家にはスマートサーモスタットが必要です。</p>`,
    cam: { target: [ST.endpoints, 0.6, 0.2], az: -4, el: 32, dist: 34 }, lit: 'ep0', look: {}, scene: 'endpoints',
    fig: "4種類のエンドポイント",
  },
  {
    kicker: '2.3', title: "伝送媒体", sub: "ケーブルか無線か",
    body: `
      <p class="lede">LANの媒体を選ぶには、機器の置き場所、性能の要件、干渉の受けやすさ、設置のしやすさ、費用を比べます。最良の選択は、利用者にとっての性能、信頼性、予算のバランスがとれたものです。</p>
${mediaTable}
<p><b>ツイストペア</b>には、<b>シールドなし</b>（UTP）と、干渉に強い<b>シールドあり</b>（STP）があります。無線より速く安定した接続が必要な機器に向いています：デスクトップ、プリンター、NAS。EMI（電磁干渉）が大きい場所、つまり空調（HVAC）設備、蛍光灯、電波を出すほかの電子機器の近くでは、STPを使います。</p>
<p><b>無線</b>は、スマートフォン、タブレット、ノートパソコン、IoTのように、持ち運ぶ機器に向いています。<b>同軸</b>は、ケーブルインターネットがある古い建物などで、すでに同軸コネクターを使っているネットワークに合います。<b>光ファイバー</b>は、超高帯域、完全なEMI耐性、最大の安定性が必要な場合に使いますが、SOHOのLANの中ではめったに使いません。</p>
<p>図では、各媒体が蛍光灯のそばをパルスで通ります。ノイズは無線とUTPで最も強く、STPと同軸では弱く、光ファイバーではありません。</p>`,
    cam: { target: [ST.media + 0.4, 0.6, 0.4], az: -4, el: 34, dist: 36 }, lit: 'fiber', look: {}, scene: 'media',
    fig: "EMI源のそばを通る5つの媒体",
  },
  {
    kicker: '2.3', title: "動的アドレスか静的アドレスか", sub: "DHCP、または変わらないアドレス",
    body: `
      <p class="lede"><b>動的</b>IPアドレスは自動的に割り当てられ、機器が再接続したときや一定期間のあとに変わることがあります。<b>静的</b>IPアドレスは変わりません。</p>
<p>動的アドレッシングは、柔軟性とアドレス空間の効率的な利用が必要なネットワークに向いています。<b>DHCP</b> は割り当てと設定を自動化し、現在接続している機器にだけアドレスを与えます。</p>
<p>図（仮の値）では、ルーターが ${M.POOL.net}.${M.POOL.first} から ${M.POOL.net}.${M.POOL.last} まで、全部で ${M.POOL.size} 個のアドレスを配ります。ノートパソコン、スマートフォン、ゲストのタブレットが出入りし、それぞれ空いている最も小さいアドレスを取ります。1台が手放したアドレスは、次の機器が再利用します。</p>
<p>静的アドレッシングは、一貫したアドレスが必要な機器向けです：サーバー、プリンター、リモートサービス、セキュリティシステム。ここでは ${M.STATIC.map(s => (s[0] === 'NAS' ? s[0] : s[0].toLowerCase())).join(', ').replace(/, ([^,]*)$/, ' and $1')} が、プールの外の ${M.STATIC.map(s => s[1].split('.').pop()).join(', ').replace(/, ([^,]*)$/, ' and $1')} を保ちます。動的は、タブレット、ノートパソコン、ゲストのような、移動する機器や一時的な機器に向いています。</p>
<p>動的アドレッシングは、管理の手間が少なくてすむので、家庭や小規模オフィスでよく使われます。静的アドレッシングは細かく制御できますが、手作業での設定と、IPアドレスの競合を避けるための慎重な管理が必要です。</p>`,
    cam: { target: [ST.dhcp + 0.4, 0.6, 0.2], az: -4, el: 34, dist: 36 }, lit: 'dyn', look: {}, scene: 'dhcp',
    fig: "DHCPプールと3つの静的アドレス",
  },
  {
    kicker: '2.4', title: "AIの提案を確認する", sub: "自分のネットワークの高度な機能",
    body: `
      <p class="lede">AIツールは、SOHOネットワークの設計、設定、修正を提案できます。役に立つプロンプトには詳細を書きます：利用者の数、機器の種類、インターネットの使い方、予算。あいまいなプロンプトでは、現実的でない、または複雑すぎる助言になることがあります。</p>
<p>AIの提案には、非現実的な機器、複雑すぎる構成、誤ったIPアドレッシング体系が含まれることがあります。技術的には正確でも、そのネットワークには合わないものもあります。</p>
<p>提案を判断するには、<b>性能</b>、<b>設定のしやすさ</b>、<b>無線のカバー範囲</b>、<b>費用対効果</b>の必要を満たしているかを見ます。小規模オフィスや家庭が期待する単純さを保ち、現実的で、安全で、使いやすいものであるべきです。</p>
<p>図（仮の例）のプロンプトは、利用者 ${M.AI.prompt.users} 人、${M.AI.prompt.devices}、予算 $${M.AI.prompt.budget} です。AIが提案するのは、48ポートのマネージドスイッチ、天井のアクセスポイント3台、ファイアウォール装置、ラックサーバーで、$${M.comma(M.AI.costS)}、${M.AI.badNet} でプライベートの範囲ではありません。ワイヤレスゲートウェイと小さなスイッチ（$${M.AI.costF}）で、必要はすべて満たせます。</p>`,
    cam: { target: [ST.ai, 1.0, 0.2], az: -4, el: 26, dist: 42 }, lit: 'aisug', look: {}, scene: 'ai',
    fig: "AIの設計と必要な条件の比較",
  },
  {
    kicker: '2.4', title: "メディアサーバー", sub: "ローカルのファイル、ゲーム、ストリーミング",
    body: `
      <p class="lede"><b>メディアサーバー</b>とは、ネットワーク上で、ほかの機器にコンテンツをストリーミングし、共有ファイルを保存し、マルチプレイヤーゲームをホストする機器です。ローカルのものは、クラウドや定額のサービスより、制御しやすく、アクセスが速く、プライバシーも守れて、費用も安いことが多いです。</p>
<p>設定の手順：</p>
<ol>
<li><b>ホスト機器を選ぶ。</b>ほかの機器からのリクエストに応えられるだけの処理能力、ストレージ、メモリを備えた、コンピューター、ゲーム機、NAS。ネットワークにつなぐ。速度と信頼性のため、有線を推奨します。</li>
<li><b>ファイル共有ソフトをインストールまたは有効にする。</b>メディアのストリーミング、ゲームのホスト、ファイル共有のため。</li>
<li><b>ファイルをホストに保存する。</b>サーバーソフトが共有する、整理されたフォルダーに入れる。</li>
<li><b>静的IPアドレスかホスト名を割り当てる。</b>ほかの機器がいつでも見つけられるように。</li>
<li><b>確認する。</b>別の機器から接続し、共有ファイル、メディア、ゲームを開く。</li>
</ol>
<p>図（仮の例）では、${M.SERVER.ip} にある有線のNASが ${M.SERVER.folders.length} 個のフォルダーを共有します。テレビは映画をストリーミングし、ノートパソコンは文書を開き、ゲーム機はゲームに参加します。</p>`,
    cam: { target: [ST.server + 0.2, 0.8, 0.2], az: -4, el: 32, dist: 34 }, lit: 'nasbox', look: {}, scene: 'server',
    fig: "メディアサーバーとしてのNAS",
  },
  {
    kicker: '2.5', title: "セキュリティ上の脆弱性", sub: "セキュリティの必要を見極める",
    body: `
      <p class="lede">適切なセキュリティ対策のないSOHOネットワークには、<b>不正アクセス</b>、<b>機密データの漏えいや損失</b>、インターネット、ファイル共有、印刷などの<b>サービスの中断</b>といったリスクがあります。弱いパスワード、初期設定のまま、監視されていない機器は、リスクを高めます。</p>
<p>広く知られている、または推測しやすい<b>初期の</b>ユーザー名、パスワード、設定のままのルーターやアクセスポイントでは、攻撃者が侵入して、ネットワークの設定を変えたり、セキュリティ対策を無効にしたりできます。</p>
<p>更新されていない、または保護されていない機器、つまり<b>古いファームウェア</b>の機器や、既知の脆弱性がある<b>信頼できない機器</b>は、データの損失、機器の侵害、マルウェアの感染につながります。</p>
<p>侵入した攻撃者は、安全でないIoT機器や、弱い認証情報で監視されていない未知のゲスト機器を経由して、ほかのシステムや機器へ<b>横方向に移動</b>できます。図では、攻撃者がまだ ${M.LATERAL.weak} のままのスマートカメラに入り込み、そこからノートパソコン、次にNASへ移ります：ネットワークが1つで、妨げるものは何もありません。</p>`,
    cam: { target: [ST.lateral - 0.6, 0.4, 0.2], az: -4, el: 38, dist: 40 }, lit: 'attack', look: { ctl: 0 }, scene: 'lateral',
    fig: "カメラからの横方向の移動",
  },
  {
    kicker: '2.5', title: "セキュリティ対策", sub: "脆弱性を軽減する",
    body: `
      <p class="lede">対策を選ぶには、まず脆弱性を特定し、それがデータ、機器、サービスにどう影響しうるかを考えます。SOHOの脆弱性は、設定の誤り、古いソフトウェア、安全でない機器から生じることが多いです。</p>
${tbl(['vulnerability', 'controls'], [["ルーターとアクセスポイントの初期設定", "初期のログイン認証情報を変更する。WPA2またはWPA3の無線暗号化を有効にする。WPSを無効にする"], ['firmware', "ファームウェアのアップデートを定期的に適用して、セキュリティパッチを入れる。可能なら自動アップデートを有効にする"], ["IoT機器", "初期の認証情報を変更する。ファームウェアとソフトウェアを定期的にパッチ適用する。横方向の移動を制限するため、重要な機器やデータとは別のネットワークセグメントに隔離する"], ["未知の機器", "メインとは別のゲストネットワーク：訪問者はインターネットに届くが、内部の機器とデータは隔離されたまま"]])}
<p>図では、同じ攻撃が対策に出会います：IoT機器は専用のセグメントに置かれ、ゲストは専用のネットワークに置かれています。カメラから入っても、攻撃者はセグメントの端より先へは進めません。カメラの初期パスワードを変えていれば、そもそも侵入できなかったでしょう。</p>`,
    cam: { target: [ST.lateral - 0.6, 0.4, 0.2], az: -4, el: 38, dist: 40 }, lit: 'segwall', look: { ctl: 1 }, scene: 'lateral',
    fig: "同じネットワークを分割する",
  },
  {
    kicker: '2.6', title: "ファイアウォールとセグメンテーション", sub: "防御を適用する",
    body: `
      <p class="lede"><b>ファイアウォール</b>と<b>ネットワークセグメンテーション</b>は、ネットワークを通る通信の流れを制限して不正アクセスを抑える、技術的な対策です。</p>
<p>この2つを組み合わせると、ゲストの通信を内部のシステムから切り離すなど、セキュリティの<b>ゾーン</b>ができ、マルウェアや攻撃者の横方向の移動を防ぎやすくなります。</p>
<p>ファイアウォールは、IPアドレス、ポート、プロトコルを評価する<b>ルール</b>を適用して、ネットワークに入る通信、出る通信を制限します。許可する通信が少ないほど、データが見られるリスクは下がります。ファイアウォールはパケットをルールと上から順に照合し、最初に一致したルールで決まります。最後のルールはそれ以外をすべて拒否します。図のルール（仮の例）：</p>
${ruleTable}
<p><b>セグメンテーション</b>は、ネットワークを小さなセグメントに分けます：機密性の高い、またはリスクの高い機器とデータを隔離し、不要な通信を減らし、別々のセキュリティゾーンを作ります。</p>`,
    cam: { target: [ST.firewall + 0.6, 0.8, 0.2], az: -4, el: 30, dist: 36 }, lit: 'fwrules', look: {}, scene: 'firewall',
    fig: "ルールを適用するファイアウォール",
  },
  {
    kicker: '2.6', title: "機器をグループ分けする", sub: "性能とセキュリティのためのセグメント",
    body: `
      <p class="lede">セグメンテーションでは、役割、セキュリティ上のリスクレベル、性能の要件が共通する機器を、ゾーンにまとめます。各機器の機能、セキュリティ上のリスク、性能の要件を比べて考えます。</p>
${tbl(["分類の基準", 'to', "例"], [['role', "トラブルシューティングと拡張を簡単にする", "防犯カメラシステム、メディア機器（ゲーム機、ストリーミングサーバー）、家族の機器（ノートパソコン、タブレット、スマートフォン）"], ["リスクレベル", "脆弱な機器や信頼できない機器を隔離して、脅威が広がらないようにする", "高いセキュリティが必要なオフィスのコンピューターとサーバー、脆弱なことが多いIoT機器（サーモスタット、スピーカー、スマートテレビ）、別の無線セグメントにあるゲスト機器"], ["性能の要件", "高帯域または低遅延の通信を優先する", "オンライン対戦用のゲーム機とコンピューター、ストリーミング用のメディアサーバー、遠隔での動画編集やレンダリング用の機器"], ["利用者の種類", "不要な通信を減らし、アクセス制御を簡単にする", "営業や経理などのオフィスの部署、教員、生徒、技術担当者"]])}
<p>図は、同じ ${M.ZDEV.length} 台の機器（仮の例）を ${M.GROUPINGS.map(g => `by ${g.by}`).join(', then ')} で分けます。1台の機器が、計画によって別のゾーンに入ることもあります：スマートテレビは、役割ではメディア機器、リスクでは脆弱なことが多いIoT機器、性能ではストリーミング機器です。</p>`,
    cam: { target: [ST.zones, 0.4, 0.4], az: -4, el: 40, dist: 44 }, lit: 'zpads', look: {}, scene: 'zones',
    fig: "同じ機器を3通りに分ける",
  },
];

const at = (s, k) => M.T(s, k);
const ledWord = { steady: "点灯（緑）", flash: "点滅（緑）", red: 'red', off: 'unlit' };
export const PLATES = {
  net: { text: "SOHOネットワーク：少人数向けの1つのLANが、ISPへの1本の接続の先にある。", facts: () => [['endpoints', M.ENDPOINTS0.length], ["有線の接続", wired], ["無線の接続", wless]] },
  gateway: { text: `ワイヤレスゲートウェイ：${gwParts.join(', ').replace(/, ([^,]*)$/, ' and $1')}を1台にまとめた機器。`, facts: () => [["IPアドレス", S('gw').ip], ["MACアドレス", S('gw').mac]] },
  flows: { text: "同時にネットワークを共有する通信：インターネットを使うスマートフォン、印刷ジョブ、NASに保存するファイル。", facts: () => M.FLOWS.map(f => [S(f[0]).name, `to ${S(f[f.length - 1]).name}`]) },
  sw4: { text: "スイッチ：有線の機器をつなぎ、LAN内の通信を管理する。各ポートにインジケーターランプがある。", facts: () => [['ports', M.LIGHTS.ports]] },
  leds: { text: "インジケーターランプ：点灯または点滅する緑は正常。赤やオレンジはハードウェアの問題か接続の障害の可能性。消灯はポートやケーブルの故障、またはケーブルが抜けている可能性。", facts: s => { const t = at(s, 'lights'); return Array.from({ length: M.LIGHTS.ports }, (_, p) => [`port ${p + 1}`, ledWord[M.ledAt(p, t)]]); } },
  cables: { text: "4台のコンピューターへのEthernetケーブル。よくある対処：ゆるんだケーブルを差し直す、損傷したケーブルを交換する、別のポートを試す。", facts: () => M.LIGHTS.events.map(e => [`port ${e.port + 1}`, e.fixWith]) },
  pinger: { text: "ノートパソコン、アクセスポイント、そのインターネットとの間のゲートウェイ。", facts: s => [['connection', M.PING.runs[M.pingAt(at(s, 'ping')).r].how]] },
  echo: { text: `エコー要求はそれぞれ ${M.PING.host} に送られ、応答が返ってくる。往復の時間を測る。時間内に応答のない要求は失われたことになる。`, facts: s => { const p = M.pingAt(at(s, 'ping')), st = M.PING_STATS[p.r]; return [['average', `${st.avg} ms`], ['loss', `${st.loss}%`], ['verdict', st.avg > M.PING.slow || st.loss > M.PING.lossOk ? "混雑かハードウェアの問題" : 'healthy']]; } },
  pingcli: { text: "コマンドプロンプト：各要求への応答に続いて、統計が表示される。", facts: s => { const st = M.PING_STATS[M.pingAt(at(s, 'ping')).r]; return [['sent', st.sent], ['received', st.received], ['lost', `${st.lost} (${st.loss}%)`]]; } },
  ipclaptop: { text: "正しいアドレスのないノートパソコン：DHCPサーバーに接続できなかった。", facts: s => [['address', M.ipcAt(at(s, 'ipcfg')).k >= 3 ? M.IPC.ip : M.IPC.apipa]] },
  dhcpsrv: { text: "ルーターのDHCPサーバー。IPの割り当てと設定を自動化する。", facts: () => [['gives', `${M.IPC.ip} / ${M.IPC.mask}`], ['gateway', M.IPC.gw]] },
  ipccli: { text: "ipconfig はIP設定を表示する。169.254.x.x のアドレスはAPIPA：アドレスが割り当てられなかった。/release と /renew でDHCPにもう一度問い合わせる。", facts: s => { const k = M.ipcAt(at(s, 'ipcfg')).k; return [['command', ['ipconfig', "ipconfig /release", "ipconfig /renew", 'ipconfig', `ping ${M.PING.host}`][k]], ['address', k >= 3 ? M.IPC.ip : k >= 1 ? 'none' : M.IPC.apipa]]; } },
  lease: { text: "DHCPサーバーの答え：アドレス、サブネットマスク、デフォルトゲートウェイ。", facts: () => [["IPv4アドレス", M.IPC.ip], ["サブネットマスク", M.IPC.mask], ["デフォルトゲートウェイ", M.IPC.gw]] },
  nic: { text: "ネットワークインターフェースカード：機器がネットワークに接続するために必要なもの。MACアドレスが焼き付けられている。", facts: () => [["MACアドレス", M.MAC], ['bits', M.MAC_BITS]] },
  oui: { text: "前半：製造元を識別する Organizationally Unique Identifier。", facts: () => [['OUI', M.MAC_BYTES.slice(0, 3).join(':')], ['bits', M.MAC_BITS / 2]] },
  devid: { text: "後半：特定の機器を識別する。", facts: s => { const k = M.macAt(at(s, 'mac')).k, b = M.MAC_BYTES[k]; return [["機器の部分", M.MAC_BYTES.slice(3).join(':')], [`byte ${b}`, `${parseInt(b, 16)} = ${M.toBits(parseInt(b, 16))}`]]; } },
  camsw: { text: "スイッチ：どのMACアドレスがどのポートにあるかを学習し、データをそのポートだけに転送する。", facts: () => [["使用中のポート", M.CAM.length]] },
  camhosts: { text: "3台の機器。それぞれ専用のポートにつながり、それぞれ固有のMACアドレスを持つ。", facts: () => M.CAM.map(([d, m]) => [d, m]) },
  frame: { text: "ある機器から別の機器へのデータ。スイッチは宛先のMACアドレスを読む。", facts: s => { const c = M.camAt(at(s, 'cam')); return [['from', c.from], ['to', c.to], ["出力ポート", M.CAM.find(r => r[0] === c.to)[2]]]; } },
  camtable: { text: "CAMテーブル（content addressable memory）：MACアドレスからポートへ。", facts: s => { const c = M.camAt(at(s, 'cam')), r = M.CAM.find(x => x[0] === c.to); return [["照合した", r[1]], ['port', r[2]]]; } },
  bits: { text: "IPv4アドレス：32ビット、8ビットずつ4つのオクテット。", facts: s => { const k = M.ipv4At(at(s, 'ipv4')).k, b = M.IPV4_BITS.split('.')[k]; return [[`octet ${k + 1}`, b], ['decimal', M.fromBits(b)]]; } },
  octetbox: { text: "各オクテットを0から255の10進数で書き、4つをピリオドで区切る。", facts: () => [["ドット付き10進表記", M.IPV4]] },
  ipblocks: { text: "アドレスをオクテットごとに見る。", facts: s => { const [ip, mk] = M.MASKED[M.maskAt(at(s, 'mask')).k]; return [['address', ip], ["ネットワークID", M.networkId(ip, mk)]]; } },
  maskblocks: { text: "サブネットマスク：255 のオクテットがネットワークビット、0 のオクテットがホストビット。", facts: s => { const [, mk] = M.MASKED[M.maskAt(at(s, 'mask')).k], c = M.CLASSES.find(x => x.mask === mk); return [['mask', mk], ['class', c.cls], ["ホストアドレス", M.comma(c.hosts)]]; } },
  lanpad: { text: "LAN：機器にはプライベートアドレスがあり、外から直接は届かない。", facts: () => [['laptop', M.KINDS.lan]] },
  edge: { text: "ルーター：ISPが割り当てたパブリックアドレスが、インターネットから見えるもの。", facts: () => [["パブリックアドレス", M.KINDS.pub]] },
  inet: { text: "インターネット。そのルーターは、プライベートIPアドレス宛てのデータをすべて破棄する。", facts: () => [["ウェブサーバー", M.KINDS.web]] },
  kpk: { text: "3つの経路：ウェブへ外向き、インターネットからプライベートアドレスへ内向き、ループバックアドレスへ。", facts: s => { const k = M.kindsAt(at(s, 'kinds')).k; return [['now', ["パブリックアドレスを通って外へ", "破棄：宛先がプライベート", `${M.LOOPBACK}：ノートパソコン自身`][k]]]; } },
  arplan: { text: "1つのローカルネットワーク：スイッチと4台の機器。", facts: () => [['devices', M.ARP.hosts.length + 1]] },
  arpreq: { text: "すべての機器に送られるARPリクエスト：「このIPアドレスは誰？」", facts: () => [["尋ねる", M.ARP.target[1]], ['from', M.ARP.from[1]]] },
  arprep: { text: "そのIPアドレスを持つ1台の機器からのARP応答：そのMACアドレス。", facts: () => [[M.ARP.target[1], M.ARP.target[2]]] },
  ...Object.fromEntries(M.ENDPOINTS.map((g, i) => [`ep${i}`, { text: `${g.group[0].toUpperCase()}${g.group.slice(1)}：${g.ideal}に向いている。`, facts: () => g.kinds.map(([, n], j) => [`${j + 1}`, n]) }])),
  ...Object.fromEntries(M.MEDIA.map(m => [m.id, { text: `${m.name}. ${m.emi[0].toUpperCase()}${m.emi.slice(1)}.`, facts: () => [['cost', m.cost], ['installation', m.install], ['speed', m.speed]] }])),
  emi: { text: "蛍光灯：空調（HVAC）設備や電波を出す電子機器と同じ、電磁干渉（EMI）の発生源。", facts: () => [["最も影響を受ける", "無線とUTP"], ['immune', "光ファイバー"]] },
  dhcpsrv2: { text: `ルーターのDHCPサーバーとそのプール：${M.POOL.net}.${M.POOL.first}–${M.POOL.last}。`, facts: s => [['pool', M.POOL.size], ["現在貸し出し中", M.leasesAt(at(s, 'dhcp')).size]] },
  dyn: { text: "動的アドレス：現在接続している機器にだけ与えられ、離れたら再利用される。", facts: s => [...M.leasesAt(at(s, 'dhcp'))].map(([d, n]) => [d, `${M.POOL.net}.${n}`]) },
  static: { text: "静的アドレス：プールの外で手作業で設定するので、これらの機器はいつも同じ場所で見つかる。", facts: () => M.STATIC.map(([d, ip]) => [d, ip]) },
  aiprompt: { text: "良いプロンプトには、利用者、機器、インターネットの使い方、予算を書く。", facts: () => [['users', M.AI.prompt.users], ['devices', M.AI.prompt.devices], ['budget', `$${M.AI.prompt.budget}`]] },
  aisug: { text: `AIの提案：大きなオフィスなら技術的には妥当だが、ここでは複雑すぎて予算を超えており、${M.AI.badNet} はプライベートの範囲ではない。`, facts: () => [['cost', `$${M.comma(M.AI.costS)}`], ['devices', M.AI.suggested.length]] },
  aifit: { text: "ちょうどよいもの：ワイヤレスゲートウェイと小さなスイッチ。単純で、現実的で、予算内。", facts: () => [['cost', `$${M.AI.costF}`], ['devices', M.AI.fit.length]] },
  nasbox: { text: "ホスト：ネットワークに有線でつないだNAS。静的アドレスがあり、フォルダーを共有している。", facts: s => { const k = M.serverAt(at(s, 'server')).k; return [["IPアドレス", M.SERVER.ip], ["ホスト名", M.SERVER.name], ["完了した手順", `${k} of ${M.SERVER.steps.length}`]]; } },
  clients: { text: "ネットワーク上のほかの機器が、共有メディア、ファイル、ゲームに届く。", facts: () => M.SERVER.clients.map(([c, f]) => [c, f]) },
  streams: { text: "確認：ほかの機器がサーバーに届き、共有されているものを開ける。", facts: () => M.SERVER.clients.map(([c, f]) => [c, f]) },
  latnet: { text: "家庭のネットワーク：ルーター、ノートパソコンとNAS、IoT機器、ゲストのスマートフォン。", facts: () => [["IoT機器", M.LATERAL.iot.join(', ')], ["主な機器", M.LATERAL.main.join(', ')], ['guest', M.LATERAL.guest.join(', ')]] },
  attack: { text: "攻撃者の経路：弱いIoT機器から入り、横方向にほかの機器へ。", facts: s => { const d = M.latAt(at(s, 'lateral')).d; return [['reached', M.LATERAL.hops[Math.min(M.LATERAL.hops.length - 1, Math.floor(d + 1e-6))]], ["侵入経路", M.LATERAL.weak]]; } },
  segwall: { text: "対策：IoT機器は専用のセグメントに隔離、別のゲストネットワーク、初期の認証情報を変更。", facts: () => [["IoTセグメント", "重要な機器とは別"], ['guests', "専用のネットワーク"], ['Wi-Fi', "WPA3、WPSオフ"]] },
  fwall: { text: "ファイアウォール：LANとインターネットの間にある。", facts: () => [['rules', M.RULES.length]] },
  fwrules: { text: "ルールは上から順に確認され、最初に一致したもので決まる。", facts: s => { const f = M.fwAt(at(s, 'firewall')); return [['packet', `${f.p[0]} ${f.p[1]} ${f.p[2]}`], ['matched', `rule ${f.rule + 1}`], ['action', M.RULES[f.rule][0]]]; } },
  fwpk: { text: "ファイアウォールに届くパケット。それぞれ方向、プロトコル、ポートを持つ。", facts: () => M.FW_PACKETS.map((p, i) => [`${i + 1}`, `${p.join(' ')}: ${M.RULES[M.ruleFor(p)][0]}`]) },
  zpads: { text: "ゾーン：専用のセグメントにある機器のグループ。", facts: s => { const g = M.GROUPINGS[M.zonesAt(at(s, 'zones')).k]; return [["分類の基準：", g.by], ...g.zones.map(([z, ds]) => [z, ds.length])]; } },
  zdevs: { text: `各計画での同じ ${M.ZDEV.length} 台の機器。`, facts: () => [['devices', M.ZDEV.length]] },
};
