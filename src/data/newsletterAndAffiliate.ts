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
  category: 'course' | 'career' | 'qual' | 'travel' | 'shopping';
  badge: string;
  description: string;
  priceNote?: string;
  linkUrl: string;
  trackingPixelUrl?: string;
  icon: string;
  recommendPoint: string;
}

export const AMAZON_ASSOCIATE_TAG = 'shirokumatech00-22';

export const A8_RAKUTEN_BASE_URL =
  'https://rpx.a8.net/svt/ejp?a8mat=4BABTG+1RPEIA+2HOM+6GRMR&rakuten=y&a8ejpredirect=http%3A%2F%2Fhb.afl.rakuten.co.jp%2Fhgc%2F0ea62065.34400275.0ea62066.204f04c0%2Fa26082247997_4BABTG_1RPEIA_2HOM_6GRMR%3Fpc%3D';

export const A8_RAKUTEN_TOP_URL =
  'https://rpx.a8.net/svt/ejp?a8mat=4BABTG+1RPEIA+2HOM+6DZBN&rakuten=y&a8ejpredirect=http%3A%2F%2Fhb.afl.rakuten.co.jp%2Fhgc%2F0ea62065.34400275.0ea62066.204f04c0%2Fa26082247997_4BABTG_1RPEIA_2HOM_6DZBN%3Fpc%3Dhttp%253A%252F%252Fwww.rakuten.co.jp%252F%26m%3Dhttp%253A%252F%252Fm.rakuten.co.jp%252F';

export const A8_RAKUTEN_TOP_PIXEL =
  'https://www18.a8.net/0.gif?a8mat=4BABTG+1RPEIA+2HOM+6DZBN';

export const getAmazonSearchUrl = (keyword: string): string => {
  return `https://www.amazon.co.jp/s?k=${encodeURIComponent(keyword)}&tag=${AMAZON_ASSOCIATE_TAG}`;
};

export const getRakutenSearchUrl = (keyword: string): string => {
  const rawTargetUrl = `https://search.rakuten.co.jp/search/mall/${encodeURIComponent(keyword)}/`;
  return `${A8_RAKUTEN_BASE_URL}${encodeURIComponent(rawTargetUrl)}`;
};

export const AUTO_RECOMMENDED_PRODUCTS: BookItem[] = [
  {
    id: 'book-cmake-jissen',
    title: '実践 CMake ― 高速・堅牢なC++クロスビルド環境の構築',
    author: '専門コミュニティ 著',
    publisher: '技術評論社',
    category: 'ビルド自動化',
    tag: '👑 Makefileの苦痛から解放される現代標準',
    icon: '📘',
    isbnOrKeyword: '実践 CMake プログラミング',
    priceHint: '定価 ¥3,500 前後',
    description:
      'モダンCMakeのターゲット指向設計（target_link_libraries）、外部依存ライブラリの自動取得（FetchContent）、ctestによる単体テスト自動化を体系化。',
    recommendPoint: 'シロクマ先生激推し！手作業のMakefile保守に悩む全C++開発者に捧げる必読バイブルじゃ。'
  },
  {
    id: 'book-docker-cicd',
    title: '入門 Docker & GitHub Actions CI/CD実践ガイド',
    author: 'IT専門著者群',
    publisher: 'インプレス',
    category: 'コンテナ・CI/CD',
    tag: '⚡️ 「手動テスト」を完全自動化するインフラ論',
    icon: '📕',
    isbnOrKeyword: 'Docker GitHub Actions CI CD 入門',
    priceHint: '定価 ¥3,200 前後',
    description:
      'コンテナ環境での再現性あるC++ビルドと、GitHub ActionsによるPRごとの自動コンパイル・静的解析・テストランナー実行をわかりやすく解説。',
    recommendPoint: 'ペンギン生徒も愛読！コミットするだけで自動テストとリリース成果物が出来上がる快感を体感できるっす！'
  },
  {
    id: 'book-python-test-automation',
    title: 'テスト駆動Python ― pytestによる高品質自動化',
    author: 'Brian Okken 著',
    publisher: 'オライリー・ジャパン',
    category: 'テスト駆動開発',
    tag: '🛠 組込みログ解析・E2Eテストに最適',
    icon: '📙',
    isbnOrKeyword: 'テスト駆動 Python pytest オライリー',
    priceHint: '定価 ¥3,300 前後',
    description:
      'フィクスチャ、パラメータ化テスト、プラグイン活用など、Pythonのpytestを用いた実機シリアル通信テストやログ検証自動化の王道を網羅。',
    recommendPoint: 'C++コードのブラックボックステストをPythonで自動化すると、品質検証速度が10倍に跳ね上がるぞ。'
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
    id: 'a8-rakuten-auto',
    name: '楽天市場 自動化ツール・PC周辺機器・技術書',
    category: 'shopping',
    badge: 'ポイント還元',
    description: 'CI/CD・Docker・CMake専門書や高速SSD・ハブ・デュアルモニターをお得に購入。',
    priceNote: '楽天お買い物マラソン・ポイント最大利用',
    linkUrl: A8_RAKUTEN_TOP_URL,
    trackingPixelUrl: A8_RAKUTEN_TOP_PIXEL,
    icon: '🛒',
    recommendPoint: 'ビルド時間を短縮する大容量メモリや超高速NVMe SSDも楽天ポイントでお得にゲットじゃ！'
  }
];
