import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BookOpen, Clock, Home, Play, Zap } from 'lucide-react';
import { useLab } from '../contexts/LabContext';
import { AUTO_CATEGORIES, AUTO_COLUMNS, getAutoColumnByPath } from '../data/articles';
import { NewsletterSection } from './NewsletterSection';
import { CodePre } from './mdx/CodePre';
import MdxLink from './mdx/MdxLink';

export default function AppendixContent() {
  const { openLab } = useLab();
  const { id } = useParams();
  const [module, setModule] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    import(`../content/appendix/${id}.mdx`)
      .then((m) => {
        setModule(m);
        setLoading(false);
        if (m.meta?.title) {
          document.title = `${m.meta.title} | シロクマ開発・テスト環境コラム`;
        }
      })
      .catch((err) => {
        console.error(err);
        setModule(null);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="p-8 text-cyan-800 font-bold font-mono">Loading Reference...</div>;
  if (!module) return <div className="p-8 text-red-500 font-bold">Error: Reference '{id}' not found.</div>;

  const Content = module.default;
  const { meta } = module;
  if (!meta) return <div className="p-8 text-red-500">Error: Metadata missing.</div>;

  const currentCol = getAutoColumnByPath(`/appendix/${id}/`);
  const currentCategory = currentCol
    ? AUTO_CATEGORIES.find((c) => c.id === currentCol.category)
    : undefined;
  const relatedCols = currentCol
    ? AUTO_COLUMNS.filter((c) => c.category === currentCol.category && c.path !== currentCol.path)
    : [];

  const mdxComponents = {
    a: (props: any) => <MdxLink {...props} />,
    table: (props: any) => (
      <div className="not-prose my-6 space-y-2.5">
        <div className="overflow-x-auto border border-slate-200 rounded-xl shadow-sm bg-white">
          <table className="w-full border-collapse text-left text-xs sm:text-sm m-0" {...props} />
        </div>
        <p className="m-0 px-3.5 py-2.5 rounded-xl bg-sky-50 border border-sky-200 border-l-4 border-l-cyan-600 text-xs sm:text-[13px] text-slate-900 leading-relaxed">
          <strong className="text-cyan-900">実機・環境確認:</strong>{' '}
          よく使う設定・計測手順とあわせて、実務向けの技術書籍・検証用開発環境を{' '}
          <a href="#auto-books" className="text-cyan-800 font-bold underline">
            推奨書籍・開発環境サポート [PR] ↓
          </a>{' '}
          にまとめています。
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

  return (
    <div className="w-full min-w-0 shrink-0 p-4 sm:p-6 md:p-8 max-w-[1440px] mx-auto space-y-6 pb-20 overflow-x-clip">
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

      {/* Title Card */}
      <div className="bg-white/95 border border-sky-200/80 rounded-2xl p-4 sm:p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-cyan-100 text-cyan-900 border border-cyan-300 px-2.5 py-1 rounded-md text-xs font-bold inline-flex items-center gap-1.5">
              <BookOpen size={13} className="text-cyan-700" /> {currentCategory?.label || meta.category}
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
        <p className="text-slate-700 text-sm sm:text-base leading-relaxed max-w-4xl">{meta.description}</p>

        {meta.evolution && (
          <div className="mt-4 bg-sky-50 border border-sky-200 rounded-xl p-3.5 flex items-start gap-2.5">
            <Zap size={18} className="text-cyan-700 shrink-0 mt-0.5" />
            <span className="text-slate-800 font-bold text-xs sm:text-sm leading-relaxed">{meta.evolution}</span>
          </div>
        )}
      </div>

      {/* MDX Body */}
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

      {/* Related Same-Category Columns */}
      {relatedCols.length > 0 && (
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
            {relatedCols.map((rel) => (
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

      {/* Optional Lab Tool when missionChapterId exists */}
      {currentCol?.missionChapterId && (
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-bold text-cyan-800">補助演習（任意）</div>
            <p className="text-xs sm:text-sm font-bold text-slate-900">
              関連コマンドの実行手順をブラウザ上の疑似端末で試す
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

      <div className="flex justify-between items-center flex-wrap gap-3 pt-4 border-t border-slate-200">
        <Link to="/" className="text-slate-700 hover:text-cyan-800 text-xs sm:text-sm font-bold">
          ← 開発・テスト・実機環境コラム一覧へ戻る
        </Link>
        <a href="/column/" className="text-xs font-bold text-emerald-700 hover:underline">
          Linux / Git / ネットワーク横断コラム（/column/）を見る →
        </a>
      </div>
    </div>
  );
}
