import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BookOpen, CheckSquare, Clock, ExternalLink, FolderGit2, GitBranch, Home, Play, Zap } from 'lucide-react';
import { useLab } from '../contexts/LabContext';
import { AUTO_CATEGORIES, AUTO_COLUMNS, getAutoColumnByPath } from '../data/articles';
import { NewsletterSection } from './NewsletterSection';
import TermTooltip from './TermTooltip';
import RelatedLab from './mdx/RelatedLab';
import { CodePre } from './mdx/CodePre';
import MdxLink from './mdx/MdxLink';

interface PrerequisiteItem {
  label: string;
  term?: string;
}

const PREREQUISITES_MAP: Record<number, { title: string; items: PrerequisiteItem[] }> = {
  1: {
    title: '導入前の前提整理',
    items: [
      { label: 'C++の基本的な関数・クラス定義（ヘッダと実装の分離）' },
      { label: 'Linux / WSL ターミナルでの基本操作（ls, cd, mkdir）' },
      { label: 'Pythonの基本文法と assert の概念' },
    ],
  },
  2: {
    title: 'Docker導入前の確認項目',
    items: [
      { label: 'Linuxの基本ディレクトリ構造（/usr, /workspace）' },
      { label: 'g++ によるコンパイルとリンクの基本手順' },
      { label: 'Dockerの3層（Dockerfile / Image / Container）', term: 'Docker multi-stage build' },
    ],
  },
  3: {
    title: 'CMake確認ポイント',
    items: [
      { label: 'Makefileにおけるターゲットと依存関係の基本' },
      { label: '静的ライブラリ（.a）と実行バイナリの違い', term: 'CMakeターゲット' },
      { label: 'CMakeLists.txt と CTest の役割', term: 'CTest' },
    ],
  },
  4: {
    title: '単体テスト導入の前提',
    items: [
      { label: '関数入出力を自動検証する Unit Test', term: 'GoogleTest' },
      { label: '浮動小数点数の2進数丸め誤差への対処', term: 'EXPECT_NEAR' },
      { label: 'テスト共通初期化（フィクスチャ）の仕組み', term: 'フィクスチャ' },
    ],
  },
  5: {
    title: 'Pythonバインディング確認項目',
    items: [
      { label: 'C++の共有ライブラリ（.so / .pyd）', term: '共有ライブラリ' },
      { label: 'pybind11 によるクラス公開の手順', term: 'pybind11' },
      { label: 'CMake の pybind11_add_module ターゲット定義' },
    ],
  },
  6: {
    title: 'NumPy配列連携の確認項目',
    items: [
      { label: 'NumPy配列（ndarray）のメモリ連続性（c_style）' },
      { label: 'C++ポインタとのゼロコピー共有', term: 'ゼロコピー' },
      { label: 'dtype（float64 / int32）一致の確認' },
    ],
  },
  7: {
    title: 'pytest数理評価の確認項目',
    items: [
      { label: '@pytest.mark.parametrize による条件一括実行' },
      { label: 'CIヘッドレス環境用 matplotlib Agg バックエンド' },
      { label: '失敗時のみのグラフ画像保存とArtifact回収' },
    ],
  },
  8: {
    title: 'Bash自動化の確認項目',
    items: [
      { label: 'set -euo pipefail による即時失敗停止' },
      { label: '標準出力・標準エラーのリダイレクト（2>&1 / tee）' },
      { label: '終了コード（$?）による後続ステップ制御' },
    ],
  },
  9: {
    title: 'メモリ解析の確認項目',
    items: [
      { label: 'ヒープ解放漏れと Use-After-Free の要因', term: 'メモリリーク' },
      { label: 'Segmentation fault の代表パターン', term: 'セグフォ' },
      { label: 'AddressSanitizer と Valgrind の使い分け', term: 'AddressSanitizer' },
    ],
  },
  10: {
    title: 'GitHub Actions導入の確認項目',
    items: [
      { label: 'Git の push / Pull Request 基本フロー' },
      { label: '.github/workflows/*.yml の triggers / jobs 構文' },
      { label: 'Build + CTest + ASan をPRマージゲートにする設計', term: 'CI/CD' },
    ],
  },
  11: {
    title: 'HILテスト確認項目',
    items: [
      { label: 'UDPソケット通信の基本（送信/受信タイムアウト）' },
      { label: 'HILシミュレーションの目的と実機レス検証', term: 'HILシミュレーション' },
      { label: '構造体パディングとエンディアン一致の確認' },
    ],
  },
  12: {
    title: '標準テンプレート導入確認',
    items: [
      { label: 'CMake + GoogleTest + ASan + Docker + CI の構成統合' },
      { label: '新規プロジェクト立ち上げ時の即流用チェック' },
    ],
  },
};

