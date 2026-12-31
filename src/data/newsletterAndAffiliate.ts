export interface BookItem {
  id: string;
  title: string;
  author: string;
  publisher: string;
  category: 'ビルド自動化' | 'テスト駆動開発' | 'コンテナ・CI/CD' | 'Python自動化';
  tag: string;
  description: string;
  recommendPoint: string;
  isbnOrKeyword: string;
  priceHint?: string;
  icon: string;
}

export interface ServiceAffiliateItem {
  id: string;
  name: string;
  category: 'course' | 'career' | 'qual' | 'infra' | 'shopping';
  badge: string;
  description: string;
  priceNote?: string;
  linkUrl: string;
  trackingPixelUrl?: string;
  officialAnchorText?: string;
  a8ProgramId?: string;
  icon: string;
  recommendPoint: string;
}

export const AMAZON_ASSOCIATE_TAG = 'shirokumatech00-22';

export const A8_RAKUTEN_BASE_URL =
  'https://rpx.a8.net/svt/ejp?a8mat=4BABTG+1RPEIA+2HOM+6GRMR&rakuten=y&a8ejpredirect=http%3A%2F%2Fhb.afl.rakuten.co.jp%2Fhgc%2F0ea62065.34400275.0ea62066.204f04c0%2Fa26082247997_4BABTG_1RPEIA_2HOM_6GRMR%3Fpc%3D';

export const A8_RAKUTEN_TOP_URL =
  'https://rpx.a8.net/svt/ejp?a8mat=4BABTG+1RPEIA+2HOM+6GRMR&rakuten=y&a8ejpredirect=http%3A%2F%2Fhb.afl.rakuten.co.jp%2Fhgc%2F0ea62065.34400275.0ea62066.204f04c0%2Fa26082247997_4BABTG_1RPEIA_2HOM_6GRMR%3Fpc%3Dhttp%253A%252F%252Fwww.rakuten.co.jp%252F%26m%3Dhttp%253A%252F%252Fm.rakuten.co.jp%252F';

export const A8_RAKUTEN_TOP_PIXEL =
  'https://www18.a8.net/0.gif?a8mat=4BABTG+1RPEIA+2HOM+6GRMR';

export const DMM_BOOKS_BASE =
  'https://px.a8.net/svt/ejp?a8mat=4BIV7T+3LSINM+6HW+3YVLR6&a8ejpredirect=';

export const DMM_BOOKS_PIXEL =
  'https://www10.a8.net/0.gif?a8mat=4BIV7T+3LSINM+6HW+3YVLR6';

const AMAZON_BOOK_DP_MAP: Record<string, string> = {
  'テスト駆動': '4798177458',
};

export const getAmazonSearchUrl = (keyword: string): string => {
  for (const [needle, asin] of Object.entries(AMAZON_BOOK_DP_MAP)) {
    if (keyword.includes(needle)) {
      return `https://www.amazon.co.jp/dp/${asin}?tag=${AMAZON_ASSOCIATE_TAG}`;
    }
  }
  return `https://www.amazon.co.jp/s?k=${encodeURIComponent(keyword)}&tag=${AMAZON_ASSOCIATE_TAG}`;
};

export const getRakutenSearchUrl = (keyword: string): string => {
  const rawTargetUrl = `https://search.rakuten.co.jp/search/mall/${encodeURIComponent(keyword)}/`;
  return `${A8_RAKUTEN_BASE_URL}${encodeURIComponent(rawTargetUrl)}`;
};

export const getDmmBooksSearchUrl = (keyword: string): string => {
  return `${DMM_BOOKS_BASE}${encodeURIComponent(`https://book.dmm.com/search/?searchstr=${keyword}`)}`;
};

