import { useEffect } from 'react';
import { BookOpen, Code2, Cpu, Layers, Terminal, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { AUTO_CATEGORIES, AUTO_COLUMNS, type AutoCategoryId } from '../data/articles';
import { useLab } from '../contexts/LabContext';

const CATEGORY_ICON: Record<Exclude<AutoCategoryId, 'all'>, typeof BookOpen> = {
  'build-test': BookOpen,
  'debug-bash': Terminal,
  'docker-ci': Layers,
  'python-hil': Cpu,
};

export default function Sidebar({ isOpen, setIsOpen }: { isOpen?: boolean; setIsOpen?: (v: boolean) => void }) {
  const location = useLocation();
  const { openLab } = useLab();
  const isActive = (path: string) => location.pathname.replace(/\/+$/, '') === path.replace(/\/+$/, '');
  const closeDrawer = () => {
    if (setIsOpen) setIsOpen(false);
  };

  useEffect(() => {
    if (isOpen) {
      const original = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = original;
      };
    }
  }, [isOpen]);

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={closeDrawer}
        />
      )}

      <div
        className={`fixed lg:static top-0 left-0 h-screen w-72 max-w-[85vw] bg-white border-r border-sky-200 shadow-sm flex flex-col flex-shrink-0 z-50 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <button
          className="lg:hidden absolute top-2 right-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-500 hover:text-slate-800 bg-slate-100 rounded-full cursor-pointer"
          onClick={closeDrawer}
          aria-label="メニューを閉じる"
        >
          <X size={20} />
        </button>

        {/* Brand */}
        <Link to="/" onClick={closeDrawer} className="p-4 border-b border-sky-200 flex items-center gap-3 hover:bg-sky-50/50 transition-colors">
          <img
            src="/images/characters/shirokuma_sensei.webp"
            alt="シロクマ先生"
            width={40}
            height={40}
            className="w-10 h-10 rounded-xl object-cover border-2 border-cyan-400 shadow-sm"
          />
          <div className="min-w-0">
            <div className="text-slate-900 font-black text-base leading-tight">
              シロクマ開発自動化
              <br />
              実務コラム集
            </div>
            <p className="text-[11px] text-cyan-800 font-bold mt-0.5">CMake / gtest / ASan / CI</p>
          </div>
        </Link>

        {/* Nav Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-5">
          {AUTO_CATEGORIES.filter((c) => c.id !== 'all').map((cat) => {
            const catId = cat.id as Exclude<AutoCategoryId, 'all'>;
            const Icon = CATEGORY_ICON[catId];
            const items = AUTO_COLUMNS.filter((col) => col.category === catId);
            return (
              <div key={cat.id}>
                <div className="flex items-center justify-between text-slate-700 text-xs font-bold mb-2.5">
                  <div className="flex items-center gap-1.5">
                    <Icon size={14} className="text-cyan-600 shrink-0" />
                    <span>{cat.label}</span>
                  </div>
                  <span className="text-[11px] text-slate-500 font-mono">{items.length}本</span>
                </div>
                <ul className="space-y-1.5">
                  {items.map((item) => {
                    const active = isActive(item.path);
                    return (
                      <li key={item.id}>
                        <Link
                          to={item.path}
                          onClick={closeDrawer}
                          className={`block border rounded-lg px-3 py-2.5 transition-all ${
                            active
                              ? 'bg-cyan-50/90 border-2 border-cyan-400 shadow-xs'
                              : 'bg-slate-50/70 border-slate-200/80 hover:border-cyan-300 hover:bg-sky-50/40'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span
                              className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${
                                item.kind === 'appendix'
                                  ? 'bg-cyan-100 text-cyan-900 border-cyan-300'
                                  : 'bg-white text-slate-600 border-slate-200'
                              }`}
                            >
                              {item.badge}
                            </span>
                            <span className="text-[10px] text-slate-500 font-mono">約{item.readMinutes}分</span>
                          </div>
                          <p className={`text-[13px] leading-snug ${active ? 'text-slate-900 font-bold' : 'text-slate-700 font-medium'}`}>
                            {item.shortTitle}
                          </p>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}

          {/* 補助ツール導線 */}
          <div className="pt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={() => {
                closeDrawer();
                openLab(1);
              }}
              className="w-full flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-cyan-50 border border-slate-200 hover:border-cyan-300 text-left transition cursor-pointer"
            >
              <div className="min-w-0 pr-2">
                <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Code2 size={14} className="text-cyan-700 shrink-0" />
                  <span>対話コマンド演習（補助）</span>
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">ブラウザ疑似端末を起動</div>
              </div>
              <span className="text-xs font-mono text-cyan-700 font-bold shrink-0">→</span>
            </button>
          </div>

          {/* 相互リンク（技術学習エコシステム：折りたたみ） */}
          <details className="border border-slate-200 bg-slate-50/70 rounded-xl p-3 group">
            <summary className="text-xs font-mono text-cyan-900 font-bold flex items-center justify-between cursor-pointer list-none select-none">
              <span>シロクマTech 姉妹サイト</span>
              <span className="text-xs text-cyan-700 group-open:rotate-180 transition-transform">▼</span>
            </summary>
            <div className="space-y-1.5 mt-2.5 pt-2.5 border-t border-slate-200">
              <a href="/" className="flex items-center justify-between p-2 rounded-lg bg-white hover:bg-cyan-50/50 border border-cyan-200 text-xs font-bold text-cyan-900">
                <span>総合ポータル</span>
                <span className="font-mono">↗</span>
              </a>
              <a href="/column/" className="flex items-center justify-between p-2 rounded-lg bg-white hover:bg-emerald-50/50 border border-slate-200 text-xs font-bold text-slate-800">
                <span>技術コラム全体（/column/）</span>
                <span className="font-mono">↗</span>
              </a>
              <a href="/cpp/" className="flex items-center justify-between p-2 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800">
                <span>シロクマC++ラボ</span>
                <span className="font-mono">↗</span>
              </a>
              <a href="/qt/" className="flex items-center justify-between p-2 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800">
                <span>シロクマQt×C++ラボ</span>
                <span className="font-mono">↗</span>
              </a>
              <a href="/sonar/" className="flex items-center justify-between p-2 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800">
                <span>水中音響・ソナー入門</span>
                <span className="font-mono">↗</span>
              </a>
            </div>
          </details>
        </div>
      </div>
    </>
  );
}