export default function ChapterContent() {
  const { openLab } = useLab();
  const { id } = useParams();
  const [module, setModule] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setLoading(true);
    setCheckedItems({});
    import(`../content/chap${id}.mdx`)
      .then((m) => {
        setModule(m);
        setLoading(false);
        if (m.meta?.title) {
          document.title = `${m.meta.title} | シロクマ開発自動化コラム`;
        }
        if (m.meta?.description) {
          const metaDesc = document.querySelector('meta[name="description"]');
          if (metaDesc) metaDesc.setAttribute('content', m.meta.description);
          const ogDesc = document.querySelector('meta[property="og:description"]');
          if (ogDesc) ogDesc.setAttribute('content', m.meta.description);
          const twDesc = document.querySelector('meta[name="twitter:description"]');
          if (twDesc) twDesc.setAttribute('content', m.meta.description);
        }
        try {
          const num = Number(id);
          if (!isNaN(num) && num >= 1 && num <= 12) {
            const raw = localStorage.getItem('auto_completed_chapters');
            const list: number[] = raw ? JSON.parse(raw) : [];
            if (!list.includes(num)) {
              list.push(num);
              list.sort((a, b) => a - b);
              localStorage.setItem('auto_completed_chapters', JSON.stringify(list));
            }
          }
        } catch (e) {
          console.error(e);
        }
      })
      .catch((err) => {
        console.error(err);
        setModule(null);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="p-8 text-cyan-800 font-bold font-mono">Loading Column...</div>;
  if (!module) return <div className="p-8 text-red-500 font-bold">Error: Article {id} not found.</div>;

  const Content = module.default;
  const { meta } = module;
  if (!meta) return <div className="p-8 text-red-500">Error: Metadata missing.</div>;

  const chapterIdNum = Number(meta.chapterId);
  const currentCol = getAutoColumnByPath(`/chapter/${chapterIdNum}/`);
  const currentCategory = currentCol
    ? AUTO_CATEGORIES.find((c) => c.id === currentCol.category)
    : undefined;
  const sameCategoryCols = currentCol
    ? AUTO_COLUMNS.filter((c) => c.category === currentCol.category && c.path !== currentCol.path)
    : [];
  const currentPrerequisites = PREREQUISITES_MAP[chapterIdNum];
  const snapshotChapterStr = String(chapterIdNum).padStart(2, '0');

  const mdxComponents = {
    a: (props: any) => <MdxLink {...props} />,
    Term: (props: any) => <TermTooltip {...props} />,
    RelatedLab: (props: any) => <RelatedLab {...props} />,
    table: (props: any) => (
      <div className="not-prose my-6 space-y-2.5">
        <div className="w-full max-w-full overflow-x-auto border border-slate-200 rounded-xl shadow-sm bg-white">
          <table className="w-full border-collapse text-left text-xs sm:text-sm m-0" {...props} />
        </div>
        <p className="m-0 px-3.5 py-2.5 rounded-xl bg-sky-50 border border-sky-200 border-l-4 border-l-cyan-600 text-xs sm:text-[13px] text-slate-900 leading-relaxed">
          <strong className="text-cyan-900">実機・環境検証:</strong>{' '}
          比較整理と設定例を手元の開発環境や検証用 Linux VPS で試す場合は、ページ下部の{' '}
          <a href="#auto-books" className="text-cyan-800 font-bold underline">
            推奨書籍・開発環境サポート [PR] ↓
          </a>{' '}
          もあわせてご活用ください。
        </p>
      </div>
    ),
    pre: (props: any) => <CodePre {...props} />,
    thead: (props: any) => <thead className="bg-slate-100 border-b border-slate-200 text-slate-900 font-bold" {...props} />,
    th: (props: any) => <th className="p-3.5 text-slate-900 font-bold border-b border-slate-200 whitespace-nowrap" {...props} />,
    td: (props: any) => <td className="p-3.5 border-b border-slate-100 text-slate-700 align-top leading-relaxed" {...props} />,
    tr: (props: any) => <tr className="hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-b-0" {...props} />,
    blockquote: (props: any) => (
      <blockquote
        className="not-prose block border-l-4 border-cyan-500 bg-sky-50/80 px-5 py-4 rounded-r-xl my-6 text-slate-800 text-sm sm:text-base leading-relaxed shadow-sm [&>p]:m-0 [&>p+p]:mt-2"
        {...props}
      />
    ),
  };

  const toggleCheck = (idx: number) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="w-full min-w-0 shrink-0 p-4 sm:p-6 md:p-8 max-w-[1440px] mx-auto space-y-5 sm:space-y-6 pb-16 overflow-x-clip">
      {/* Breadcrumb */}
      <nav className="flex flex-wrap items-center gap-2 text-xs text-slate-600 font-mono" aria-label="パンくずリスト">
        <Link to="/" className="hover:text-cyan-700 transition-colors flex items-center gap-1 font-bold">
          <Home size={13} /> コラム一覧
        </Link>
        <span>/</span>
        {currentCategory && (
          <>
            <Link to={`/?cat=${currentCategory.id}`} className="hover:text-cyan-700 transition-colors font-medium">
              {currentCategory.label}
            </Link>
            <span>/</span>
          </>
        )}
        <span className="text-cyan-900 font-bold">{currentCol?.shortTitle || meta.title}</span>
      </nav>

      {/* Column Header Card */}
      <div className="bg-white/95 border border-sky-200/80 rounded-2xl p-4 sm:p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-cyan-100 text-cyan-900 border border-cyan-300 px-2.5 py-1 rounded-md text-xs font-bold inline-flex items-center gap-1.5">
              <BookOpen size={13} className="text-cyan-700" />
              {currentCategory?.label || meta.category}
            </span>
            {currentCol && (
              <span className="bg-slate-100 text-slate-700 border border-slate-200 px-2.5 py-1 rounded-md text-xs font-bold">
                {currentCol.badge}
              </span>
            )}
          </div>
          {currentCol && (
            <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-500">
              <Clock size={13} /> 読了目安: 約{currentCol.readMinutes}分
            </span>
          )}
        </div>

        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mb-3 leading-tight tracking-tight" style={{ wordBreak: 'auto-phrase' }}>
          {meta.title}
        </h1>
        <p className="text-slate-700 text-sm sm:text-base leading-relaxed">{meta.description}</p>

        {meta.evolution && (
          <div className="mt-4 bg-sky-50 border border-sky-200 rounded-xl p-3.5 flex items-start gap-2.5">
            <Zap size={18} className="text-cyan-700 shrink-0 mt-0.5" />
            <span className="text-slate-800 font-bold text-xs sm:text-sm leading-relaxed">
              実務メリット: {meta.evolution}
            </span>
          </div>
        )}
      </div>

      {/* Collapsible Snapshot & Checklists (Compact) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <details className="bg-white border border-sky-200/90 rounded-xl p-3.5 shadow-2xs group">
          <summary className="cursor-pointer list-none select-none flex items-center justify-between gap-2">
            <span className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2">
              <FolderGit2 size={15} className="text-cyan-600 shrink-0" />
              <span>サンプルコード（GitHub chapter-{snapshotChapterStr}）</span>
            </span>
            <span className="text-xs font-bold text-cyan-800 bg-sky-50 px-2.5 py-1 rounded-lg border border-sky-200 shrink-0">
              開く ▼
            </span>
          </summary>
          <div className="mt-3 pt-3 border-t border-slate-100 space-y-2.5">
            <p className="text-xs text-slate-600 leading-relaxed">
              記事内の構成ファイル例は GitHub リポジトリ上の完成スナップショットからそのまま参照できます。
            </p>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <code className="text-xs bg-slate-100 px-2 py-1 rounded border border-slate-300 font-mono text-cyan-900 select-all">
                snapshots/chapter-{snapshotChapterStr}/
              </code>
              <a
                href={`https://github.com/genki113355-tm/shirokuma-automation-lab/tree/master/snapshots/chapter-${snapshotChapterStr}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold px-3.5 py-2 rounded-lg text-xs inline-flex items-center gap-1.5"
              >
                <GitBranch size={13} />
                <span>GitHubで見る</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </details>

        {currentPrerequisites && (
          <details className="bg-white border border-sky-200/90 rounded-xl p-3.5 shadow-2xs group">
            <summary className="cursor-pointer list-none select-none flex items-center justify-between gap-2">
              <span className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2">
                <CheckSquare size={15} className="text-cyan-600 shrink-0" />
                <span>{currentPrerequisites.title}（確認チェック）</span>
              </span>
              <span className="text-xs font-bold text-cyan-800 bg-sky-50 px-2.5 py-1 rounded-lg border border-sky-200 shrink-0">
                確認 ▼
              </span>
            </summary>
            <div className="mt-3 pt-3 border-t border-slate-100 grid grid-cols-1 gap-2">
              {currentPrerequisites.items.map((item, idx) => {
                const isChecked = checkedItems[idx] || false;
                return (
                  <label
                    key={idx}
                    className={`flex items-start gap-2 p-2 rounded-lg border text-xs cursor-pointer transition-all ${
                      isChecked
                        ? 'bg-cyan-50 border-cyan-300 text-cyan-950 font-medium'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-cyan-300'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleCheck(idx)}
                      className="mt-0.5 rounded border-slate-300 text-cyan-600"
                    />
                    <span className="leading-snug">
                      {item.term ? (
                        <>
                          <TermTooltip name={item.term} />
                          <span className="ml-1 text-slate-700">{item.label.replace(item.term, '')}</span>
                        </>
                      ) : (
                        item.label
                      )}
                    </span>
                  </label>
                );
              })}
            </div>
          </details>
        )}
      </div>

      {/* MDX Content */}
      <article className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-8 shadow-2xs">
        <div
          className="prose prose-slate w-full max-w-full min-w-0 overflow-x-clip break-words
                     prose-headings:text-slate-900 prose-headings:font-bold prose-headings:border-b prose-headings:border-sky-200/80 prose-headings:pb-2 prose-headings:mt-8 sm:prose-headings:mt-10 first:prose-headings:mt-0
                     prose-p:text-slate-700 prose-p:leading-relaxed
                     prose-pre:overflow-x-auto prose-pre:max-w-full prose-pre:bg-[#0d1117] prose-pre:text-slate-100
                     prose-blockquote:not-italic prose-blockquote:quotes-none
                     prose-li:text-slate-700 prose-strong:text-cyan-900 prose-strong:font-bold
                     prose-code:text-cyan-900 prose-code:bg-slate-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:border prose-code:border-slate-200 prose-code:before:content-none prose-code:after:content-none
                     [&_pre_code]:!bg-transparent [&_pre_code]:!text-slate-100 [&_pre_code]:!p-0 [&_pre_code]:!border-0 [&_pre_code]:!rounded-none
                     prose-a:text-cyan-700 hover:prose-a:text-cyan-800 prose-a:font-semibold"
        >
          <Content components={mdxComponents} />
        </div>
      </article>

      {/* 同カテゴリ関連コラム */}
      {sameCategoryCols.length > 0 && (
        <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-3 shadow-2xs">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base sm:text-lg font-black text-slate-900">
              同じカテゴリの関連コラム（{currentCategory?.label}）
            </h2>
            <Link to={`/?cat=${currentCol?.category}`} className="text-xs font-bold text-cyan-700 hover:underline">
              カテゴリ一覧 →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {sameCategoryCols.map((rel) => (
              <Link
                key={rel.id}
                to={rel.path}
                className="p-3.5 rounded-xl bg-slate-50 hover:bg-cyan-50/70 border border-slate-200 hover:border-cyan-400 transition block"
              >
                <div className="text-[11px] font-bold text-cyan-800 mb-1">{rel.badge}</div>
                <div className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">{rel.shortTitle} →</div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 補助：対話コマンド練習（任意） */}
      {currentCol?.missionChapterId && (
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-bold text-cyan-800">補助演習（任意）</div>
            <p className="text-xs sm:text-sm font-bold text-slate-900">
              この記事で扱うコマンドの流れをブラウザ上の疑似端末で試す
            </p>
          </div>
          <button
            type="button"
            onClick={() => openLab(currentCol.missionChapterId)}
            className="shrink-0 bg-white hover:bg-cyan-50 border border-cyan-300 text-cyan-900 font-bold px-4 py-2.5 rounded-xl inline-flex items-center gap-1.5 text-xs transition cursor-pointer"
          >
            <Play size={14} fill="currentColor" className="text-cyan-700" />
            <span>対話ターミナルで試す</span>
          </button>
        </div>
      )}

      {/* 推奨書籍＆検証環境サポート (#auto-books) */}
      <NewsletterSection />

      {/* Bottom Back Nav */}
      <div className="flex justify-between items-center flex-wrap gap-3 pt-4 border-t border-slate-200">
        <Link to="/" className="text-slate-700 hover:text-cyan-800 text-xs sm:text-sm font-bold">
          ← 開発自動化コラム一覧へ戻る
        </Link>
        <a href="/column/" className="text-xs font-bold text-emerald-700 hover:underline">
          Linux / Git / CMake 横断コラム（/column/）を見る →
        </a>
      </div>
    </div>
  );
}