export const AUTO_RECOMMENDED_PRODUCTS: BookItem[] = [
  {
    id: 'book-cmake-jissen',
    title: '実践 CMake ― 高速・堅牢なC++クロスビルド環境の構築',
    author: '専門コミュニティ 著',
    publisher: '技術評論社',
    category: 'ビルド自動化',
    tag: 'Makefileの苦痛から解放される現代標準',
    icon: '',
    isbnOrKeyword: '実践 CMake プログラミング',
    priceHint: '定価 ¥3,500 前後',
    description:
      'モダンCMakeのターゲット指向設計（target_link_libraries）、外部依存ライブラリの自動取得（FetchContent）、ctestによる単体テスト自動化を体系化。',
    recommendPoint: 'シロクマ先生おすすめ！手作業のMakefile保守に悩む全C++開発者にぜひ読んでほしい一冊だよ。'
  },
  {
    id: 'book-docker-cicd',
    title: '入門 Docker & GitHub Actions CI/CD実践ガイド',
    author: 'IT専門著者群',
    publisher: 'インプレス',
    category: 'コンテナ・CI/CD',
    tag: '「手動テスト」を完全自動化するインフラ論',
    icon: '',
    isbnOrKeyword: 'Docker GitHub Actions CI CD 入門',
    priceHint: '定価 ¥3,200 前後',
    description:
      'コンテナ環境での再現性あるC++ビルドと、GitHub ActionsによるPRごとの自動コンパイル・静的解析・テストランナー実行をわかりやすく解説。',
    recommendPoint: 'ペンギン生徒も愛読！コミットするだけで自動テストとリリース成果物が出来上がる快感を体感できるっす！'
  },
  {
    id: 'book-python-test-automation',
    title: 'テスト駆動Python 第2版 ― pytestによる高品質自動化',
    author: 'Brian Okken 著',
    publisher: 'IT技術専門書',
    category: 'テスト駆動開発',
    tag: '組込みログ解析・E2Eテストに最適',
    icon: '',
    isbnOrKeyword: 'テスト駆動Python 第2版 Brian Okken',
    priceHint: '定番解説書（Amazon・楽天）',
    description:
      'フィクスチャ、パラメータ化テスト、プラグイン活用など、Pythonのpytestを用いた実機シリアル通信テストやログ検証自動化の王道を網羅。',
    recommendPoint: 'C++コードのブラックボックステストをPythonで自動化すると、品質検証速度が一気に10倍へ跳ね上がるよ。'
  }
];

export const NEWSLETTER_SAMPLES = [
  {
    day: 'Day 01',
    previewSubject: '【開発自動化即答ドリル Day01】CMakeのモダン設計（ターゲット指向 target_include_directories）',
    sender: 'シロクマ先生（シロクマTech 自動化開発室）<newsletter@shirokuma-tech.jp>',
    paragraphs: [
      'おはようございます、シロクマ先生です！',
      '現代のCMakeではグローバルな include_directories() はアンチパターンです。',
      'ターゲットごとに依存関係をスコープ付きで伝搬させる【target_include_directories(Target PRIVATE/PUBLIC/INTERFACE ...)】を使用します。',
      'PUBLICを指定することで、そのライブラリをリンクする他のターゲットに対しても自動的にインクルードパスが継承されます。'
    ],
    quizQuestion: 'Q: CMakeでターゲット自身とリンク先双方にインクルードパスを波及させる修飾子は？',
    quizAnswer: 'A: PUBLIC（自身のビルドとリンク先クライアント双方へ伝搬）'
  },
  {
    day: 'Day 02',
    previewSubject: '【開発自動化即答ドリル Day02】ctestとCTestConfigによる自動テストスイート化',
    sender: 'シロクマ先生（シロクマTech 自動化開発室）<newsletter@shirokuma-tech.jp>',
    paragraphs: [
      'おはようございます！今朝のテーマは「CMake標準のテストフレームワーク ctest」です。',
      'CMakeLists.txtに enable_testing() と add_test() を記述するだけで、ビルド後の【ctest --output-on-failure】による一括テスト実行が可能になります。',
      'GoogleTestやCatch2と連携し、失敗したテストケースの詳細ログだけをCI上で即座に確認できます。'
    ],
    quizQuestion: 'Q: ctest実行時にテスト失敗時の標準出力・標準エラーだけを表示するオプションは？',
    quizAnswer: 'A: --output-on-failure'
  },
  {
    day: 'Day 03',
    previewSubject: '【開発自動化即答ドリル Day03】Dockerマルチステージビルドによる最小ランタイムコンテナ',
    sender: 'シロクマ先生（シロクマTech 自動化開発室）<newsletter@shirokuma-tech.jp>',
    paragraphs: [
      'おはようございます！本日はコンテナ運用の重要技術「マルチステージビルド」です。',
      'GCCやCMakeなどの巨大なビルド環境ステージと、実行用ステージをDockerfile内で分離します。',
      '【COPY --from=builder】により生成バイナリと必要共有ライブラリだけを軽量イメージ（alpineやdistroless）に転送することで、イメージサイズを数GBから数十MBへ劇的に削減できます。'
    ],
    quizQuestion: 'Q: ビルドステージでコンパイルした成果物のみを次のステージへコピーするDockerfile命令は？',
    quizAnswer: 'A: COPY --from=builder /path/to/binary /destination'
  }
];

