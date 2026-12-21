export type AutoCategoryId = 'all' | 'build-test' | 'debug-bash' | 'docker-ci' | 'python-hil';

export interface AutoCategory {
  id: AutoCategoryId;
  label: string;
  shortLabel: string;
  description: string;
}

export interface AutoColumnItem {
  id: string;
  kind: 'chapter' | 'appendix';
  path: string;
  mdxFile: string;
  category: Exclude<AutoCategoryId, 'all'>;
  badge: string;
  readMinutes: number;
  title: string;
  shortTitle: string;
  summary: string;
  tags: string[];
  featured?: boolean;
  missionChapterId?: number;
}

export const AUTO_CATEGORIES: AutoCategory[] = [
  {
    id: 'all',
    label: 'すべて',
    shortLabel: 'すべて',
    description: 'C++・Linux 開発のビルド自動化、単体テスト、メモリ解析、Docker/CI/CD、Python連携までの全実務コラム。',
  },
  {
    id: 'build-test',
    label: 'CMake・単体テスト',
    shortLabel: 'CMake・テスト',
    description: 'CMakeLists.txt のターゲット設計、CTest 並列実行、GoogleTest 逆引きリファレンス。',
  },
  {
    id: 'debug-bash',
    label: 'ASan・Bash自動化',
    shortLabel: 'ASan・Bash',
    description: 'AddressSanitizer / LSan によるメモリバグ検知、Bash の安全な一括実行と設計ロードマップ。',
  },
  {
    id: 'docker-ci',
    label: 'Docker・CI/CD設計',
    shortLabel: 'Docker・CI/CD',
    description: '再現性のある C++ Docker 環境構築、GitHub Actions ワークフロー、標準リポジトリ構成。',
  },
  {
    id: 'python-hil',
    label: 'Python連携・HIL',
    shortLabel: 'Python・HIL',
    description: 'pybind11 による高速バインディング、NumPy ゼロコピー連携、pytest 数理検証、UDP HILテスト。',
  },
];

