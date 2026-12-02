// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, query result, path, permission string, digest and log line comes from model.js. Every
// person, organization, file, address and log is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${esc(s)}</code>`;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const n0 = v => v.toLocaleString('en-US');
const rowsN = n => (n === 1 ? "1 行" : `${n} rows`);
const Q_OK = M.query(M.SQL_OK), Q_BAD = M.query(M.SQL_BAD);
const own = M.reach(false).filter(Boolean).length;
const hours = `${M.clock(M.HOURS[0])}–${M.clock(M.HOURS[1])}`;
const reqRow = ([p, o], j) => [M.clock(M.REQ_HOUR(j)), M.PEOPLE[p][0], M.PEOPLE[p][1], M.OBJECTS[o][0], M.REQ_OUT[j] ? `${M.REQ_OUT[j]}により拒否` : 'allowed'];
const blpRow = ([op, o]) => [`${op} ${M.LEVELS[o]}`, M.blp(op, M.SUBJ, o) ? 'allowed' : op === 'read' ? "拒否:上位は読めない" : "拒否:下位には書けない"];
const numRows = M.NUM_SEQ.map(s => [c(`chmod ${s} test`), c(M.rwx(M.fromOctal(s))), ['owner', 'group', 'other'].map((w, i) => `${w} ${M.rwx(M.fromOctal(s)).slice(3 * i, 3 * i + 3)}`).join(', ')]);
const symRows = M.SYM_SEQ.map((cmd, i) => [c(`chmod ${cmd} ${M.PFILE.name}`), c(M.rwx(i ? M.SYM_MODES[i - 1] : M.SYM_START)), c(M.rwx(M.SYM_MODES[i])), M.octal(M.SYM_MODES[i])]);
const keyRows = [1, 2, 3, 8].map(n => [n, n0(M.keyspace(n)), n0(M.avgGuess(n))]);
const flagged = M.LOG.map((r, i) => [i + 1, M.LOG_TAGS[i]]).filter(r => r[1]);