export const AFFILIATE_ITEMS: ServiceAffiliateItem[] = [
  {
    id: 'a8-xserver-vps',
    name: 'XServer VPS（CI/CD・Docker検証サーバ）',
    category: 'infra',
    badge: 'Linux実機・自動化基盤',
    description: 'Docker・GitHub Actions Runner・systemd常駐・CMakeビルド環境を本番同等のVPSで実構築。',
    priceNote: '[PR] 検証・CI基盤向け',
    linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BIV7T+3F8R02+CO4+25FF82',
    trackingPixelUrl: 'https://www17.a8.net/0.gif?a8mat=4BIV7T+3F8R02+CO4+25FF82',
    officialAnchorText: 'VPSでいろいろ試すなら『XServer VPS』',
    a8ProgramId: 's00000001642013',
    icon: 'VPS',
    recommendPoint: 'テスト自動化パイプラインやセルフホストCIを常時動かすなら高速SSD搭載VPSが一番手っ取り早いよ！'
  },
  {
    id: 'a8-sakura-vps',
    name: 'さくらのVPS（Linuxテスト・SSH実機検証）',
    category: 'infra',
    badge: '2週間無料お試し',
    description: '2週間無料お試しとSSDプラン月額698円〜で、Docker/GoogleTest用のLinuxサーバを手軽に構築できます。',
    priceNote: '[PR] 2週間無料お試し',
    linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BIV7T+3FU6LU+D8Y+C0QPE',
    trackingPixelUrl: 'https://www19.a8.net/0.gif?a8mat=4BIV7T+3FU6LU+D8Y+C0QPE',
    officialAnchorText: '選べるプランとOS！さくらのVPS',
    a8ProgramId: 's00000001717002',
    icon: '',
    recommendPoint: 'OSを複数試しながらCI環境や自動テストスクリプトを回したい方にもコスパ抜群だよ！'
  },
  {
    id: 'a8-pc-wrap',
    name: 'PC WRAP（保証付きテスト専用・ビルドPC）',
    category: 'infra',
    badge: 'ビルド専用サブ機',
    description: '長期保証付きで常時400種4,000台の中古PCを販売。クリーンなテスト実行環境やLinuxサブ機に最適。',
    priceNote: '[PR] 長期保証付き',
    linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BIV7T+3U4L4I+4U56+5YRHE',
    trackingPixelUrl: 'https://www17.a8.net/0.gif?a8mat=4BIV7T+3U4L4I+4U56+5YRHE',
    officialAnchorText: '長期保証付きで常時400種4000台の中古PCを販売【PC WRAP】',
    a8ProgramId: 's00000022569001',
    icon: '',
    recommendPoint: 'メイン機を汚さずビルド・テスト実験を繰り返せる検証用サブ機はエンジニアの強い味方だよ！'
  },
  {
    id: 'a8-onamae',
    name: 'お名前.com（独自ドメイン・TLS検証）',
    category: 'infra',
    badge: '検証ドメイン取得',
    description: 'Webhook公開やステージング環境・個人技術ポートフォリオの独自ドメイン取得を低コストで実現。',
    priceNote: '[PR] ドメイン取得',
    linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BABTG+1SAU42+50+2HHG82',
    trackingPixelUrl: 'https://www16.a8.net/0.gif?a8mat=4BABTG+1SAU42+50+2HHG82',
    officialAnchorText: 'ドメイン取るならお名前.com',
    a8ProgramId: 's00000000018015',
    icon: 'DOMAIN',
    recommendPoint: 'CI/CDの自動デプロイ先としてLet’s Encrypt＋独自ドメインを1本持っておくと実務構成がそのまま学べるよ！'
  },
  {
    id: 'a8-audible',
    name: 'Amazon Audible（30日間無料体験）',
    category: 'qual',
    badge: '耳学習・設計書インプット',
    description: 'テスト設計・リファクタリング・アジャイル開発の良書を通勤・移動時間に耳からインプット。',
    priceNote: '[PR] 30日間無料体験',
    linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BGAV1+584ZXU+5TB0+5Z6WY',
    trackingPixelUrl: 'https://www12.a8.net/0.gif?a8mat=4BGAV1+584ZXU+5TB0+5Z6WY',
    officialAnchorText: 'Audibleプレミアムプラン 30日間無料体験',
    a8ProgramId: 's00000027126001',
    icon: '',
    recommendPoint: '手を動かさない通勤時間も設計原則やキャリア書籍のインプットに充てられる安心の体験プランだよ！'
  },
  {
    id: 'a8-career-company',
    name: 'キャリアカンパニー（IT・QA・開発転職支援）',
    category: 'career',
    badge: 'IT業界特化・伴走型',
    description: '未経験〜経験浅めからのITエンジニア・QA・テスト自動化キャリアを伴走コンサルが丁寧支援。',
    priceNote: '[PR] 無料キャリア相談',
    linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BGNCK+H9LBM+5UK0+5YJRM',
    trackingPixelUrl: 'https://www12.a8.net/0.gif?a8mat=4BGNCK+H9LBM+5UK0+5YJRM',
    officialAnchorText: 'IT業界特化！未経験に徹底的に寄り添う伴走型転職支援サービス【キャリアカンパニー】',
    a8ProgramId: 's00000027288001',
    icon: '',
    recommendPoint: '単体テスト・GoogleTest・CI/CDを理解している人材は開発/QAどちらでも重宝されるよ！'
  },
  {
    id: 'a8-techgo',
    name: 'TECH GO（ハイクラスエンジニア転職）',
    category: 'career',
    badge: '自動化・SRE・年収UP',
    description: 'テスト自動化・DevOps・C++開発経験を高く評価するハイクラスエンジニア求人とスカウト支援。',
    priceNote: '[PR] 完全無料',
    linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BACLI+D8W8C2+5B0Y+I0D1U',
    trackingPixelUrl: 'https://www15.a8.net/0.gif?a8mat=4BACLI+D8W8C2+5B0Y+I0D1U',
    officialAnchorText: 'TechGO（テックゴー）ハイクラスに届くエンジニア転職',
    a8ProgramId: 's00000024757003',
    icon: '',
    recommendPoint: '品質保証と自動ビルドの設計力はテック企業での評価が非常に高い領域なんだ！'
  },
  {
    id: 'a8-rakuten-auto',
    name: '楽天市場 自動化ツール・PC周辺機器・技術書',
    category: 'shopping',
    badge: 'ポイント還元',
    description: 'CI/CD・Docker・CMake専門書や高速SSD・ハブ・デュアルモニターをお得に購入。',
    priceNote: '楽天お買い物マラソン・ポイント最大利用',
    linkUrl: A8_RAKUTEN_TOP_URL,
    trackingPixelUrl: A8_RAKUTEN_TOP_PIXEL,
    icon: '',
    recommendPoint: 'ビルド時間を短縮する大容量メモリや超高速NVMe SSDも楽天ポイントでお得に揃えられるよ！'
  }
];