export const AUTO_COLUMNS: AutoColumnItem[] = [
  {
    id: 'googletest',
    kind: 'appendix',
    path: '/appendix/googletest/',
    mdxFile: 'appendix/googletest.mdx',
    category: 'build-test',
    badge: '逆引きレシピ',
    readMinutes: 8,
    title: 'GoogleTest（gtest）逆引き実践レシピ：EXPECT/ASSERT・TEST_F・TEST_P・--gtest_filter',
    shortTitle: 'GoogleTest 逆引き実践レシピ',
    summary: '実務で毎日使うアサーション比較表、浮動小数点比較（EXPECT_NEAR）、フィクスチャ、パラメータ化テスト、CMake連携をコピペ可能で整理。',
    tags: ['GoogleTest', 'EXPECT_NEAR', 'TEST_F', 'TEST_P'],
    featured: true,
    missionChapterId: 4,
  },
  {
    id: 'ctest',
    kind: 'appendix',
    path: '/appendix/ctest/',
    mdxFile: 'appendix/ctest.mdx',
    category: 'build-test',
    badge: '逆引きレシピ',
    readMinutes: 7,
    title: 'CTest 逆引き実践レシピ：-R 絞込・-j 並列実行・タイムアウト・JUnit XML 出力',
    shortTitle: 'CTest 逆引き実践レシピ',
    summary: 'CMake 標準テストランナー CTest の実務オプション、DEPENDS 依存関係、FAIL_REGULAR_EXPRESSION、CI 用 JUnit レポート出力まで網羅。',
    tags: ['CTest', 'CMake', 'JUnit XML', '並列実行'],
    missionChapterId: 3,
  },
  {
    id: 'chap9',
    kind: 'chapter',
    path: '/chapter/9/',
    mdxFile: 'chap9.mdx',
    category: 'debug-bash',
    badge: '人気コラム',
    readMinutes: 6,
    title: 'AddressSanitizer（ASan）/ LSan / Valgrind で C++ メモリリーク・範囲外アクセスを自動検知',
    shortTitle: 'ASan / Valgrind メモリ解析',
    summary: 'コンパイル時計装（-fsanitize=address,undefined）の CMake 設定、ASAN_OPTIONS、クラッシュログの読み方と Valgrind の使い分けを比較表で整理。',
    tags: ['ASan', 'UBSan', 'Valgrind', 'メモリリーク'],
    featured: true,
    missionChapterId: 9,
  },
  {
    id: 'chap10',
    kind: 'chapter',
    path: '/chapter/10/',
    mdxFile: 'chap10.mdx',
    category: 'docker-ci',
    badge: '実務YAML付',
    readMinutes: 6,
    title: 'GitHub Actions で C++（CMake・CTest・ASan・pytest）を全自動実行する CI/CD パイプライン',
    shortTitle: 'GitHub Actions CI/CD 実践',
    summary: 'push / PR ごとにビルド・テスト・メモリ検査・失敗時レポート保存まで自動化するそのまま使える YAML 構成と ccache 高速化の勘所。',
    tags: ['GitHub Actions', 'CI/CD', 'ccache', 'Artifact'],
    featured: true,
  },
  {
    id: 'chap3',
    kind: 'chapter',
    path: '/chapter/3/',
    mdxFile: 'chap3.mdx',
    category: 'build-test',
    badge: '実務レシピ',
    readMinutes: 7,
    title: '手書き Makefile を卒業する CMake + CTest 統合レシピ（ターゲット指向設計）',
    shortTitle: 'CMake + CTest ビルド統合',
    summary: 'add_library / target_include_directories / target_link_libraries の依存分離から、gtest_discover_tests によるテスト自動登録まで解説。',
    tags: ['CMake', 'Makefile卒業', 'CTest', 'モダンC++'],
    missionChapterId: 3,
  },
  {
    id: 'chap4',
    kind: 'chapter',
    path: '/chapter/4/',
    mdxFile: 'chap4.mdx',
    category: 'build-test',
    badge: '基礎〜実践',
    readMinutes: 6,
    title: 'CTest と GoogleTest の役割分担と、丸め誤差に強い C++ 単体テスト設計',
    shortTitle: 'GoogleTest 導入と疎結合設計',
    summary: '「CTest と gtest のどちらを使うべきか」を比較表で整理し、double 誤差を許容する EXPECT_NEAR とテストしやすい疎結合クラス設計を解説。',
    tags: ['GoogleTest', 'CTest比較', 'EXPECT_NEAR', '疎結合'],
    missionChapterId: 4,
  },
  {
    id: 'chap2',
    kind: 'chapter',
    path: '/chapter/2/',
    mdxFile: 'chap2.mdx',
    category: 'docker-ci',
    badge: '環境固定',
    readMinutes: 6,
    title: '「私のPCでは動くのに」を根絶する C++ 開発用 Dockerfile & Compose 環境構築',
    shortTitle: 'Docker C++ ビルド再現環境',
    summary: 'Ubuntu ベースイメージへの gcc/cmake/libgtest-dev 導入時のハマりどころと、ローカル編集・コンテナ実行を両立するボリューム設計を解説。',
    tags: ['Docker', 'Dockerfile', 'libgtest-dev', '再現性'],
    missionChapterId: 2,
  },
  {
    id: 'chap8',
    kind: 'chapter',
    path: '/chapter/8/',
    mdxFile: 'chap8.mdx',
    category: 'debug-bash',
    badge: 'Bash実務',
    readMinutes: 5,
    title: '壊れない自動化 Bash スクリプトの鉄則（set -euo pipefail・2>&1・終了コード集計）',
    shortTitle: 'Bash 一括テスト＆エラー制御',
    summary: '複数パラメータの一括スイープ実行、標準出力/標準エラーの同時保存（tee + 2>&1）、異常終了を見逃さない厳格モードを比較表で解説。',
    tags: ['Bash', 'set -euo pipefail', 'リダイレクト', '自動化'],
  },
  {
    id: 'chap5',
    kind: 'chapter',
    path: '/chapter/5/',
    mdxFile: 'chap5.mdx',
    category: 'python-hil',
    badge: 'Python連携',
    readMinutes: 6,
    title: 'pybind11 入門：C++ クラスを数行で Python モジュール化する手順と技術選定比較',
    shortTitle: 'pybind11 による Python 連携',
    summary: 'ctypes・CFFI・SWIG・pybind11 の比較表と、PYBIND11_MODULE・FetchContent / find_package(pybind11)・Python側呼び出し手順を解説。',
    tags: ['pybind11', 'Python', 'CMake', 'バインディング'],
    missionChapterId: 5,
  },
  {
    id: 'chap6',
    kind: 'chapter',
    path: '/chapter/6/',
    mdxFile: 'chap6.mdx',
    category: 'python-hil',
    badge: '高速データ連携',
    readMinutes: 6,
    title: 'NumPy 配列を C++ にゼロコピーで渡す py::array_t 実装パターンとメモリ注意点',
    shortTitle: 'NumPy × C++ ゼロコピー連携',
    summary: '巨大配列をコピーせず C++ 側から参照・計算する py::array_t<double> の完全実装例と、c_style 連続メモリ・stride 罠の回避策を紹介。',
    tags: ['NumPy', 'py::array_t', 'ゼロコピー', '高速化'],
  },
  {
    id: 'chap7',
    kind: 'chapter',
    path: '/chapter/7/',
    mdxFile: 'chap7.mdx',
    category: 'python-hil',
    badge: '数理・回帰',
    readMinutes: 6,
    title: 'pytest × Matplotlib で数理テストと失敗時グラフ自動保存を CI 組み込みする設計',
    shortTitle: 'pytest × 失敗時グラフ保存',
    summary: '@pytest.mark.parametrize の多条件テスト、RMSE 閾値判定、CI ヘッドレス環境で Matplotlib が落ちない Agg バックエンド設定を解説。',
    tags: ['pytest', 'Matplotlib', 'parametrize', '回帰テスト'],
  },
  {
    id: 'chap11',
    kind: 'chapter',
    path: '/chapter/11/',
    mdxFile: 'chap11.mdx',
    category: 'python-hil',
    badge: '実機レス検証',
    readMinutes: 6,
    title: 'Python 疑似センサ × UDP ソケットによる HIL（実機レス）自動結合テストの組み立て方',
    shortTitle: 'Python × UDP 実機レス HIL',
    summary: '実機ハードウェア完成を待たずに通信・組込みロジックを検証する SIL/HIL 比較表、Python UDP 送信、C++ 受信タイムアウト・パディング注意点を解説。',
    tags: ['HIL', 'UDP', '組込み', 'シミュレーション'],
  },
  {
    id: 'chap1',
    kind: 'chapter',
    path: '/chapter/1/',
    mdxFile: 'chap1.mdx',
    category: 'debug-bash',
    badge: '全体設計',
    readMinutes: 5,
    title: 'C++ の手動目視テストを卒業するための「GoogleTest × Python × CI」2層自動化設計',
    shortTitle: 'C++ テスト自動化の全体設計図',
    summary: '「なぜ手動ビルド＆Excel目視が破綻するのか」「GoogleTest（内部単体）と Python/pytest（外部シナリオ）をどう分担すべきか」を比較整理。',
    tags: ['設計論', 'GoogleTest', 'pytest', '回帰テスト'],
    missionChapterId: 1,
  },
  {
    id: 'chap12',
    kind: 'chapter',
    path: '/chapter/12/',
    mdxFile: 'chap12.mdx',
    category: 'docker-ci',
    badge: '構成テンプレ',
    readMinutes: 6,
    title: 'そのまま流用できる C++ 自動化リポジトリ標準構成（CMakePresets・Docker・CI チェックリスト）',
    shortTitle: 'C++ 自動化標準テンプレ集',
    summary: 'CMake・GoogleTest・pybind11・pytest・Docker・GitHub Actions を破綻なく同居させるディレクトリ構成と、新規案件立ち上げチェックリスト。',
    tags: ['テンプレート', 'ディレクトリ設計', 'CMakePresets', 'チーム開発'],
  },
];

export function getAutoColumnByPath(path: string): AutoColumnItem | undefined {
  const norm = path.replace(/\/+$/, '');
  return AUTO_COLUMNS.find((item) => item.path.replace(/\/+$/, '') === norm);
}
