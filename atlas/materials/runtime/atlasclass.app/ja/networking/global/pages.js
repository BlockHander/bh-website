// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, address and line of output comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const C = s => `<code>${esc(s)}</code>`;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const arrow = p => p.join(' → ');
const N = M.NAT, B6 = M.V6, E6 = M.V6EX;
const hopTrans = M.ROUTE0.length - 1, G_R = M.NET_R;

export const PAGES = [
  {
    kicker: "第4章", title: "世界規模の接続を管理する", sub: "プロトコル、ルーティング、大規模ネットワークの防御",
    body: `
      <p class="lede">食料品店のレジでのカード決済は、店の中で完結しません。店のゲートウェイを出て、インターネットサービスプロバイダー（ISP）が運用するルーターを通り、決済サーバーに届きます。承認も同じ道を戻ってきます。</p>
      <p>図（仮の店）では、リクエストは ${hopTrans} ホップで届きます：${arrow(['checkout', 'gateway', "ISPルーター", "ISPルーター", "決済サーバー"])}。この経路のどこかが壊れると、レジはカードを受け付けなくなります。</p>
      <p>この章はAP Networkingのユニット4「<b>世界規模の接続を管理する</b>」で、4つあるユニットの最後です。ユニット1～3は、1台の機器から、共有する家庭や小規模オフィスのネットワーク、多数の機器がある構内のネットワークへと外へ広がってきました。ユニット4は、それらのネットワークを世界のほかの部分につなぎます。</p>
      <p>扱う内容は、ネットワークが壊れたり故障したりしたとき何が起こるか（4.1）、プロトコルとOSI参照モデル・TCP/IPモデル（4.2）、コマンドラインと安全なファイル転送（4.3）、データがネットワーク間をどう移動するか（4.4）、大規模ネットワークの監視と防御（4.5）、IPv6と冗長化による信頼性と拡張性の設計（4.6）です。</p>`,
    cam: { target: [ST.open - 0.2, 0, 0.2], az: -6, el: 36, dist: 46 }, lit: 'pay0', look: {}, scene: 'open',
    fig: "決済がインターネットを渡る",
  },
  {
    kicker: '4.1', title: "CIAトライアド", sub: "機密性、完全性、可用性",
    body: `
      <p class="lede">機密性、完全性、可用性は、安全で信頼できるネットワーク通信の土台で、まとめて<b>CIAトライアド</b>と呼ばれます。</p>
      <p><b>機密性</b>とは、${M.CIA[0].means}ことです。<b>完全性</b>とは、${M.CIA[1].means}ことです。<b>可用性</b>とは、${M.CIA[2].means}ことです。</p>
      ${tbl(["これが損なわれたときの兆候", "侵害の証拠"], M.CIA.map(c => [`<b>${c.name}</b>`, c.signs.join('; ')]))}
      <p>トライアドの侵害は、<b>同時に</b>起こって影響が大きくなることがよくあります。図では、3本の柱が1本ずつ崩れ、最後に3本が同時に崩れます。このユニットの場面である食料品店では、間違った価格や、実際にはある商品が在庫切れと表示されるのは完全性、決済が安定しないのは可用性、カード番号がネットワークから出ていくのが見つかるのは機密性の問題です。</p>
      <p>インシデントの全体像を調べるには、何が起こったか、だれが影響を受けたか、データやサービスがどう影響を受けたかを、${list(M.INVESTIGATE)}を確認して調べます。</p>`,
    cam: { target: [ST.cia, 2.4, 0], az: -4, el: 12, dist: 38 }, lit: 'conf', look: {}, scene: 'cia',
    fig: "CIAトライアド",
  },
  {
    kicker: '4.1', title: "接続が失われるとき", sub: "タイミング、システム、長期的な影響",
    body: `
      <p class="lede">ネットワークの接続は、通信、データへのアクセス、サービスの提供といった大切な作業を支えています。接続が不安定になると、利用者や従業員は重要なシステムを使えなくなり、遅れ、ミス、生産性の低下につながります。</p>
      <p>影響の大きさは、障害が起きる<b>タイミング</b>と、影響を受ける<b>システムの種類</b>で決まります。図は、仮の店のある土曜日で、${M.clock(M.HOURS.from)}から${M.clock(M.HOURS.from + M.HOURS.tx.length)}までに ${M.TX_DAY} 件のカード決済があります。同じ ${M.OUT.len} 時間の障害でも、午前中の忙しい時間帯（${M.clock(M.OUT.peak)}～${M.clock(M.OUT.peak + M.OUT.len)}）では ${M.MISS_PEAK} 件の決済が失われますが、静かな夕方（${M.clock(M.OUT.low)}～${M.clock(M.OUT.low + M.OUT.len)}）では ${M.MISS_LOW} 件です。利用が多い時間帯の障害は、利用が少ない時間帯より大きな影響を与えます。</p>
      <p>緊急対応、電力、水道などの<b>重要インフラ</b>では、いつ障害が起きても深刻な結果になりかねません。食料のサプライチェーン、医療、軍事などの分野では、接続の障害が、機能面や公共の安全に重大な結果をもたらすことがあります。</p>
      <p>長引く障害や繰り返す障害は、<b>長期的</b>な結果を残します。取引を逃したり生産性が下がったりすることによる金銭的な損失、顧客や投資家を遠ざける評判の悪化、そして特に公共機関や重要なサービスでの、社会の信頼の低下です。</p>`,
    cam: { target: [ST.outage, 0.9, 0], az: -3, el: 6, dist: 34 }, lit: 'outwin', look: {}, scene: 'outage',
    fig: "1回の障害、2つの時間帯",
  },
  {
    kicker: '4.2', title: "宛先を見つけるプロトコル", sub: "MACとARP、IP、DHCP、DNS",
    body: `
      <p class="lede"><b>ネットワークプロトコル</b>は、送信中のデータが認識され、正しく扱われるようにするための規則を定めます。機器やネットワークを識別して、データを正しい宛先に届けるものもあります。</p>
      ${tbl(["プロトコルまたはアドレス", "働き"], [["MACアドレスとARP", "ローカルネットワーク上の機器を識別する"], ["IPアドレス", "ローカルとリモートの機器を識別する"], ['DHCP', "機器にIPアドレスを自動で割り当てる"], ['DNS', "ドメイン名をIPアドレスに変換する"]])}
      <p>図は、ノートパソコンがネットワークに参加する流れをたどります。<b>DHCP</b>：アドレスを要求すると、DHCPサーバー（ここではゲートウェイのルーター）が ${M.DHCP.ip} を割り当て、マスクは ${M.DHCP.mask}、ゲートウェイは ${M.DHCP.gw}、さらにDNSサーバーも渡します。</p>
      <p><b>DNS</b>：ユーザーが ${M.DNS.name} と入力すると、ノートパソコンがDNSサーバーに問い合わせ、Googleの公開IPアドレスの1つ、たとえば ${M.DNS.ip} が返ります（コースの枠組みの例）。名前は人のためのもので、ネットワークはアドレスで経路を決めます。</p>
      <p><b>ARP</b>：ゲートウェイにフレームを渡すには、ゲートウェイのMACアドレスが必要です。ノートパソコンは「${M.DHCP.gw} は誰？」とローカルネットワークのすべての機器にブロードキャストし、ゲートウェイが ${M.MAC.gw} と答えます。</p>`,
    cam: { target: [ST.address - 0.8, 1.2, -1.4], az: -6, el: 30, dist: 54 }, lit: 'asks', look: {}, scene: 'address',
    fig: "DHCP、DNS、ARP",
  },
  {
    kicker: '4.2', title: "データを包み、届けるプロトコル", sub: "ICMP、TCP、UDP。ファイル、ウェブ、メール",
    body: `
      <p class="lede">ほかのプロトコルは、データをどう包み、どう確かめるかを定めます。</p>
      <p><b>ICMP</b>は、データ送信中の伝送時間とエラーを報告します。<b>ping</b>や<b>traceroute</b>といったツールがこれを使います。</p>
      <p><b>TCP</b>（Transmission Control Protocol）は<b>コネクション型</b>で、確認応答を追跡し、欠けたデータを再送します。完全で正確な伝送が欠かせないときに使います。<b>UDP</b>（User Datagram Protocol）は<b>コネクションレス型</b>で、ストリーミングやオンラインゲームのように、正確さより速さが大切なときに使います。</p>
      <p>図では、どちらのレーンも ${M.TU.n} 個中 ${M.TU.lost + 1} 番目のピースを失います。TCPはそれに対する確認応答が来ないので、もう一度送り、${M.TU.n} 個すべてが届きます。UDPは何も返さず再送もしないので、${M.TU.n} 個中 ${M.TU.n - 1} 個が、より早く届きます。</p>
      <p>さらに別のプロトコルは、データの要求、送信、受信のしかたを定めて、利用者がコンテンツやサービスとやり取りできるようにします。</p>
      ${tbl(['protocol', "用途", 'port'], M.SERVICES)}`,
    cam: { target: [ST.proto - 0.2, 0.3, 0.2], az: -4, el: 36, dist: 44 }, lit: 'tcp', look: {}, scene: 'proto',
    fig: "TCPは再送し、UDPは再送しない",
  },
  {
    kicker: '4.2', title: "OSI参照モデルとTCP/IPモデル", sub: "各層と、各層でのデータの呼び名",
    body: `
      <p class="lede"><b>OSI参照モデル</b>（Open Systems Interconnection）と<b>TCP/IP</b>モデルは、コンピューターがネットワーク上でどう通信するかを表し、ネットワーク機器、プロトコル、データについての共通の言葉になります。</p>
      <p>OSI参照モデルは、プロトコルを機能ごとに7つの層に整理します。これは4つのTCP/IP階層に対応し、OSIの1～2層はネットワークアクセス、3層はインターネット、4層はトランスポート、5～7層（よく<b>上位層</b>と呼ばれます）はアプリケーションに当たります。</p>
      ${tbl(["OSI参照モデルの層", 'includes', 'PDU', "TCP/IPの階層"], M.OSI.map(([n, nm, pdu, has]) => [`${n} · ${nm}`, n >= 5 ? "上位層：DNS、HTTPSなどのアプリケーションプロトコル" : has, pdu, M.tcpipOf(n)]))}
      <p><b>プロトコルデータユニット</b>（PDU）は、ネットワークで送る情報の1つの単位で、データと、それを送るのに必要なプロトコル情報からなります。各層でさらに情報が加わって<b>カプセル化</b>されるので、呼び名が変わっていきます。図では、データ（赤）が送信側のスタックを下りていきます。トランスポート層のヘッダが付くと<b>セグメント</b>、ネットワーク層のヘッダで<b>パケット</b>、データリンク層のヘッダとトレーラで<b>フレーム</b>になり、物理層が<b>ビット</b>として送り出します。TCP/IPのネットワークアクセス層は、ビットとフレームを受け持ちます。</p>`,
    cam: { target: [ST.osi - 0.2, 2.3, 0.4], az: -6, el: 12, dist: 38 }, lit: 'pdu', look: {}, scene: 'osi',
    fig: "スタックを下る：カプセル化",
  },
  {
    kicker: '4.2', title: "層ごとのトラブルシューティング", sub: "ボトムアップ、トップダウン、ミドルアウト",
    body: `
      <p class="lede">OSI参照モデルとTCP/IPモデルの層は、トラブルシューティングの組み立てに使えます。モデルを使うと、ケーブルの問題なら物理層、ファイアウォールの問題ならトランスポート層というように、問題を1つの層に絞り込め、どこから始めて次に何を確かめるかもわかります。</p>
      ${tbl(['layer', 'includes'], M.TLAYERS.map(([a, b]) => [a, b]))}
      <p>どの方法をとるかは、症状で決まります。</p>
      ${tbl(['approach', 'starts'], M.APPROACH.map(([a, b]) => [a, b]))}
      <p>図の障害はファイアウォールのルールで、トランスポート層にあります。ボトムアップでは、そこへたどり着くまでに ${M.checksTo(M.APPROACH[0][2])} 層を確認します。トップダウンとミドルアウトは、それぞれ ${M.checksTo(M.APPROACH[1][2])} 層です。ケーブルが抜けていたなら、ボトムアップが最初に見つけたはずです。リンクランプが消えているなら下から、1つのアプリケーションだけが動かず、ほかは動いているなら上から始めるのがよいでしょう。</p>`,
    cam: { target: [ST.trouble + 1.0, 2.2, 0], az: -4, el: 12, dist: 36 }, lit: 'checker', look: {}, scene: 'trouble',
    fig: "層をたどる3つの方法",
  },
  {
    kicker: '4.3', title: "コマンドライン", sub: "パス、プロンプト、作業ディレクトリ",
    body: `
      <p class="lede"><b>GUI</b>のほうが直感的なことはありますが、<b>CLI</b>（コマンドラインインターフェース）なら、作業の自動化や繰り返しが簡単です。多くの機器にはCLIしかありません。CLIはGUIより場所を取らず、処理能力も少なくて済むので、利用者の作業、アプリケーション、ストレージにより多く回せます。</p>
      <p><b>Linux</b>では、場所はルートディレクトリ ${C('/')} で始まり、そのあとに入れ子のディレクトリ名が続きます。${C('/home/user/Desktop')} では、homeはルートディレクトリの中のディレクトリで、userはhomeの中、Desktopはuserの中にあります。多くのシェルは、プロンプトにドル記号 ${C('$')} を表示します。チルダ ${C('~')} は、現在のユーザーのホームディレクトリを表します。</p>
      ${pre([`${M.prompt('/home/user/Desktop')}`, `${M.prompt(M.HOME)}`])}
      <p>1つ目はDesktopで入力を待っていて、2つ目はユーザーのホームディレクトリで入力を待っています。Windows独自のCLIである<b>コマンドプロンプト</b>は、パスを ${C(M.WIN.path)} のようにドライブ文字で始め、右向きの山かっこ ${C(M.WIN.prompt)} が出ていれば入力できる状態です。</p>
      <p><b>絶対パス</b>はルート（${C('/home/user/Desktop')}）から始まり、<b>相対パス</b>は作業ディレクトリから始まります。${C(M.HOME)} からなら、相対パス ${C("デスクトップ")} は ${C('/home/user/Desktop')} を意味します。図では、セッションが進むにつれて作業ディレクトリ（赤）が動きます。</p>`,
    cam: { target: [ST.cli + 0.4, 1.9, 0], az: -2, el: 6, dist: 46 }, lit: 'cwd', look: {}, scene: 'cli',
    fig: "ファイルシステムとセッション",
  },
  {
    kicker: '4.3', title: "コマンド、オプション、引数", sub: "cd、ls、dir、pwd、help、man",
    body: `
      <p class="lede">CLIのコマンドは、<b>コマンド</b>、<b>オプション</b>、<b>引数</b>という1つの構文に従います。コマンドは実行するプログラムです。オプション（スイッチやフラグとも呼ばれ、多くはハイフンで始まります）は、動作や出力を変えます。引数は、ファイルやパスなど、操作の対象を指定します。</p>
      ${tbl(['command', "働き"], [[C('ls'), "作業ディレクトリを、隠しファイルを除いて一覧にする"], [C("ls -a"), "隠しファイルや隠しディレクトリも含めて、すべてを一覧にする"], [C("ls user1"), "user1ディレクトリを、隠しファイルを除いて一覧にする"], [C("ls -a user1"), "隠しファイルも含めて、user1を一覧にする"]])}
      <p>移動のためのコマンドは次のとおりです。${C('cd')} は作業ディレクトリを変更し、${C('ls')} はディレクトリの内容を一覧にし（Mac/Linux）、${C('dir')} はディレクトリを表示し（Windows）、${C('pwd')} は作業ディレクトリを表示します（Mac/Linux）。${C('cd')} を付けると次のようになります。</p>
      ${tbl(['command', "移動先"], [[C("cd subdirectory_name"), "現在の場所のサブディレクトリ"], [C("cd .."), "ルートディレクトリに向かって1つ上へ"], [C("cd ~"), "ホームディレクトリ"], [C("cd /"), "ルートディレクトリ"]])}
      <p>図のセッションでは ${list(M.SESSION.map(s => C(s.c)))} を実行します。${C('.bashrc')} のようにドットで始まる名前は隠しファイルで、${C('-a')} を付けたときだけ表示されます。</p>
      <p>${C('help')} はコマンドの概要を、${C('man')} は詳しい説明、つまりすべてのオプションとその使い方を表示します。</p>`,
    cam: { target: [ST.cli + 4.6, 2.2, 0], az: -2, el: 6, dist: 28 }, lit: 'term', look: {}, scene: 'cli',
    fig: "セッションをコマンドごとに見る",
  },
  {
    kicker: '4.3', title: "安全なファイル転送", sub: "SSHとSFTP",
    body: `
      <p class="lede"><b>SSH</b>（Secure Shell）は、CLIでリモートのシステムに安全に接続するためのプロトコルです。利用者とリモート機器の間でやり取りするすべてのデータを暗号化します。</p>
      <p><b>SFTP</b>（Secure File Transfer Protocol）は、機器の間でファイルを転送します。接続にSSHを使うので、ログインの認証情報を含むすべてのデータが、途中で暗号化されます。SSHとSFTPはどちらも<b>ポート ${M.SFTP.port}</b>を使います。</p>
      <p>セッションは ${C("sftp <remote_username>@<remote_hostname_or_IP_address>")} で始まります。${M.SFTP.host} にいるユーザー ${M.SFTP.user} につなぐ場合は次のようにします（枠組みの例）。</p>
      ${pre(M.SFTP_LINES.map(([, l]) => l))}
      <p>そのあとユーザーがパスワードを入力しますが、セキュリティ機能として、入力中は何も表示されません。セッションの中では、${C('ls')}、${C('cd')}、${C('pwd')} は<b>リモート</b>機器に対して働きます。${C("get filename")} はリモート機器からローカル機器へファイルを<b>ダウンロード</b>し、${C("put filename")} はローカル機器からリモート機器へ<b>アップロード</b>します。</p>`,
    cam: { target: [ST.sftp, 2.2, -0.6], az: -4, el: 14, dist: 42 }, lit: 'tunnel', look: {}, scene: 'sftp',
    fig: "SSH上のSFTPセッション",
  },
  {
    kicker: '4.4', title: "ローカルネットワークを出る", sub: "デフォルトゲートウェイとNAT",
    body: `
      <p class="lede">データのあて先を決めるとき、送信元のホストは、自分のIPv4アドレスとサブネットマスクを、宛先のものと比べます。宛先が<b>別のネットワーク</b>にあれば、データは<b>デフォルトゲートウェイ</b>に送られ、1台以上のルーターを通らなければなりません。</p>
      <p>図のノートパソコンは ${N.priv}、マスクは ${N.mask} で、そのネットワークは ${M.netOf(N.priv, N.mask)} です。ウェブサーバー ${N.server} は別のネットワーク ${M.netOf(N.server, N.mask)} にあるので、パケットはゲートウェイ ${N.gw} に送られます。${N.peer}（ネットワーク ${M.netOf(N.peer, N.mask)}）宛てのパケットなら、直接そこへ届きます。</p>
      <p><b>ネットワークアドレス変換</b>（NAT）によって、プライベートIPアドレスを持つ内部の機器が、外部の機器とデータを送受信できます。ゲートウェイは、出ていく各パケットの送信元アドレスを自分の1つの外部アドレスに置き換えるので、多くの機器が1つのパブリックIPアドレスを共有します。NATはパブリックアドレスを節約し、セキュリティの層も1つ加えます。</p>
      <p>枠組みの例では、ルーターは、通信が出ていくときに ${N.priv} を自分のパブリックアドレス ${N.pub} に置き換えます。ウェブサーバーの返信は ${N.pub} 宛てになり、ルーターは宛先を ${N.priv} に戻して、正しい機器に届けます。</p>`,
    cam: { target: [ST.nat + 0.2, 0.6, 0], az: -4, el: 34, dist: 49 }, lit: 'natpk', look: {}, scene: 'nat',
    fig: "ゲートウェイでのNAT",
  },
  {
    kicker: '4.4', title: "ルーティングテーブルとメトリック", sub: "最小のメトリックが選ばれる",
    body: `
      <p class="lede">ルーターとルーティング機能を持つスイッチは、<b>ルーティングテーブル</b>を使ってパケットの送り先を決めます。テーブルには、わかっているネットワークと、それぞれへの最良の経路が並んでいます。<b>ホップ</b>は、あるルーターから次のルーターへの1回の転送です。最初はゲートウェイを通り、あとはISPが運用するルーターを通ることが多くなります。宛先のネットワークでは、最後のルーターが、プライベートIPアドレスでパケットを機器に届けます。</p>
      <p>ルーティングテーブルの1つのエントリには、宛先ネットワークのアドレスとサブネットマスク、次のホップのアドレス、次のホップに向かう物理インターフェース、そして<b>メトリック</b>（ホップ数や時間などのコストの尺度）が入っています。図のR1には、${M.DEST.net}/${M.prefix(M.DEST.mask)} への経路が2つあります。R2経由（メトリック ${M.metricVia('R2', M.COST)}）とR3経由（メトリック ${M.metricVia('R3', M.COST)}）です。メトリックが小さいほうが選ばれ、ここでは ${arrow(M.BEST.p)} です。</p>
      <p>経路は<b>静的</b>に設定することも、ルーティングプロトコルで<b>動的</b>に設定することもできます。ルーティングプロトコルは、ルーター同士の通信のしかたと経路の選び方を定めます。メトリックは距離、速度、帯域幅などの状況を反映し、混雑、障害、リンク速度によって時間とともに変わります。R3～R5が混雑すると、そのメトリックは ${M.JAM.cost} に上がり、R3経由の経路のコストは ${M.metricVia('R3', M.COST_JAM)} になって、通信は ${arrow(M.BEST_JAM.p)} に移ります。</p>
      ${tbl(['protocol', "選択の基準"], [['RIP', "ホップ数：送信元と宛先の間にあるルーターの数が最も少ないもの"], ['OSPF', "リンク速度と帯域幅。最短経路を使うために、必要に応じて経路を変更する"], ['BGP', "ISPが運用するインターネットの大きな区間の間で、パケットを中継する"], ['IS-IS', "リンクの状態。最も信頼できる経路を計算する"]])}
      <p>プロトコルによってメトリックの計算は違います。ホップ数を数えるRIPなら、この通信をいつも ${arrow(M.FEWEST)} に送ります（${M.FEWEST.length - 1} ホップ）。</p>`,
    cam: { target: [ST.rtable + 0.6, 1.4, -0.8], az: -4, el: 28, dist: 53 }, lit: 'rtab', look: {}, scene: 'rtable',
    fig: "ルーティングテーブル、変わるメトリック",
  },
  {
    kicker: '4.4', title: "経路をたどる", sub: "tracerouteとtracert",
    body: `
      <p class="lede"><b>traceroute</b>（Mac/Linux）と<b>tracert</b>（Windows）は、送信元のネットワークから宛先のネットワークまでのパケットの経路を、各ホップのIPv4アドレスで示すコマンドラインツールです。</p>
      <p>出力の各行が1つのホップで、そのIPアドレスまたはドメイン名と、そこまでの応答時間（ここでは3回分）が出ます。</p>
      ${pre([`${M.TRACE.dest} (${M.TRACE.dest}) へのtraceroute、最大30ホップ`, ...M.HOPS.map((_, i) => M.traceLine(i, false))])}
      <p>出力からは、<b>ホップ数を数える</b>（ここでは ${M.HOPS.length}）、<b>遅延</b>を見つける、<b>障害点</b>を見つける、といったことができます。応答時間は、ホップ ${M.BIG_JUMP[0]} で約 ${M.BIG_JUMP[1].toFixed(1)} ms 跳ね上がります。遅延はホップ ${M.BIG_JUMP[0] - 1} と ${M.BIG_JUMP[0]} の間のリンクにあります（たぶん長距離のリンクです）。図の2回目では、ホップ ${M.TRACE.fail} のあとでリンクが故障します。ホップ ${M.TRACE.fail} までは応答があり、そのあとの行はすべて ${C('* * *')}、つまり応答なしです。障害は、最後に応答したホップのすぐ先にあります。</p>`,
    cam: { target: [ST.trace, 2.0, -0.6], az: -4, el: 20, dist: 51 }, lit: 'tout', look: {}, scene: 'trace',
    fig: "traceroute、ホップごと",
  },
  {
    kicker: '4.5', title: "管理されたネットワークの内側の脅威", sub: "不正使用、物理的なアクセス、横方向の移動",
    body: `
      <p class="lede">脅威がすべて外から来るわけではありません。管理された大規模ネットワークでは、よくある3つの脅威が次のような影響を与えます。</p>
      <p><b>利用者による不正使用。</b>不正アクセス、データの露出、サービスの中断は、うっかりでも故意でも起こる不正使用から生じます。たとえば、役割を超えて資源にアクセスする、データを誤って扱う、安全な手順に従わない、といったことです。</p>
      <p><b>物理的なアクセス。</b>安全な区域に入り込んだ人は、ネットワークにつながった機器に直接触れ、データを盗んだり、機器に細工したりできます。<b>テールゲーティング</b>や<b>ピギーバッキング</b>、ノートパソコンやサーバーの盗難は、物理的なアクセス制御をすり抜け、内部から侵害されるリスクを高めます。</p>
      <p><b>横方向の移動。</b>攻撃者や悪意のあるソフトウェアがネットワークの中を移動すると、広い範囲のデータが侵害されたり、サービスが止まったり、管理者の権限を失ったりします。内部の監視、アクセス制御の境界、封じ込めのないセグメント化されたネットワークや大規模なネットワークでは、より起こりやすくなります。</p>
      <p>図では、感染した1台のコンピューターが、フラットなネットワークの ${M.LAT.n} 台すべてに広がります。ファイアウォールの内側で2つのセグメントに分けると、同じ感染が ${M.LAT.seg} で止まります。<b>セグメント化</b>は機器のグループ間のアクセスを制限し、横方向の移動を抑えます。</p>`,
    cam: { target: [ST.threat + 1.2, 0.4, 0], az: -4, el: 42, dist: 53 }, lit: 'fw', look: {}, scene: 'threat',
    fig: "横方向の移動を封じ込める",
  },
  {
    kicker: '4.5', title: "セキュリティ対策の選択", sub: "ポリシー、物理的な対策、アクセス",
    body: `
      <p class="lede">組織は、さまざまな弱点の影響を減らすために、複数の<b>セキュリティ対策</b>を組み合わせます。管理者は、それぞれの脅威の起こりやすさと影響を比べ、費用対効果が高く、規模を拡大でき、管理する環境に合った対策を選びます。</p>
      <p><b>ポリシーと手順</b>は、許される行動を定め、システムやデータの使い方を標準化することで、利用者に関わる弱点を減らします。設定ミス、誤った取り扱い、不適切なアクセスが少なくなります。</p>
      ${tbl(['policy', 'defines'], M.POLICIES)}
      <p><b>物理的な対策</b>は、機器への直接のアクセスの影響を減らします。抑止のためのフェンス、カメラ、現地の警備。入場を管理するカードリーダーやアクセス制御用の前室。鍵のかかる部屋やサーバーキャビネットにしまった機器。デスクトップやノートパソコンのケーブルロック。ソーシャルエンジニアリングに気づいて対応できるよう訓練された職員などです。</p>
      <p><b>不正アクセスへの対策：</b>強力なパスワードポリシーとアカウントロックの設定。<b>最小権限</b>の原則。横方向の移動を抑える、機器グループ間のセグメント化。保護されたシステムへの不正な通信を遮断するファイアウォール。不審な動きを検出して警告するネットワーク監視です。</p>`,
    cam: { target: [ST.threat + 4.8, 0.4, 0], az: -4, el: 40, dist: 40 }, lit: 'segd', look: {}, scene: 'threat',
    fig: "セグメント間のファイアウォール",
  },
  {
    kicker: '4.5', title: "IDSとIPSのログを読む", sub: "脅威と、攻撃ではない問題",
    body: `
      <p class="lede"><b>IDS</b>（侵入検知システム）と<b>IPS</b>（侵入防止システム）は、通信を監視、分析して、不審な動きや悪意のある動きの兆候を探すツールです。IDSは通信を監視し、脅威を検知すると<b>警告を出します</b>。IPSは通信を検査し、不審な通信をその場で<b>ブロック</b>できます。</p>
      <p>図では、IDSは通信のコピーを見ていて、悪意のあるパケットごとに警告を出します。IPSは通信の経路の途中にあり、それらを止めます。</p>
      <p>ログを定期的に確認すると、不審な動きを早く見つけて素早く対応でき、セキュリティポリシーの改善や誤警告の削減にも役立ちます。仮のログを示します。</p>
      ${pre(M.LOG.map(([t, l, m]) => `${t}  ${l.padEnd(5)}  ${m}`))}
      ${tbl(["セキュリティ上の脅威を示す兆候", "性能や設定の問題を示す兆候"], [["ログイン失敗の繰り返し", "通信量やパケットレートの急な増加"], ["営業時間外のアクセスの試み", "頻繁なパケット損失やタイムアウトエラー"], ["既知の悪意あるIPアドレスへの接続", "プロトコルの不正使用や、予想外のサービスの動作"], ["マルウェアのシグネチャや不審なファイルの警告", "接続失敗の繰り返しやサービスの中断"], ["不正なネットワークスキャン", '']])}
      <p>最初の ${M.LOG.filter(l => l[3] === 'threat').length} 行は攻撃者（赤）を思わせます。最後の ${M.LOG.filter(l => l[3] === 'performance').length} 行は、だれかが起こしたとは限らない技術的な問題を思わせますが、可用性と信頼性には影響します（青）。</p>`,
    cam: { target: [ST.ids, 1.8, -0.4], az: -4, el: 22, dist: 51 }, lit: 'ipswall', look: {}, scene: 'ids',
    fig: "IDSは警告し、IPSはブロックする",
  },
  {
    kicker: '4.5', title: "VLANの設定", sub: "計画、ID、ポート、確認",
    body: `
      <p class="lede"><b>VLAN</b>（仮想LAN）は、部署、利用者の役割、機器の種類ごとに、機器を論理的に分離したグループにします。VLANはブロードキャストの通信を制限し、混雑を減らし、機密性の高いシステムへのアクセスを制限するのに役立ちます。別のVLANにある機器どうしは、ルーティングが有効でなければ通信できません。</p>
      <p>設定は、機能やセキュリティレベルで利用者や機器をグループ分けする<b>セグメント化の計画</b>から始めます。各VLANには固有の<b>VLAN ID</b>を付け、名前も付けられます。機器は、そのIDに設定されたスイッチのポートにつなぐことでVLANに参加します。枠組みの家庭の例を示します。</p>
      ${tbl(['VLAN', 'ports', 'devices'], M.VLANS.map(([id, , ps, d]) => [id, `${ps[0]}–${ps[ps.length - 1]}`, d]))}
      <p><b>アクセスポート</b>は1台の機器を1つのVLANにつなぎ、<b>トランクポート</b>は複数のVLANの通信をスイッチやルーターの間で運びます。スイッチでは、CLIまたはGUIを使って、VLANを作成し、IDを付け、ポートを割り当てます。そのポートにつないだ機器は自動的に参加します。</p>
      <p>確認するには、同じVLANの機器は互いに届き、別のVLANの機器はルーティングが設定されているときだけ届くはずです。これを ${C('ping')} と ${C('traceroute')} で試し、${C("show vlan brief")} で各VLANとそのポートを一覧にします。図では、各VLANからのブロードキャストが順に、そのVLAN自身のポートにだけ届きます。</p>`,
    cam: { target: [ST.vlan, 2.0, 0], az: -4, el: 22, dist: 46 }, lit: 'bcast', look: {}, scene: 'vlan',
    fig: "1台のスイッチ上の4つのVLAN",
  },
  {
    kicker: '4.6', title: "IPv6", sub: "128ビットを、短く書く",
    body: `
      <p class="lede"><b>IPv6</b>は、インターネットにつながる機器の急激な増加に対応し、IPv4のアドレス空間が尽きると見込まれることに備えて作られました。</p>
      <p>IPv6アドレスは<b>${B6.bits} ビット</b>で、ふつうは ${B6.per} ビットずつの<b>${B6.hextets} ヘクステット</b>にまとめ、16進数で書いてコロンで区切ります。これで 2<sup>${B6.bits}</sup> ≈ ${M.sci(M.SPACE6)} 個のアドレスになり、すべての機器にグローバルで固有の、ルーティングできるアドレスを持たせられます。IPv4の32ビットでは 2<sup>32</sup> = ${Number(M.SPACE4).toLocaleString('en-US')} 個です。</p>
      <p><b>短縮</b>形では、各ヘクステットの先頭のゼロを省き、ゼロだけのヘクステットが続く部分を2つのコロン ${C('::')} に置き換えます（1つのアドレスで1回だけです。複数回では元に戻せません）。枠組みの例を示します。</p>
      ${tbl(['full', 'compressed'], E6.map(a => [C(a), C(M.compress(a))]))}
      <p>図では、各アドレスがまず先頭のゼロを失い、次にゼロの連続（赤）が ${C('::')} に詰まります。IPv6は、ヘッダとルーティングの処理が簡単になっているので、IPv4よりデータを効率よく送れます。</p>`,
    cam: { target: [ST.ipv6, 1.6, 0], az: -2, el: 4, dist: 32 }, lit: 'zrun', look: {}, scene: 'ipv6',
    fig: "短縮されたIPv6アドレス",
  },
  {
    kicker: '4.6', title: "信頼性のための設計", sub: "冗長化、監視、対策、パッチ",
    body: `
      <p class="lede"><b>冗長化</b>は、主系が故障したときに備えて予備の手段を用意しておくことで、信頼性を高めます。</p>
      <p>よくある方法は、発電機や<b>UPS</b>による予備電源、セカンダリのルーターやスイッチ、主系のISPが止まったときのモバイル回線や衛星インターネット、重要なデータの定期的なバックアップです。図では、プライマリルーターが故障するとセカンダリが通信を運び（青）、ISPが止まるとモバイル回線が運び、停電するとUPSがすべてを動かし続けます。</p>
      <p><b>監視と警告</b>のツールは、障害や不審な動きを素早く見つけて、可用性を保つのに役立ちます。図では、障害が起きるたびに警告が出ます。</p>
      <p>ファイアウォール、侵入防止システム、アクセス制御などの<b>セキュリティ対策</b>は、攻撃や設定ミスによる停止のリスクを減らします。</p>
      <p><b>ソフトウェアのアップデートとパッチ</b>を適用して記録に残すと、故障のリスクが下がり、停止が起きたときの復旧時間も短くなります。</p>`,
    cam: { target: [ST.redund + 0.2, 0.8, 0], az: -4, el: 34, dist: 51 }, lit: 'flow', look: {}, scene: 'redund',
    fig: "引き継ぐバックアップ",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  net0: { text: "店のネットワーク（レジの端末、在庫サーバー、ゲートウェイ）が、ISPのルーターを通って決済サーバーとつながっている。", facts: () => [['devices', Object.keys(M.NET0.at).length], ['route', `${M.ROUTE0.length - 1} hops`]] },
  pay0: { text: "カード決済が出ていき（赤）、承認が戻ってくる（青）様子を、ルーターごとに示す。", facts: () => [["片道のホップ数", M.ROUTE0.length - 1]] },
  conf: { text: `機密性：${M.CIA[0].means}。`, facts: () => M.CIA[0].signs.map((x, i) => [`sign ${i + 1}`, x]) },
  integ: { text: `完全性：${M.CIA[1].means}。`, facts: () => M.CIA[1].signs.map((x, i) => [`sign ${i + 1}`, x]) },
  avail: { text: `可用性：${M.CIA[2].means}。`, facts: () => M.CIA[2].signs.map((x, i) => [`sign ${i + 1}`, x]) },
  triad: { text: "安全で信頼できるネットワーク通信は、この3つすべてにかかっています。侵害はしばしば同時に起こり、影響が大きくなります。", facts: s => { const c = M.ciaAt(at(s, 'cia')); return [["今は故障中", c.on > 0.5 ? (c.k === 3 ? "3つすべて" : M.CIA[c.k].name) : 'none']]; } },
  txbars: { text: "仮の店の土曜日の、1時間ごとのカード決済数。", facts: () => [["1日全体", M.TX_DAY], ["最も忙しい1時間", `${M.clock(M.HOURS.from + M.HOURS.tx.indexOf(Math.max(...M.HOURS.tx)))}, ${Math.max(...M.HOURS.tx)}`]] },
  outwin: { text: `同じ ${M.OUT.len} 時間の障害が2つの時間帯に起こった場合。タイミングで影響が変わる。`, facts: () => [[`at ${M.clock(M.OUT.peak)}`, `${M.MISS_PEAK} missed`], [`at ${M.clock(M.OUT.low)}`, `${M.MISS_LOW} missed`]] },
  lan1: { text: "ローカルネットワーク（ノートパソコン、スマートフォン、DHCPサーバーを兼ねるゲートウェイ）と、インターネット上のDNSサーバー。", facts: () => [['gateway', M.DHCP.gw], ["DNSサーバー", M.DHCP.dns]] },
  asks: { text: "DHCPがアドレスを割り当て、DNSが名前をアドレスに変え、ARPがローカルのIPアドレスに対応するMACアドレスを見つける。", facts: s => { const a = M.addressAt(at(s, 'address')); return [['now', M.ADDR_STEPS[a.k][0]], ['', M.ADDR_STEPS[a.k][1]]]; } },
  card: { text: "ノートパソコンが順に知ること。", facts: () => [["IPアドレス", M.DHCP.ip], [M.DNS.name, M.DNS.ip], ["ゲートウェイのMAC", M.MAC.gw]] },
  lanes2: { text: `各レーンは送信側、リンク、受信側からなる。ピース ${M.TU.lost + 1} はどちらでも失われる。`, facts: () => [['pieces', M.TU.n]] },
  tcp: { text: "TCP：コネクション型。各セグメントに確認応答があり、欠けたものは再送される。完全で正確な転送のためのもの。", facts: () => [['delivered', `${M.TU.n} of ${M.TU.n}`], ["完了時刻", `${M.TCP_DONE.toFixed(1)} s`]] },
  udp: { text: "UDP：コネクションレス型。確認応答も再送もない。ストリーミングやオンラインゲームなど、速さのためのもの。", facts: () => [['delivered', `${M.TU.n - 1} of ${M.TU.n}`], ["完了時刻", `${M.UDP_DONE.toFixed(1)} s`]] },
  osi: { text: "OSI参照モデル：機能ごとに整理された7つの層。", facts: () => M.OSI.map(([n, nm, pdu]) => [`${n} ${nm}`, pdu]) },
  tcpip: { text: "TCP/IPモデル：4つの階層。ネットワークアクセスはOSIの1～2層、インターネットは3層、トランスポートは4層、アプリケーションは5～7層。", facts: () => M.TCPIP.map(([nm, , pdu]) => [nm, pdu]) },
  pdu: { text: "プロトコルデータユニット：トランスポート層、ネットワーク層、データリンク層でヘッダが付き（データリンク層ではトレーラも付く）、ビットとして送られる。", facts: s => { const o = M.osiAt(at(s, 'osi')); return [['layer', `${o.layer} · ${M.OSI[o.layer - 1][1]}`], ['PDU', M.OSI[o.layer - 1][2]]]; } },
  tstack: { text: "下のケーブルから上のソフトウェアまで、各層にあるもの。", facts: () => M.TLAYERS.map(([a, b]) => [a, b]) },
  checker: { text: "確認は、障害を見つけるまで、その方法の順に1層ずつ進む。", facts: s => { const t = M.troubleAt(at(s, 'trouble')); return [['approach', M.APPROACH[t.k][0]], ["障害までに確認した層の数", M.checksTo(M.APPROACH[t.k][2])]]; } },
  fs: { text: "Linuxのファイルシステム：ルートディレクトリ / と、その中に入れ子になったディレクトリ。ドットで始まる名前は隠しファイル。", facts: () => [["ホームディレクトリ", M.HOME], ["ここでは非表示", '.bashrc, .profile']] },
  cwd: { text: "作業ディレクトリ：コマンドが実行される場所で、相対パスの起点。", facts: s => { const c = M.cliAt(at(s, 'cli')), S = M.SESSION[c.k]; return [['now', c.move > 0.5 ? S.after : S.before]]; } },
  term: { text: "ターミナル：作業ディレクトリを示すプロンプト、入力したコマンド、その出力。", facts: s => { const c = M.cliAt(at(s, 'cli')); return [['command', M.SESSION[c.k].c], ['output', M.SESSION[c.k].out || "なし：プロンプトが変わる"]]; } },
  ends: { text: `ローカル機器と、リモートホスト ${M.SFTP.host}。`, facts: () => [['user', M.SFTP.user], ["リモートのホーム", M.SFTP.home]] },
  tunnel: { text: "SSH接続：認証情報を含むすべてのデータが、両者の間で暗号化される。", facts: () => [['port', M.SFTP.port], ["使用者", "SSHとSFTP"]] },
  files: { text: "getはリモート機器からローカル機器へダウンロードし、putはローカルからリモートへアップロードする。", facts: () => [['get', M.SFTP.get], ['put', M.SFTP.put]] },
  term2: { text: "ローカルのCLIで入力するSFTPセッション。パスワードは入力中は表示されない。", facts: () => [['connect', `sftp ${M.SFTP.user}@${M.SFTP.host}`]] },
  lan2: { text: `家庭のネットワーク ${M.netOf(N.priv, N.mask)}/${M.prefix(N.mask)} が、パブリックアドレスを1つ持つゲートウェイの内側にある。`, facts: () => [['private', `${N.priv}, ${N.peer}`], ['public', N.pub]] },
  natpk: { text: "出ていくときは、ゲートウェイが送信元のプライベートアドレスを自分のパブリックアドレスに置き換え、入ってくるときは宛先を元に戻す。", facts: s => { const n = M.natAt(at(s, 'nat')); return [['now', n.back > 0 ? `${N.pub} への応答 → ${N.priv}` : `${N.priv} から → ${N.pub}`]]; } },
  rnet: { text: "ルーターがリンクでつながり、それぞれにメトリックがある。メトリックが小さいほど効率のよい経路。", facts: () => G_R.links.filter(([, b]) => b !== 'D').map(([a, b]) => [`${a}–${b}`, M.COST[M.ekey(a, b)]]) },
  rpath: { text: "合計のメトリックが最小の経路。メトリックが変わると、それも変わる。", facts: s => { const r = M.rtableAt(at(s, 'rtable')), b = r.jam ? M.BEST_JAM : M.BEST; return [['route', arrow(b.p)], ['metric', b.cost]]; } },
  rtab: { text: "R1のルーティングテーブル：同じ宛先ネットワークへのエントリが2つ。メトリックが小さいほうが使われる。", facts: s => { const j = M.rtableAt(at(s, 'rtable')).jam, c = j ? M.COST_JAM : M.COST; return [["R2経由", M.metricVia('R2', c)], ["R3経由", M.metricVia('R3', c)]]; } },
  hops: { text: "自分のコンピューターからの経路：ゲートウェイ、ISPのルーター、宛先。", facts: () => [['hops', M.HOPS.length]] },
  tfail: { text: `ホップ ${M.TRACE.fail} のあとで故障するリンク：その先のホップは応答しない。`, facts: () => [["最後に応答したホップ", `${M.TRACE.fail}: ${M.HOPS[M.TRACE.fail - 1][0]}`]] },
  tout: { text: "tracerouteの出力：ホップごとに1行で、そのアドレスと3回分の応答時間。", facts: () => [['hops', M.HOPS.length], ["最大の跳ね上がり", `ホップ ${M.BIG_JUMP[0]}、+${M.BIG_JUMP[1].toFixed(1)} ms`]] },
  flat: { text: "フラットなネットワーク：内部には、侵害された機器がほかの機器に届くのを止めるものがない。", facts: s => [['compromised', `${M.infected(at(s, 'threat'), false)} of ${M.LAT.n}`]] },
  segd: { text: "同じ機器を2つのセグメントに分け、その間にアクセス制御の境界を置いた状態。", facts: s => [['compromised', `${M.infected(at(s, 'threat'), true)} of ${M.LAT.n}`]] },
  fw: { text: "セグメント間のファイアウォールが不正な通信を遮断し、侵害を封じ込める。", facts: () => [['limits', "横方向の移動"]] },
  line: { text: "インターネットからネットワークのスイッチへ向かう通信。", facts: () => [['packets', M.STREAM.n], ['malicious', M.STREAM.bad.length]] },
  idsbox: { text: "IDSは通信を監視し、脅威を検知すると警告を出す。通信は止めない。", facts: () => [['action', 'alert']] },
  ipswall: { text: "IPSは通信の経路の途中で検査し、不審な通信をすぐにブロックできる。", facts: () => [['action', 'block']] },
  stream: { text: "パケット：正常なもの（紙色）と悪意のあるもの（赤）。", facts: () => [['malicious', M.STREAM.bad.map(i => `packet ${i + 1}`).join(', ')]] },
  log: { text: "ログの行：脅威の兆候（赤）と、性能や設定の問題の兆候（青）。", facts: () => [['threat', M.LOG.filter(l => l[3] === 'threat').length], ['performance', M.LOG.filter(l => l[3] === 'performance').length]] },
  switch: { text: `アクセスポート ${M.PORTS} 個のスイッチ。それぞれにVLAN IDが設定されている。`, facts: () => M.VLANS.map(([id, nm, ps]) => [`VLAN ${id} ${nm}`, `ports ${ps.join(', ')}`]) },
  vdevs: { text: "機能ごとにまとめた機器：オフィス、スマート機器とIoT機器、メディア、家族。", facts: () => M.VLANS.map(([id, , , d]) => [`VLAN ${id}`, d]) },
  bcast: { text: "ブロードキャストは、送信側のVLANのポートにだけ届く。", facts: s => { const v = M.vlanAt(at(s, 'vlan')); return [["送信元ポート", v.from], ['VLAN', M.vlanOf(v.from)]]; } },
  vbrief: { text: "show vlan brief：各VLAN、その名前と状態、そしてポート。", facts: () => [['VLANs', M.VLANS.length]] },
  hextets: { text: `${B6.per} ビットのヘクステット ${B6.hextets} 個を、16進数で表したもの。`, facts: s => { const v = M.ipv6At(at(s, 'ipv6')); return [['full', E6[v.k]], ['compressed', M.compress(E6[v.k])]]; } },
  zrun: { text: "ゼロだけのヘクステットが最も長く続く部分を :: に置き換える（1アドレスにつき1回）。", facts: () => [['addresses', `2^${B6.bits}`]] },
  rnet2: { text: "スイッチ1台、ルーター2台、インターネットへの2つの経路。", facts: () => [['routers', 2], ["外へ出る経路", 2]] },
  ups: { text: "無停電電源装置：商用電源が止まったときの予備電源。", facts: s => [['power', M.redundAt(at(s, 'redund')).k === 3 ? "UPSから" : 'mains']] },
  failpt: { text: "ループのこの段階で故障した部分。", facts: s => { const r = M.redundAt(at(s, 'redund')); return [['stage', M.FAILS[r.k][0]], ["引き継ぐもの", M.FAILS[r.k][1]]]; } },
  flow: { text: "ネットワークからインターネットへの通信：通常の経路は赤、予備の経路は青。", facts: s => { const r = M.redundAt(at(s, 'redund')); return [['route', arrow(M.RED_ROUTES[r.k])]]; } },
};