export const PAGES = [
  {
    kicker: "第5章", title: "アプリケーションとデータを守る", sub: "データ、アクセス制御、暗号、検知に対する攻撃",
    body: `
      <p class="lede">ログインフォームは名前を求めます。入力されたものをそのままデータベースのクエリに貼り付けるアプリケーションでは、入力されたものが<b>クエリの一部になって</b>しまうことがあります。</p>
      <p>図(架空のアプリと${M.USERS.length}行のusersテーブル)では、「${esc(M.SQL_OK)}」と入力すると次のクエリができます。</p>
      ${pre([Q_OK], { b: [0] })}
      <p>そして${rowsN(M.SQL_ROWS_OK.length)}が返ります。${c(M.SQL_BAD)}と入力すると、次のようになります。</p>
      ${pre([Q_BAD], { r: [0] })}
      <p>引用符で名前が早めに閉じられ、${c("OR '1'='1'")}はすべての行で真になり、${c(';--')}が文を終わらせて残りをコメントにします。データベースは${M.SQL_ROWS_BAD.length}行すべてを返します。</p>
      <p>この章はAPサイバーセキュリティのユニット5、<b>アプリケーションとデータの保護</b>(授業約30コマ)です。内容は、アプリケーションとデータへの攻撃(5.1)、管理的対策とアクセス制御(5.2)、対称暗号による保存データの保護(5.3)、非対称暗号(5.4)、アプリケーションの保護(5.5)、ログからのアプリケーション・データ攻撃の検知(5.6)です。</p>
      <p>試験はユニットではなくスキルごとに配点されます。リスクの分析、リスクの軽減、攻撃の検知が各25–40%です。記述問題の最後には、Webサーバーのログから見つかるアプリケーション攻撃と、それを示す行を答えさせる設問が出ます。</p>`,
    cam: { target: [ST.sqli - 0.6, 2.6, 0], az: -4, el: 12, dist: 50 }, lit: 'query', look: {}, scene: 'sqli',
    fig: "1つの入力欄、2つのクエリ",
  },
  {
    kicker: '5.1', title: "ファイル、アカウント、弱いアクセス制御", sub: "攻撃者が到達できるもの",
    body: `
      <p class="lede">データの窃取、改ざん、アクセス妨害は、攻撃者の最終目標であることが多いものです。次の3つの弱点がそれを許します。</p>
      <p><b>暗号化されていないファイル。</b>攻撃者は、ファイルを保存しているデバイスやドライブにアクセスできれば、暗号化されていないファイルを何でも読めます。</p>
      <p><b>管理者権限を持つユーザー。</b>コンピュータには標準ユーザーと管理者ユーザーがいます。管理者ユーザーはシステム設定を操作でき、通常はどのファイルやアプリケーションにもアクセスできます。一般ユーザーに管理者権限が与えられ、そのアカウントが攻撃者に乗っ取られると、攻撃者はシステム上で昇格した権限を得ます。</p>
      <p>図(仮の例)では、1つのアカウント sam が2回乗っ取られます。標準ユーザーの場合、到達できるのは sam 自身の${own}個のファイルです。管理者の場合、同じ盗まれたアカウントで人事部の給与表やシステム設定を含む${M.FILES.length}個すべてに到達します。</p>
      <p><b>弱いアクセス制御の設定。</b>アクセス制御の設定が甘いと、多くのユーザーが、必要のないファイルを閲覧でき、ときには編集もできてしまいます。攻撃者はこれを利用して、ファイルを盗んだり破壊したり、アプリケーションを妨害したりします。</p>`,
    cam: { target: [ST.files + 0.4, 1.2, 0], az: -4, el: 16, dist: 54 }, lit: 'acct', look: {}, scene: 'files',
    fig: "標準アカウントと管理者アカウント",
  },
  {
    kicker: '5.1', title: "入力、検証、SQLインジェクション", sub: "入力された文字がプログラムを変えるとき",
    body: `
      <p class="lede">アプリケーションは、コンピュータ上で命令を実行するプログラム、つまり<b>実行可能なデータ</b>です。ユーザーのコンピュータ上でローカルに動くものもあれば、Webアプリケーションのようにサーバー上で動き、ネットワーク経由で使うものもあります。</p>
      <p>多くのアプリケーションは、ユーザーがどんな文字でも入力できる自由入力欄から入力を受け取ります。開発者は、入力が想定どおりか(個数を尋ねたなら数字か)を確認し、想定の範囲外のものは拒否しなければなりません。処理の前に入力を確認することを<b>データ検証</b>といいます。これを省くアプリケーションは<b>インジェクション型攻撃</b>を受けやすくなります。これは、想定外の文字列を入力欄に打ち込んでプログラムの動作を変える攻撃です。</p>
      <p><b>構造化問い合わせ言語(SQL)</b>は、データベースに情報を要求したり、変更を加えたりします。検証もサニタイズもされていない入力からクエリを組み立てるアプリケーションは、<b>SQLインジェクション</b>、つまり入力欄に置かれたSQLコマンドや制御文字に対して脆弱です。</p>
      <p>その結果、アプリケーションが本来より多くを返す<b>機密性</b>の侵害(図では${M.SQL_ROWS_OK.length}のつもりが${M.SQL_ROWS_BAD.length}行)や、データベース内のデータが変更・削除される<b>完全性</b>の侵害が起こりえます。</p>
      <p>入力欄やログに現れる典型的な兆候は、引用符、${c("OR 1=1")}のように常に真になる条件、ダブルダッシュ${c('--')}、そしてWHERE、FROM、INなどのSQL制御語です。</p>`,
    cam: { target: [ST.sqli + 2.2, 2.4, 0], az: -10, el: 16, dist: 40 }, lit: 'users', look: {}, scene: 'sqli',
    fig: "全行が返る",
  },
  {
    kicker: '5.1', title: "クロスサイトスクリプティング", sub: "他人のブラウザで実行されるスクリプト",
    body: `
      <p class="lede">WebサイトはHTMLで書かれ、動的なコンテンツにJavaScriptを使うものも多くあります。JavaScriptは<b>訪問者のブラウザの中</b>で動くため、そこに保存されたユーザー名、パスワード、暗号鍵などの機密データに手が届きます。</p>
      <p><b>クロスサイトスクリプティング(XSS)</b>攻撃は、悪意あるコードをWebサイトに注入し、ユーザーのブラウザにそれを実行させます。図(仮のサイトと訪問者)では、無害な代役${c(M.XSS.script)}を使って両方のタイプを示します。</p>
      <p><b>反射型(タイプI)。</b>コードはリンクに埋め込まれています。訪問者がクリックするとサイトがそのコードをページに反映し、その1人のブラウザが実行します。クリック1回につき被害者は${M.XSS_VICTIMS.reflected}人です。</p>
      <p><b>格納型(タイプII)。</b>コードはコメント欄、フォーラムの投稿、訪問者ログなどを通じてサイト自体に挿入されます。そのページを開いたユーザー全員が実行します。図では${M.XSS_VICTIMS.stored}人の訪問者すべてです。</p>
      <p>どちらの場合も、サイトは受け取ったものを検証できていません。入力やログで見つかる指標は、不審なタグ、とりわけ${c('<script>…</script>')}です。</p>`,
    cam: { target: [ST.xss - 1.0, 2.0, 0], az: -6, el: 22, dist: 50 }, lit: 'visitors', look: {}, scene: 'xss',
    fig: "リンクで反射され、コメントに格納される",
  },
  {
    kicker: '5.1', title: "バッファオーバーフロー", sub: "確保したメモリより多い入力",
    body: `
      <p class="lede">アプリケーションは入力を受け取ると、それを<b>バッファ</b>、つまり固定サイズに確保されたメモリ領域に書き込みます。</p>
      <p>図ではバッファは${M.BUF.size}バイトです。「${M.BUF.ok}」(${M.BUF.ok.length}バイト)は収まります。${M.BUF.bad.length}バイトの入力は収まらず、最後の${M.BUF.over}バイトは<b>隣のメモリにあふれ</b>、そこにプログラムが置いていたものを上書きします。</p>
      <p><b>バッファオーバーフロー攻撃</b>は、割り当てられた量より多くのデータをわざとメモリに送り込みます。システムをクラッシュさせたり、プログラムのセキュリティポリシーの範囲外のコードを実行させたりして、攻撃者がファイルにアクセスし、変更し、削除できるようにします。</p>
      <p>防御は、書き込む前に入力の長さを調べること(境界チェック)です。${M.BUF.bad.length} &gt; ${M.BUF.size}なので、入力は拒否されます。</p>
      <p>Webアプリケーションでは、オーバーフローの試みはURL、Cookie、クエリ文字列、あるいはリクエスト全体といった、異常に長い項目として現れます。最後のページの図のログでは、1つのリクエストが${n0(M.LONG)}バイトのユーザー名を運んでいます。</p>`,
    cam: { target: [ST.buf + 0.6, 1.4, 0], az: -4, el: 12, dist: 42 }, lit: 'adjacent', look: {}, scene: 'buf',
    fig: "8バイトに12バイト",
  },
  {
    kicker: '5.1', title: "ディレクトリトラバーサル", sub: "Webフォルダから外へ上っていくパス",
    body: `
      <p class="lede">Webアプリケーションを動かすファイルは、サーバー上のディレクトリに保存されています。ブラウザはHTTPの<b>GETリクエスト</b>でファイルを要求し、サーバーのファイルシステム内のどこかにあるファイルにアクセスします。</p>
      <p>CEDの例です。サーバーはサイトの画像を${c(M.BASE + '/')}に置いています。攻撃者は画像へのリクエストを${c(M.REQ_BAD)}に書き換えます。</p>
      ${pre([M.GET(M.REQ_OK), M.GET(M.REQ_BAD)], { b: [0], r: [1] })}
      <p>${c('..')}はそれぞれ1つ上のディレクトリへ移動します。${c(M.BASE)}から、そのうち${M.UPS}個で${M.WALK_BAD.slice(1, M.UPS + 1).map(c).join(' → ')}、つまりルートまで上り、そこからデバイス上の許可されたユーザー名がすべて載っているファイル${c(M.WALK_BAD.at(-1))}へ下ります。</p>
      <p><b>ディレクトリトラバーサル攻撃</b>では、攻撃者がURLやGETリクエストを書き換えて、サーバーのファイルシステム上の機密データに到達します。サーバーログでの指標は、${c('../')}の並びを含むパスです。防御は検証です。パスが実際にどこで終わるか(${c(M.WALK_BAD.at(-1))})を割り出し、Webルートの外は拒否します。また、Webサーバーは必要最小限のアクセス権で動かします。</p>`,
    cam: { target: [ST.trav - 0.6, 4.0, 0], az: -4, el: 6, dist: 42 }, lit: 'req', look: {}, scene: 'trav',
    fig: "3つ上がって、passwdへ下りる",
  },
  {
    kicker: '5.1', title: "データへのリスク", sub: "機密性、完全性、可用性",
    body: `
      <p class="lede">データセキュリティのリスクは、CIAトライアドのどの要素も損なう可能性があります。</p>
      <p><b>機密性</b>は、権限のない人が機密データにアクセスできるとき。<b>完全性</b>は、データが操作されて本来の状態から変わりうるとき。<b>可用性</b>は、データが破壊または暗号化されて他の人がアクセスできなくなるときに損なわれます。図の3つの仮のファイルは、それぞれ1つずつ被害を受けます。</p>
      <p>リスクの高さは、データがどれだけ機密性が高いか、そして悪用がどれだけ起こりやすいかで決まります。CEDの例です。</p>
      ${tbl(['risk', 'example', 'why'], M.RISKS.map(r => [r[0], r[1], r[2]]))}
      <p>高リスクは、法律や規制の対象となるような極めて機密性の高いデータが、悪用されやすい状態にさらされている場合が多いものです。中リスクは、機密データの暗号化が不十分、またはアクセス制御が甘い場合です。低リスクは、機密性の低い情報で、鍵が短い、またはアクセス制御がゆるい場合です。</p>`,
    cam: { target: [ST.cia, 1.2, 0], az: -4, el: 14, dist: 44 }, lit: 'integ', look: {}, scene: 'cia',
    fig: "読まれ、改ざんされ、閉め出される",
  },
  {
    kicker: '5.2', title: "保存中、転送中、使用中のデータ", sub: "データの状態が守り方を決める",
    body: `
      <p class="lede">組織は、収集・保存・処理・送信するデータの種類と、データの<b>状態</b>に応じてセキュリティ対策を行います。</p>
      <p><b>保存中のデータ</b>はドライブに保存されています。物理的なドライブを破壊や盗難から守り、盗まれてもすぐには読まれないようデータを暗号化します。</p>
      <p><b>転送中のデータ</b>はある機器から別の機器へ送られています。ケーブルなどの物理的な媒体では媒体を守り、傍受されてもすぐには読まれないようデータを暗号化します。</p>
      <p><b>使用中のデータ</b>はソフトウェアまたは人が処理しています。アクセス制御で、誰が、あるいは何が、どのようにデータを使えるか(閲覧か編集か)を制限します。データは<b>使うには暗号化が解かれている必要があります</b>。図でノートパソコンのところで南京錠が外れ、アクセス制御が引き継ぐのはそのためです。</p>`,
    cam: { target: [ST.states + 0.2, 0.8, 0], az: -4, el: 20, dist: 46 }, lit: 'transit', look: {}, scene: 'states',
    fig: "1つのファイルの3つの状態",
  },
  {
    kicker: '5.2', title: "規制対象のデータと管理的対策", sub: "PII、PHI、PCI、暗号ポリシーとWebアプリケーションポリシー",
    body: `
      <p class="lede">組織はデータを機密性で分類し、機密性が高いデータほど手厚く守ります。法律や規制によって、一部のデータは特定のルールに従って保存、送信、取り扱うことが求められます。</p>
      ${tbl(['kind', 'includes', 'rule'], [
        ["<b>PII</b>、個人を特定できる情報", "氏名、署名、電話番号、住所、生体データ、社会保障番号、生年月日、メールアドレス", "1974年プライバシー法、13歳未満の子どもについてはCOPPA(1998年)"],
        ["<b>PHI</b>、保護対象保健情報", "検査結果、治療記録、病院の記録、診察メモ、医療提供者への支払い記録", "HIPAA(1996年)"],
        ["<b>PCI</b>、決済カード情報", "氏名、口座番号、有効期限、住所、CVVコード", 'PCI-DSS']])}
      <p>図は、仮の1件のレコードの${M.FIELDS.length}個の項目を分類します。規制対象のデータを集める組織は、それらに<b>ラベルを付け</b>、保存・送信・取り扱いのルールを満たす方針を持ちます。</p>
      <p>ここでは2つの管理的対策が関わります。<b>暗号ポリシー</b>は許容される暗号化を定めるもので、用途ごとの承認済みアルゴリズム、最小または最大の鍵長、鍵の生成と保管の要件などが含まれます。<b>Webアプリケーションセキュリティポリシー</b>は、アプリケーションがいつセキュリティ評価を受けるか、リスクレベルに応じた脆弱性修正の期限、評価の進め方(特定のツールやフレームワーク)を定めます。</p>`,
    cam: { target: [ST.labels + 1.0, 2.2, 0], az: -4, el: 12, dist: 50 }, lit: 'recordbox', look: {}, scene: 'labels',
    fig: "1件のレコード、3種類の規制対象データ",
  },
  {
    kicker: '5.2', title: "アクセス制御モデル", sub: "RBAC、RuBAC、DAC、最小権限",
    body: `
      <p class="lede">アクセス制御は、どのユーザーやアプリケーション(<b>主体</b>)が、どのファイルやアプリケーション(<b>客体</b>)に、アクセス・変更・追加・削除(<b>操作</b>)できるかを強制します。アクセス制御モデルは、それをどう決めるかを定めます。</p>
      <p><b>ロールベースアクセス制御(RBAC)</b>は、すべての主体にロールを割り当て、どのロールがどの客体にどのアクセスを持つかを定義します。たとえば給与計算ソフトを使えるのは経理担当者だけ、というものです。</p>
      <p><b>ルールベースアクセス制御(RuBAC)</b>は、一連のルールを確認し、それに従ってアクセスを許可または拒否します。通常は他のモデルの上に重ねて使います。図(仮の例)では、経理担当者であっても、現地時間の${hours}以外は給与計算ソフトを閉じるルールがあります。</p>
      ${tbl(['time', 'subject', 'role', 'object', 'result'], M.REQS.map(reqRow))}
      <p><b>任意アクセス制御(DAC)</b>は、主体が自分の所有する客体に対する他の主体のアクセスを設定できるようにします。管理者(スーパーユーザー)はこれを上書きできます。CEDの例では、Bobがファイルを作り、Aliceには編集を、Frankには閲覧のみを許し、他の全員には拒否します。</p>
      <p>どのモデルでも<b>最小権限の原則</b>が当てはまります。各主体には、その機能を果たすのに必要なだけのアクセスを与え、それ以上は与えません。</p>`,
    cam: { target: [ST.models - 0.6, 1.4, 0], az: -4, el: 34, dist: 50 }, lit: 'rubac', look: {}, scene: 'models',
    fig: "ロールの確認、次にルール",
  },
  {
    kicker: '5.2', title: "強制アクセス制御", sub: "Bell-LaPadula:上へ書き、下から読む",
    body: `
      <p class="lede"><b>強制アクセス制御(MAC)</b>は、各主体のレベルが、自分より上、同じ、下のレベルの客体に対して何をしてよいかを厳格なルールで定めます。レベルは外部の管理者が割り当てます。</p>
      <p><b>Bell-LaPadulaモデル</b>は、政府や軍でよく使われるMACモデルです。2つの性質があります。</p>
      <p><b>単純セキュリティ特性</b>:主体は自分のレベルより上の客体を読めません。<b>*(スター)セキュリティ特性</b>:主体は自分のレベルより下の客体に書き込めません。まとめると<b>上へ書き、下から読む</b>(WURD)です。</p>
      <p>図の主体には${M.LEVELS[M.SUBJ]}までの権限があります。</p>
      ${tbl(['operation', 'result'], M.BLP_OPS.map(blpRow))}
      <p>下を読むぶんには、主体の権限より上の情報は漏れません。上へ書くぶんには、秘密が権限の低い主体に読まれる場所へコピーされることはありません。</p>`,
    cam: { target: [ST.blp + 0.4, 3.0, 0], az: -6, el: 8, dist: 40 }, lit: 'op', look: {}, scene: 'blp',
    fig: "下から読み、上へ書く",
  },
  {
    kicker: '5.2', title: "Linuxのパーミッション:ls -l と chmod", sub: "9ビット、3桁",
    body: `
      <p class="lede"><b>認可</b>とは、主体にリソースへの特定の種類のアクセスを与えることです。Linuxでは、各ファイルに3種類のアクセスがあり、順序はいつも同じです。<b>r</b>ead(内容を見る)、<b>w</b>rite(変更する)、e<b>x</b>ecute(プログラムとして実行する)。${c('-')}はその権限がないことを表します。読み取りと実行だけなら${c('r-x')}です。</p>
      <p>これらは3つの対象に対して、この順序で設定されます。ファイルの<b>所有者</b>、その<b>グループ</b>、そして<b>その他</b>のすべてのユーザーで、${c('rwxrwxrwx')}のようにスペースなしで書きます。${c("ls -l")}がそれを表示します。末尾の${c('+')}は、さらに別のパーミッションが設定されていることを意味し、${c('getfacl')}で確認できます。</p>
      <p>${c('chmod')}がそれを変更します。<b>数値方式</b>(${c("chmod ### filename")})では、各桁(所有者、グループ、その他)に、読み取りなら4、書き込みなら2、実行なら1を足し、0は何もなしです。つまり3は書き込みと実行、5は読み取りと実行、6は読み取りと書き込み、7は3つすべてです。</p>
      ${tbl(['command', "ls -l の表示", 'meaning'], numRows)}
      <p>図では、仮のファイル${c(M.PFILE.name)}でこれを実行します。変化したビットは赤く反転します。</p>`,
    cam: { target: [ST.perms, 2.8, 0], az: -4, el: 8, dist: 34 }, lit: 'bits9', look: { sym: 0 }, scene: 'perms',
    fig: "数字で指定するchmod",
  },
  {
    kicker: '5.2', title: "chmod、記号方式", sub: "パーミッションを1つずつ追加・削除する",
    body: `
      <p class="lede"><b>記号方式</b>は${c("chmod entity+permission filename")}です(削除するときは${c('-')})。</p>
      <p>対象:${c('u')}はユーザー(所有者)、${c('g')}はグループ、${c('o')}はその他、${c('a')}はすべて。パーミッション:${c('r')}、${c('w')}、${c('x')}。対象とパーミッションは1つのコマンドにまとめられます。${c("chmod ug+rx testfile")}は、所有者とグループに読み取りと実行を追加します。</p>
      <p>図では${c(M.PFILE.name)}を${c(M.rwx(M.SYM_START))}(${M.octal(M.SYM_START)})から始め、次を実行します。</p>
      ${tbl(['command', 'before', 'after', 'octal'], symRows)}
      <p>+は追加するだけ、−は削除するだけなので、すでに設定されている(またはすでに外れている)ビットはそのままです。</p>
      <p>最小権限の観点からのチェックです。${c(M.rwx(M.fromOctal('777')))}(777)は、システム上のすべてのユーザーがファイルを変更・実行できるようにしてしまい、ファイルに必要なことはほとんどありません。</p>`,
    cam: { target: [ST.perms, 2.8, 0], az: 4, el: 8, dist: 34 }, lit: 'term', look: { sym: 1 }, scene: 'perms',
    fig: "記号で指定するchmod",
  },
  {
    kicker: '5.3', title: "対称暗号とAES", sub: "1つの鍵で施錠も解錠もする",
    body: `
      <p class="lede">暗号の目的は情報を隠すことです。暗号化アルゴリズムは、情報である<b>平文</b>とあらかじめ決めた<b>鍵</b>を組み合わせて<b>暗号文</b>を作ります。復号はその逆です。</p>
      <p>可能な鍵の数が<b>鍵空間</b>です。これが大きいほど、攻撃者が偶然に正しい鍵を見つけるまでに時間がかかります。<b>対称</b>アルゴリズムは暗号化と復号に同じ鍵を使い、<b>非対称</b>アルゴリズムは2つの異なる鍵を使います。</p>
      <p><b>ブロック</b>暗号は固定サイズの塊を扱い、入力ブロックごとに出力ブロックを作ります。<b>ストリーム</b>暗号は入力を連続的に、1要素ずつ扱います。</p>
      <p>最も一般的な対称アルゴリズムは<b>AES(Advanced Encryption Standard)</b>で、Wi-Fi、Web閲覧、ディスク暗号化、プロセッサ上などで使われています。${M.AES.bits}ビット(${M.AES.block}バイト)のブロックで、鍵長は${list(M.AES.keys.map(String))}ビットのブロック暗号です。鍵が長いほど安全ですが遅くなります。図の${M.AES.len}バイトのメッセージ(仮の例)は${M.AES.blocks}ブロックを埋め、最後のブロックはパディングされます。</p>
      <p>暗号化は、コマンドラインでも、AES Cryptなどのソフトウェアでも、Webツールでもできます。OpenSSLでは(鍵は与えたパスワードから導出されます)次のようにします。</p>
      ${pre([M.OSSL_ENC, M.OSSL_DEC])}`,
    cam: { target: [ST.aes, 2.0, 0], az: -4, el: 10, dist: 46 }, lit: 'aeskey', look: {}, scene: 'aes',
    fig: "3つのブロック、1つの鍵",
  },
  {
    kicker: '5.4', title: "非対称暗号", sub: "公開鍵と秘密鍵",
    body: `
      <p class="lede">非対称暗号を使うと、<b>共有する秘密鍵をあらかじめ取り決めなくても</b>安全に通信できます。</p>
      <p>データを受け取る主体は、まず<b>鍵ペア</b>を生成します。同じ長さのバイナリ列を一緒に生成したもので、互いに数学的な逆の関係にあります。どちらの鍵でも暗号化できますが、復号できるのはペアのもう一方の鍵だけです。</p>
      <p>一方の鍵は<b>公開鍵</b>で、誰でも見て使えるように公開します。もう一方の<b>秘密鍵</b>は安全に保管しなければなりません。露出、共有、盗難、破損、侵害があった場合は、そのペアを削除して新しく生成します。安全性は秘密鍵にかかっています。</p>
      <p>情報を安全に送るには、送信者が<b>受信者の公開鍵</b>で暗号化します。対応する秘密鍵を持つ受信者だけが復号できます。図では盗聴者も公開鍵を持っていますが、役に立ちません。</p>
      <p>一般的な非対称アルゴリズムは<b>RSA</b>と<b>楕円曲線暗号(ECC)</b>で、デジタル署名やデジタル証明書などに使われます。OpenSSLでは、2048ビットのRSA鍵ペアを生成し、公開鍵を取り出し、それで暗号化し、秘密鍵で復号します。</p>
      ${pre(M.OSSL_RSA)}`,
    cam: { target: [ST.pair + 0.6, 1.8, 0.8], az: -4, el: 18, dist: 54 }, lit: 'privkey', look: {}, scene: 'pair',
    fig: "公開鍵でロックし、秘密鍵で開く",
  },
  {
    kicker: '5.4', title: "鍵長", sub: "1ビットごとに鍵空間は2倍になる",
    body: `
      <p class="lede">鍵が長いほど鍵空間は大きくなります。<i>n</i>ビットの鍵の鍵空間は2<sup><i>n</i></sup>です。</p>
      <p>ランダムに推測する攻撃者は、平均して2<sup><i>n</i></sup>/2 = 2<sup><i>n</i>−1</sup>回、つまり鍵空間の半分を試したところで鍵を見つけます。図では立方体1つが可能な鍵1つです。ビットが1つ増えるごとにブロックは2倍になり、探索(青)は途中の半分のところで正しい鍵(赤)に届きます。</p>
      ${tbl(["ビット数 <i>n</i>", "鍵の数 2<sup><i>n</i></sup>", "平均試行回数 2<sup><i>n</i>−1</sup>"], keyRows)}
      <p>AESでは、2<sup>${M.AES.keys[0]}</sup> ≈ ${M.sci(M.keyspace(M.AES.keys[0]))}、2<sup>${M.AES.keys[2]}</sup> ≈ ${M.sci(M.keyspace(M.AES.keys[2]))}です。</p>
      <p>鍵が長いほど安全ですが、暗号化と復号に時間がかかります。コンピュータは推測がどんどん速くなるので、推奨される鍵長は時々引き上げられます。</p>
      <p>鍵長を比べられるのは<b>同じアルゴリズムの中だけ</b>です。AESの256ビット鍵はAESの128ビット鍵より安全で、RSAの4096ビット鍵はRSAの2048ビット鍵より安全ですが、RSAの鍵とAESの鍵を長さで比べることはできません。</p>`,
    cam: { target: [ST.keys + 1.4, 2.6, 0], az: -8, el: 18, dist: 40 }, lit: 'space', look: {}, scene: 'keys',
    fig: "倍々に増える鍵空間",
  },
  {
    kicker: '5.5', title: "セキュア・バイ・デザインと入力のサニタイズ", sub: "セキュリティを組み込み、ユーザーの入力を洗い流す",
    body: `
      <p class="lede"><b>セキュア・バイ・デザイン</b>は、設計を含む製品開発のあらゆる段階にセキュリティを組み込むよう企業に求める取り組みです。セキュリティを単なる技術的機能ではなく、設計原則とします。</p>
      <p>3つの原則があります。企業は、顧客のセキュリティ上の要件を満たす製品を作り、<b>顧客のセキュリティ成果に責任を持つ</b>こと。セキュリティに関する情報や更新を素早く共有する、<b>徹底した透明性と説明責任を受け入れる</b>こと。セキュリティを最優先する姿勢で<b>組織の体制とリーダーシップを築く</b>ことです。</p>
      <p>これには<b>セキュア・バイ・デフォルト</b>も含まれます。セキュリティ機能が最初から有効になっていて、ユーザーが何も設定しなくてもソフトウェアや機器を安全に使えるということです。</p>
      <p>アプリケーションは入力を処理するとき、通常はシングルクォート、ダブルクォート、セミコロンといった特別な<b>制御文字</b>で囲みます。プログラムは入力を関数に通して、想定した条件を満たし、制御文字を含まないことを確認すべきです。関数は、悪意のある可能性のある文字を取り除いて入力を<b>サニタイズ</b>するか、ユーザーにエラーを返して別の入力を求めます。これでSQLインジェクション、XSS、ディレクトリトラバーサルを防げます。</p>
      ${tbl(['typed', "サニタイズ後", 'result'], M.SAN_IN.map((s, k) => [c(s), c(M.SAN_OUT[k]), k === 2 ? "テキストとして表示され、スクリプトは動かない" : rowsN(M.SAN_ROWS[k])]))}`,
    cam: { target: [ST.san - 0.6, 1.8, 0.4], az: -4, el: 14, dist: 44 }, lit: 'sanitizer', look: {}, scene: 'san',
    fig: "制御文字を除去",
  },
  {
    kicker: '5.6', title: "データへの攻撃の検知", sub: "アカウンティング、ハニーポット、DLP",
    body: `
      <p class="lede">デバイスは、いつ誰がデータにアクセスしたかを追跡して記録します。ユーザーの活動を記録して監視することが<b>アカウンティング</b>です。</p>
      <p>こうしたログを分析すると、データにアクセス、コピー、移動、削除しようとする攻撃者が見つかることがあります。不審な活動とは、ふだんアクセスされないファイルへのアクセス、ユーザーの通常のパターン(時間帯、場所、デバイスの種類)から外れたファイルへのアクセス、機密ファイルを削除またはコピーしようとする試みなどです。図の仮のログでは次のようになっています。</p>
      ${pre(M.ACCESS.map(M.accessLine), { r: M.ACCESS.map((r, i) => (r[0] >= '20' ? i : -1)).filter(i => i >= 0) })}
      <p><b>ハニーポット</b>は、価値がありそうに見える(カード番号、PII、パスワードなど)のに、偽のデータが入っているファイルです。これを開く正当な理由はないので、アクセスがあれば悪意ある活動の指標となり、警告が出ます。ここでは${M.ALERT_AT + 1}行目、${c(M.HONEY)}です。</p>
      <p>検知的対策の選択では、<b>コスト</b>(ハニーポットやハッシュの確認は安価で、サードパーティの<b>データ損失防止(DLP)</b>サービスは組織全体のデータのアクセス、使用、送信を監視し、強力ですがコストは高くなります)、データの<b>機密性や重要度</b>(狙われやすいものほど、より注意深い監視が必要です)、そして<b>分類</b>(個人、教育、医療、金融のデータには法的な監視要件が課されることが多い)を比較検討します。</p>
      <p>タイミングも重要です。DLPツール、ハニーポット、リアルタイムの自動ログ分析は、攻撃が起きている<b>最中に</b>警告を出します。ログ分析が追いつくには自動化が必要です。事後のログ分析やハッシュの確認は、攻撃が起きた<b>後で</b>見つけます。どれも見逃す可能性があります。ハッシュは改ざんされたデータしか検知できず、そのまま閲覧または盗まれたデータは検知できません。ハニーポットは、それに触れない攻撃者を見逃します。</p>`,
    cam: { target: [ST.honey - 0.8, 2.2, 0], az: -4, el: 10, dist: 54 }, lit: 'honeyfile', look: {}, scene: 'honey',
    fig: "真夜中に開かれたハニーポット",
  },
  {
    kicker: '5.6', title: "ファイルのハッシュの検証", sub: "ダイジェストが変われば、ファイルが変わった",
    body: `
      <p class="lede">暗号学的ハッシュ関数は<b>再現できます</b>。同じ入力からは必ず同じ出力が得られます。そのため、ファイルをハッシュしてダイジェストを記録し、後でもう一度ハッシュできます。2つのダイジェストが違えば、その間にファイルが改ざんされたということです。</p>
      <p>図では、仮の${c(M.HFILE.name)}に「${esc(M.HFILE.before)}」と書かれています。そのSHA-256ダイジェストを記録します。</p>
      ${pre([M.H_BEFORE.slice(0, 32), M.H_BEFORE.slice(32)], { b: [0, 1] })}
      <p>誰かが1文字を変え、$1,200を$9,200にします。もう一度ハッシュすると次のようになります。</p>
      ${pre([M.H_AFTER.slice(0, 32), M.H_AFTER.slice(32)], { r: [0, 1] })}
      <p>16進数の64桁のうち、同じ位置で一致するのは${M.H_SAME}桁だけです。ファイルは改ざんされています。</p>
      <p>ハッシュは、コマンドライン、Webサイト、専用のソフトウェアで計算できます。</p>
      ${tbl(['shell', 'command'], M.HASH_CMDS.map(([sh, cmd]) => [sh, c(cmd)]))}`,
    cam: { target: [ST.hash + 0.4, 2.4, 0], az: -4, el: 8, dist: 46 }, lit: 'digests', look: {}, scene: 'hash',
    fig: "1文字変えると、ダイジェストが変わる",
  },
  {
    kicker: '5.6', title: "Webサーバーのログを読む", sub: "アプリケーション攻撃はそれぞれ痕跡を残す",
    body: `
      <p class="lede">アプリケーション攻撃は、ユーザー入力に関するアプリケーションログやサーバーログを確認すれば見つかります。図のログ(仮の例、${M.LOG.length}件のリクエスト)には、それぞれ1件ずつ含まれています。</p>
      ${pre(M.LOG.map(M.logLine), { r: M.LOG_TAGS.map((t, i) => (t ? i : -1)).filter(i => i >= 0) })}
      ${tbl(['attack', 'indicator', 'line'], M.INDICATORS.slice().reverse().map(([nm, , what]) => [nm, esc(what), flagged.filter(f => f[1] === nm).map(f => f[0]).join(', ')]))}
      <p><b>SQLインジェクション</b>:シングルクォートまたはダブルクォート、${c("OR 1=1")}のようなブール条件、ダブルダッシュ${c('--')}(SQLのコメント)、またはWHERE、IN、FROMのような(大文字の)SQL制御語。</p>
      <p><b>XSS</b>:ユーザー入力の中の不審なタグ、特に${c('<script>…</script>')}。</p>
      <p><b>ディレクトリトラバーサル</b>:パスに${c('../')}の並びを含むGETリクエスト。</p>
      <p><b>バッファオーバーフロー</b>:URL、Cookie、クエリ文字列、またはリクエスト全体の長い文字列。ここでは${n0(M.LONG)}バイトのユーザー名が、${M.URL_MAX}バイト(仮の上限)より長いため検出されています。</p>`,
    cam: { target: [ST.logs - 1.4, 2.4, 0], az: -2, el: 4, dist: 44 }, lit: 'weblog', look: {}, scene: 'logs',
    fig: "アクセスログを攻撃ごとに見る",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  form: { text: "自由入力欄:ユーザーはどんな文字でも入力できる。検証がなければ、そのすべてがクエリに届く。", facts: s => [['typed', esc(M.sqliAt(at(s, 'sqli')).input)]] },
  query: { text: "アプリケーションが組み立てるクエリ:入力が2つの引用符の間に貼り付けられる。", facts: s => [['query', c(M.query(M.sqliAt(at(s, 'sqli')).input))]] },
  users: { text: `usersテーブル(${M.USERS.length}行の仮のデータ)。返された行が前に出る。`, facts: s => { const q = M.sqliAt(at(s, 'sqli')); return [['returned', `${q.rows.length} of ${M.USERS.length}`]]; } },
  drive6: { text: "暗号化されていないファイルのドライブ:ドライブに到達できる人は誰でも読める。", facts: () => M.FILES.map(([o, f]) => [o, f]) },
  acct: { text: "乗っ取られたアカウント。その権限が、攻撃者が到達できる範囲を決める。", facts: s => { const f = M.filesAt(at(s, 'files')); return [['privileges', f.admin ? 'administrative' : 'standard'], ["到達できるファイル", M.reach(f.admin).filter(Boolean).length]]; } },
  site5: { text: "Webサイト。コメント掲示板は、投稿されたものを検証せずに受け入れる。", facts: s => [["格納されたスクリプト", M.xssAt(at(s, 'xss')).stored ? 'yes' : 'no']] },
  adv5: { text: "攻撃者がスクリプトを作り込み、リンクや格納されたコメントを通じて被害者に届ける。", facts: () => [['script', c(M.XSS.script)]] },
  visitors: { text: "訪問者のブラウザ。スクリプトはここで動き、ブラウザが保存しているものにアクセスする。", facts: s => { const x = M.xssAt(at(s, 'xss')); return [['kind', x.stored ? "格納型(タイプII)" : "反射型(タイプI)"], ["スクリプトを実行した", x.run.filter(r => r > 0.5).length]]; } },
  buffer: { text: `バッファ:${M.BUF.size}バイト、固定サイズ。`, facts: s => [['written', `${M.BUF.size}バイト中${Math.min(M.bufAt(at(s, 'buf')).shown.length, M.BUF.size)}バイト`]] },
  adjacent: { text: "バッファのすぐ後ろのメモリで、プログラムが頼りにする他のデータが入っている。オーバーフローするとこれを上書きする。", facts: s => [['overwritten', `${Math.max(0, M.bufAt(at(s, 'buf')).shown.length - M.BUF.size)} bytes`]] },
  bufin: { text: "入力。境界チェックは、書き込む前に入力の長さをバッファの長さと比べる。", facts: s => { const b = M.bufAt(at(s, 'buf')); return [['length', b.input.length], ['buffer', M.BUF.size]]; } },
  tree: { text: "サーバーのファイルシステム。ルートから始まる。", facts: () => [['images', c(M.BASE)], ['target', c(M.WALK_BAD.at(-1))]] },
  webroot: { text: "Webルート:サイトが公開すべきファイルシステムの唯一の部分。", facts: () => [["Webルート", c(M.BASE.split('/').slice(0, 3).join('/'))]] },
  req: { text: "要求されたパスを1セグメントずつたどる。.. はそれぞれ1つ上のディレクトリへ上る。", facts: s => { const v = M.travAt(at(s, 'trav')); return [['request', c(v.bad ? M.REQ_BAD : M.REQ_OK)], ["解決先", c(v.path.at(-1))]]; } },
  conf: { text: "機密性の喪失:ファイルが権限のない人に読まれる。", facts: () => [['file', M.CIA[0][2]]] },
  integ: { text: "完全性の喪失:ファイルが本来の状態から改ざんされる。", facts: () => [['file', M.CIA[1][2]]] },
  avail: { text: "可用性の喪失:ファイルが破壊または暗号化され、他の人が使えなくなる。", facts: () => [['file', M.CIA[2][2]]] },
  rest: { text: "保存中のデータ:ドライブに保存されている。ドライブを守り、データを暗号化する。", facts: () => [["守る手段", M.STATES[0][2]]] },
  transit: { text: "転送中のデータ:ある機器から別の機器へ送られている。媒体を守り、データを暗号化する。", facts: () => [["守る手段", M.STATES[1][2]]] },
  use: { text: "使用中のデータ:ソフトウェアまたは人が処理している。暗号化を解く必要があるので、アクセス制御で守る。", facts: () => [["守る手段", M.STATES[2][2]]] },
  data: { text: "それぞれの状態にある同じデータ。南京錠がその暗号化。", facts: s => { const d = M.statesAt(at(s, 'states')); return [['state', d.open > 0.5 ? "使用中" : d.go2 > 0.01 ? "転送中" : "静止"]]; } },
  recordbox: { text: "仮の顧客レコード1件。", facts: () => M.FIELDS.map(([f, k]) => [f, k]) },
  binPII: { text: "個人を特定できる情報:誰かを識別するデータ。", facts: () => [['rule', M.LAWS.PII[1]]] },
  binPHI: { text: "保護対象保健情報:健康、治療、医療費の支払いに関する情報。", facts: () => [['rule', M.LAWS.PHI[1]]] },
  binPCI: { text: "決済カード情報:カード決済の処理に必要なもの。", facts: () => [['rule', M.LAWS.PCI[1]]] },
  people: { text: "主体。それぞれに1つのロールが割り当てられている(仮の例)。", facts: () => M.PEOPLE.map(([n, r]) => [n, r]) },
  rbac: { text: "ロールの確認:経理担当者は給与計算ソフトを、技術者は設計ファイルを使える。", facts: () => M.OBJECTS.map(([o, r]) => [o, `${r}s`]) },
  rubac: { text: `上に重ねたルール:ロールにかかわらず、現地時間の${hours}以外は給与計算にアクセスできない。`, facts: s => { const h = M.modelsAt(at(s, 'models')).h; return [["現地時間", M.clock(h)], ['rule', M.inHours(h) ? 'open' : 'closed']]; } },
  objs: { text: "保護される客体。", facts: () => M.OBJECTS.map(([o, r]) => [o, `role: ${r}`]) },
  levels: { text: "分類レベル。管理者が割り当てる、未分類から最高機密まで。", facts: () => M.LEVELS.map((l, i) => [i + 1, l]) },
  subject: { text: `主体。${M.LEVELS[M.SUBJ]}までの権限がある。`, facts: () => [["読める", M.LEVELS.filter((l, i) => M.blp('read', M.SUBJ, i)).join(', ')], ["書ける", M.LEVELS.filter((l, i) => M.blp('write', M.SUBJ, i)).join(', ')]] },
  op: { text: "操作は一度に1つ:情報が主体へ下りてくる(読み取り)か、主体から上へ送られる(書き込み)。", facts: s => { const b = M.blpAt(at(s, 'blp')); return [['operation', `${b.op[0]} ${M.LEVELS[b.op[1]]}`], ['result', b.ok ? 'allowed' : 'refused']]; } },
  bits9: { text: "9つのパーミッションビット:所有者、グループ、その他それぞれのr w x。各グループが8進数の1桁になる(4 + 2 + 1)。", facts: s => { const p = M.permsAt(at(s, 'perms'), false); return [['permissions', c(M.rwx(p.mode))], ['octal', M.octal(p.mode)]]; } },
  term: { text: "ターミナル:chmodコマンドと、結果を表示するls -l。", facts: s => { const p = M.permsAt(at(s, 'perms'), true); return [['command', c(p.cmd)], ["ls -l", c(M.rwx(p.mode))]]; } },
  plain: { text: `平文は${M.AES.len}バイトで、${M.AES.block}バイトのブロックに分かれる。最後のブロックはパディングされる。`, facts: () => M.AES.chunks.map((ch, i) => [`block ${i + 1}`, esc(ch)]) },
  aesenc: { text: "AES暗号化:平文ブロックと鍵が入り、暗号文ブロックが出る。", facts: () => [['block', `${M.AES.bits} bits`], ['command', c(M.OSSL_ENC)]] },
  aesdec: { text: "同じ鍵でAES復号をすると、平文が戻る。", facts: () => [['command', c(M.OSSL_DEC)]] },
  aeskey: { text: "両方の機械が使う1つの鍵:対称暗号。", facts: () => [["鍵長", M.AES.keys.join(', ') + ' bits']] },
  sender: { text: "送信者は受信者の公開鍵で暗号化する。", facts: () => [['uses', "受信者の公開鍵"]] },
  receiver: { text: "受信者が鍵ペアを生成し、公開鍵を公開して、秘密鍵を保管する。", facts: () => [['command', c(M.OSSL_RSA[0])]] },
  eve: { text: "盗聴者も公開鍵を持てる。しかし、自分が暗号化したものでさえ復号できない。", facts: () => [["復号できる", 'no']] },
  pubkey: { text: "公開鍵:誰でも暗号化に使えるよう公開される。", facts: () => [['shared', "全員が持つ"]] },
  privkey: { text: "秘密鍵:安全に保管される。露出した場合は、ペアを削除して新しく生成する。", facts: () => [['shared', "誰も持たない"]] },
  msg5: { text: "メッセージ:公開鍵でロックされると暗号文になる。", facts: s => [['state', M.pairAt(at(s, 'pair')).open > 0.5 ? 'decrypted' : M.pairAt(at(s, 'pair')).lock > 0.5 ? 'encrypted' : 'plaintext']] },
  space: { text: "鍵空間:可能な鍵1つにつき立方体1つ。青い立方体は試行済みで、赤いものが鍵。", facts: s => { const n = M.keysAt(at(s, 'keys')).n; return [['bits', n], ['keys', M.keyspace(n)], ["平均試行回数", M.avgGuess(n)]]; } },
  sanin: { text: "入力されたままの入力。制御文字は赤。", facts: s => [['input', c(M.SAN_IN[M.sanAt(at(s, 'san')).k])]] },
  sanitizer: { text: "検証関数:入力が使われる前に、悪意のある可能性のある文字を取り除く。", facts: () => [['removes', [...M.CONTROL, ...M.TAGS].map(c).join(' ')]] },
  sanout: { text: "アプリケーションが実際に使うもの。", facts: s => { const k = M.sanAt(at(s, 'san')).k; return [['output', c(M.SAN_OUT[k])]]; } },
  acclog: { text: "ファイル共有のアクセスログ:アカウンティング。赤い行は通常のパターンから外れている。", facts: () => M.ACCESS.map(r => [r[0], `${r[1]} ${r[2]} ${r[3]}`]) },
  share: { text: "ファイル共有(仮の例)。", facts: () => [['files', M.SHARE.length]] },
  honeyfile: { text: "ハニーポット:価値がありそうに見えるが、データは偽物なので、誰にも開く理由がない。", facts: s => [['alert', M.honeyAt(at(s, 'honey')).alarm > 0.5 ? `${M.ACCESS[M.ALERT_AT][1]}が開いた` : "まだなし"]] },
  hfile: { text: "確認されるファイル。", facts: () => [['before', esc(M.HFILE.before)], ['after', esc(M.HFILE.after)]] },
  hasher5: { text: "SHA-256は再現できるので、変更のないファイルは必ず記録済みのダイジェストになる。", facts: () => [['digest', "256ビット、16進数64桁"]] },
  digests: { text: "記録したダイジェストと新しいダイジェスト。赤い桁が違う部分。", facts: () => [['recorded', c(M.H_BEFORE.slice(0, 16) + '…')], ['now', c(M.H_AFTER.slice(0, 16) + '…')], ["一致した桁", `64 のうち ${M.H_SAME}`]] },
  weblog: { text: "Webサーバーのアクセスログ(仮の例)。攻撃の指標がある行は赤くなる。", facts: () => flagged.map(([n, t]) => [`line ${n}`, t]) },
  scanner: { text: "チェック:各行を、攻撃ごとの指標で調べる。", facts: () => M.INDICATORS.map(([nm, , w]) => [nm, esc(w)]) },
};
