import { BookOpen, ChevronRight, Home, Menu, Terminal } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useLab } from '../contexts/LabContext';
import { AUTO_CATEGORIES, getAutoColumnByPath } from '../data/articles';

export default function Header({ toggleMobileMenu }: { toggleMobileMenu?: () => void }) {
  const location = useLocation();
  const isTop = location.pathname === '/' || location.pathname === '';
  const currentArticle = isTop ? undefined : getAutoColumnByPath(location.pathname);
  const currentCategory = currentArticle
    ? AUTO_CATEGORIES.find((c) => c.id === currentArticle.category)
    : undefined;
  const { openLab } = useLab();

  return (
    <header className="h-14 border-b border-sky-200 bg-white/95 backdrop-blur-md sticky top-0 z-50 flex items-center justify-between gap-2 sm:gap-3 px-2.5 sm:px-4 lg:px-6 shadow-xs">
      {/* Left Nav Pills (Breadcrumbs) */}
      <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar min-w-0 flex-1 py-1">
        <button
          className="lg:hidden p-1.5 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors shrink-0 cursor-pointer"
          onClick={toggleMobileMenu}
          aria-label="メニューを開く"
        >
          <Menu size={20} />
        </button>

        <Link
          to="/"
          className={`font-bold text-xs px-2 sm:px-3.5 py-1.5 rounded-full flex items-center gap-1 whitespace-nowrap transition-colors shrink-0 ${
            isTop
              ? 'bg-cyan-600 text-white shadow-sm'
              : 'bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200'
          }`}
        >
          <Home size={13} />
          <span>コラム一覧</span>
        </Link>

        {currentCategory && (
          <div className="flex items-center gap-1 sm:gap-1.5 text-xs font-medium text-slate-600 shrink-0">
            <span className="flex items-center text-slate-400">
              <ChevronRight size={13} />
            </span>
            <Link
              to={`/?cat=${currentCategory.id}`}
              className="px-2 sm:px-2.5 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-900 font-bold hover:bg-cyan-100 whitespace-nowrap transition-colors"
            >
              {currentCategory.shortLabel}
            </Link>
          </div>
        )}

        {currentArticle && (
          <div className="hidden md:flex items-center gap-1.5 text-xs font-medium text-slate-600 min-w-0">
            <span className="flex items-center text-slate-400 shrink-0">
              <ChevronRight size={14} />
            </span>
            <span className="truncate max-w-[300px] lg:max-w-[420px] font-bold text-slate-800">
              {currentArticle.shortTitle}
            </span>
          </div>
        )}
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2 shrink-0">
        <a
          href="/column/"
          className="hidden sm:inline-flex items-center gap-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-300 text-slate-700 hover:text-slate-900 text-xs font-bold px-3 py-1.5 rounded-full transition-colors whitespace-nowrap"
        >
          <BookOpen size={13} className="text-slate-500" />
          <span>総合技術コラム</span>
        </a>
        <button
          type="button"
          onClick={() => openLab(currentArticle?.missionChapterId ?? 1)}
          aria-label="補助コマンド演習を開く"
          className="bg-white hover:bg-cyan-50 border border-slate-300 hover:border-cyan-400 text-slate-700 hover:text-cyan-900 text-xs font-bold px-2.5 sm:px-3.5 py-1.5 rounded-full flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Terminal size={13} className="text-cyan-700" />
          <span className="sm:hidden">補助端末</span>
          <span className="hidden sm:inline">対話演習（補助）</span>
        </button>
        <a
          href="/"
          className="hidden sm:inline-flex items-center bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 hover:text-slate-900 text-xs font-bold px-3 py-1.5 rounded-full transition-colors whitespace-nowrap shrink-0"
          title="シロクマTech 総合ポータルトップへ戻る"
        >
          <span>総合トップ</span>
        </a>
      </div>
    </header>
  );
}
