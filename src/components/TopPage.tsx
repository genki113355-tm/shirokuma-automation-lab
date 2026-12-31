import { useMemo, useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock, Play, Search, Terminal } from 'lucide-react';
import { AUTO_CATEGORIES, AUTO_COLUMNS, type AutoCategoryId } from '../data/articles';
import { useLab } from '../contexts/LabContext';
import { AutoVisualPreview } from './AutoVisualPreview';
import { NewsletterSection } from './NewsletterSection';

export default function TopPage() {
  const { openLab } = useLab();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = (searchParams.get('cat') as AutoCategoryId) || 'all';
  const [activeCategory, setActiveCategory] = useState<AutoCategoryId>(
    AUTO_CATEGORIES.some((c) => c.id === initialCat) ? initialCat : 'all'
  );
  const [query, setQuery] = useState('');
  const [triageTab, setTriageTab] = useState<'asan' | 'jtag' | 'crlf'>('asan');
  const [triageFixed, setTriageFixed] = useState(false);

  useEffect(() => {
    const paramCat = searchParams.get('cat') as AutoCategoryId | null;
    if (paramCat && AUTO_CATEGORIES.some((c) => c.id === paramCat)) {
      setActiveCategory(paramCat);
    }
  }, [searchParams]);

  const handleCategoryChange = (cat: AutoCategoryId) => {
    setActiveCategory(cat);
    if (cat === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ cat });
    }
  };

  const featuredColumns = useMemo(() => AUTO_COLUMNS.filter((c) => c.featured), []);

  const filteredColumns = useMemo(() => {
    const q = query.trim().toLowerCase();
    return AUTO_COLUMNS.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (!q) return true;
      const haystack = `${item.title} ${item.shortTitle} ${item.summary} ${item.tags.join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCategory, query]);

  const activeCategoryObj = AUTO_CATEGORIES.find((c) => c.id === activeCategory) || AUTO_CATEGORIES[0];

  return (
    <div className="w-full min-w-0 shrink-0 p-3 sm:p-5 md:p-6 lg:p-7 max-w-[1600px] mx-auto space-y-6 md:space-y-8 pb-16 overflow-x-clip">
      {/* Hero Section: コラム主役のシンプル＆即断構成 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-gradient-to-br from-sky-100/90 via-cyan-50/75 to-white p-4 sm:p-6 md:p-7 lg:p-8 rounded-2xl md:rounded-3xl border border-sky-200/80 shadow-md gap-5 md:gap-7 relative overflow-hidden">
        <div className="lg:col-span-7 w-full flex flex-col justify-between space-y-4 relative z-10">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 bg-cyan-100 border border-cyan-300 px-3 py-1 rounded-full text-cyan-900 text-xs font-bold shadow-2xs max-w-full">
              <BookOpen size={14} className="shrink-0 text-cyan-700" />
              <span className="leading-snug">開発・デバッグ・検証環境 図解レシピ集</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 leading-[1.22] tracking-tight">
              開発・デバッグ・実機テスト環境を<span className="text-cyan-700">迷わず整える実務レシピ。</span>
            </h1>
            <p className="text-slate-700 text-sm sm:text-base font-medium leading-relaxed max-w-2xl">
              <strong>CMake / GoogleTest / AddressSanitizer / <span className="whitespace-nowrap">JTAG・SWD</span> / <span className="whitespace-nowrap">オシロ・ロジアナ</span> / <span className="whitespace-nowrap">Tera Term</span> / <span className="whitespace-nowrap">Hex・CRLF</span> / <span className="whitespace-nowrap">Docker・GitHub Actions</span></strong> まで、コードを書く周辺の「ビルド・解析・実機接続・検証環境」の実務ノウハウを 1 箇所に整理しました。
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
            <a
              href="#column-hub"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-black px-5 sm:px-6 py-3 rounded-xl text-sm sm:text-base shadow-md transition-all hover:-translate-y-0.5"
            >
              <span>課題から全{AUTO_COLUMNS.length}コラムを探す</span>
              <ArrowRight size={17} />
            </a>
            <Link
              to="/appendix/googletest/"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-sky-50 text-cyan-900 border-2 border-cyan-300 hover:border-cyan-400 font-bold px-4 sm:px-5 py-3 rounded-xl text-sm sm:text-base shadow-2xs transition-all"
            >
              <span>定番：GoogleTest 逆引きを開く</span>
            </Link>
          </div>
        </div>

        {/* 右：10秒 環境バグ切り分けミニラボ（冒頭体験） */}
        <div className="lg:col-span-5 w-full relative z-10 flex flex-col justify-between bg-slate-950 text-white border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-800">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-sky-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              ENV TRIAGE SANDBOX
            </span>
            <div className="flex items-center gap-1" role="tablist" aria-label="環境トラブル体験">
              {(
                [
                  { id: 'asan', label: 'ASan検出' },
                  { id: 'jtag', label: 'JTAG消失' },
                  { id: 'crlf', label: 'CRLF/BOM' },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={triageTab === t.id}
                  onClick={() => {
                    setTriageTab(t.id);
                    setTriageFixed(false);
                  }}
                  className={`px-2 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                    triageTab === t.id
                      ? 'bg-sky-600 text-white'
                      : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {triageTab === 'asan' && (
            <div className="rounded-xl bg-slate-900 border border-slate-800 p-3 space-y-2 text-[11px] font-mono">
              <div className="text-slate-400">$ g++ {triageFixed ? '-fsanitize=address -g' : '-O2'} main.cpp &amp;&amp; ./app</div>
              {!triageFixed ? (
                <div className="p-2 rounded bg-rose-950/60 border border-rose-500/50 text-rose-200 leading-relaxed">
                  [通常ビルド] 正常終了に見えて別メモリを破壊中 (サイレント・コラプション)
                </div>
              ) : (
                <div className="p-2 rounded bg-emerald-950/60 border border-emerald-500/50 text-emerald-200 leading-relaxed">
                  ERROR: AddressSanitizer: heap-buffer-overflow on main.cpp:14 (原因行を0.1秒で特定!)
                </div>
              )}
              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setTriageFixed((v) => !v)}
                  className="px-2.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-bold cursor-pointer"
                >
                  {triageFixed ? '通常ビルドに戻す' : '▶ ASanを有効にして即特定'}
                </button>
                <Link to="/chapter/9/" className="text-sky-300 hover:underline font-bold">
                  ASan解説へ →
                </Link>
              </div>
            </div>
          )}

          {triageTab === 'jtag' && (
            <div className="rounded-xl bg-slate-900 border border-slate-800 p-3 space-y-2 text-[11px] font-mono">
              <div className="text-slate-400">観測手段: {triageFixed ? 'ロジアナ / SWO (非侵襲プローブ)' : 'JTAGブレーク / printf'}</div>
              {!triageFixed ? (
                <div className="p-2 rounded bg-amber-950/60 border border-amber-500/50 text-amber-200 leading-relaxed">
                  ハイゼンバグ発生！デバッガを繋ぐとウェイトが変わりバグが消滅します
                </div>
              ) : (
                <div className="p-2 rounded bg-emerald-950/60 border border-emerald-500/50 text-emerald-200 leading-relaxed">
                  非侵襲観測OK！時間ズレ 0ns で I2C 波形欠落＆割り込み競合を捕捉
                </div>
              )}
              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setTriageFixed((v) => !v)}
                  className="px-2.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-bold cursor-pointer"
                >
                  {triageFixed ? 'JTAG停止状態に戻す' : '▶ ロジアナで外から覗く'}
                </button>
                <Link to="/appendix/jtag-ice-debug/" className="text-sky-300 hover:underline font-bold">
                  JTAG切り分け術へ →
                </Link>
              </div>
            </div>
          )}

          {triageTab === 'crlf' && (
            <div className="rounded-xl bg-slate-900 border border-slate-800 p-3 space-y-2 text-[11px] font-mono">
              <div className="text-slate-400">先頭Hex: {triageFixed ? '23 21 2F 62 69 ... 0A (LF)' : 'EF BB BF 23 21 ... 0D 0A (BOM+CRLF)'}</div>
              {!triageFixed ? (
                <div className="p-2 rounded bg-rose-950/60 border border-rose-500/50 text-rose-200 leading-relaxed">
                  bash: ./deploy.sh: /bin/bash^M: bad interpreter (Linuxで実行不能!)
                </div>
              ) : (
                <div className="p-2 rounded bg-emerald-950/60 border border-emerald-500/50 text-emerald-200 leading-relaxed">
                  dos2unix &amp; BOM除去完了 → #!/bin/bash 正常起動 (Exit 0)
                </div>
              )}
              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setTriageFixed((v) => !v)}
                  className="px-2.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-bold cursor-pointer"
                >
                  {triageFixed ? 'Windows形式に戻す' : '▶ LF・BOMなしへ一発変換'}
                </button>
                <Link to="/appendix/binary-endian-crlf-tools/" className="text-sky-300 hover:underline font-bold">
                  Hex/CRLF対策へ →
                </Link>
              </div>
            </div>
          )}

          <div className="pt-1 border-t border-slate-800 flex flex-wrap gap-1.5 text-[11px]">
            {featuredColumns.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-sky-700 text-slate-300 hover:text-white border border-slate-800 transition-colors"
              >
                {item.shortTitle} →
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* メイン：カテゴリ切替・検索付きコラムハブ */}
      <section id="column-hub" style={{ scrollMarginTop: '72px' }} className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              目的・技術別にコラムを探す（全{AUTO_COLUMNS.length}本）
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">{activeCategoryObj.description}</p>
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="キーワード検索 (例: ASan, CMake)"
              aria-label="コラムを検索"
              className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 focus:border-cyan-500 focus:outline-none rounded-xl text-slate-900 placeholder:text-slate-500 shadow-2xs"
            />
          </div>
        </div>

        {/* カテゴリタブ */}
        <div className="flex flex-wrap gap-2">
          {AUTO_CATEGORIES.map((cat) => {
            const count = cat.id === 'all' ? AUTO_COLUMNS.length : AUTO_COLUMNS.filter((c) => c.category === cat.id).length;
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer flex items-center gap-1.5 ${
                  active
                    ? 'bg-cyan-600 text-white border-cyan-600 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-300 hover:border-cyan-400 hover:text-cyan-900'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[11px] px-1.5 py-0.2 rounded-full font-mono ${
                    active ? 'bg-cyan-700 text-cyan-50' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* コラム一覧グリッド */}
        {filteredColumns.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-2">
            <p className="text-sm font-bold text-slate-800">条件に一致するコラムが見つかりませんでした。</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                handleCategoryChange('all');
              }}
              className="text-xs font-bold text-cyan-700 underline cursor-pointer"
            >
              絞り込みをリセットして全{AUTO_COLUMNS.length}本を表示する
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredColumns.map((item) => {
              const cat = AUTO_CATEGORIES.find((c) => c.id === item.category);
              return (
                <Link
                  key={item.id}
                  to={item.path}
                  className="group bg-white border border-slate-200/90 hover:border-cyan-500 rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between gap-3 shadow-xs hover:shadow-lg hover:-translate-y-0.5 transition-all"
                >
                  <div className="space-y-3">
                    <AutoVisualPreview id={item.id} />

                    <div className="space-y-1.5 px-0.5">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-sky-50 text-sky-900 border border-sky-200">
                          {cat?.shortLabel}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-500">
                          <Clock size={12} /> 約{item.readMinutes}分
                        </span>
                      </div>
                      <h3 className="text-base font-black text-slate-900 group-hover:text-cyan-700 transition-colors leading-snug">
                        {item.shortTitle}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">{item.summary}</p>
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2 px-0.5">
                    <div className="flex flex-wrap gap-1">
                      {item.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs font-extrabold text-cyan-700 group-hover:translate-x-0.5 transition-transform whitespace-nowrap shrink-0">
                      図解を見る →
                    </span>
                  </div>
                </Link>
              );
            })}
            {activeCategory === 'all' && !query.trim() && (
              <a
                href="/column/#shorts"
                className="group bg-gradient-to-br from-slate-900 via-cyan-950 to-slate-900 border border-cyan-500/40 hover:border-cyan-400 rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between gap-3 shadow-xs hover:shadow-lg hover:-translate-y-0.5 transition-all text-white"
              >
                <div className="space-y-3">
                  <div className="h-32 w-full rounded-xl border border-cyan-500/40 bg-slate-950/80 flex flex-col items-center justify-center gap-2 p-3 text-center">
                    <div className="w-11 h-11 rounded-full bg-cyan-400/20 border border-cyan-300/60 flex items-center justify-center text-cyan-300 group-hover:scale-110 transition-transform anim-pulse-glow">
                      <Play size={20} fill="currentColor" />
                    </div>
                    <div className="font-mono text-xs font-bold text-cyan-200">
                      1分図解 YouTube Shorts × 16本
                    </div>
                  </div>
                  <div className="space-y-1.5 px-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-cyan-500/20 text-cyan-300 border border-cyan-400/40">
                        動画＆横断コラム
                      </span>
                      <span className="text-[11px] font-mono text-cyan-300">1分で体感</span>
                    </div>
                    <h3 className="text-base font-black text-white group-hover:text-cyan-300 transition-colors leading-snug">
                      1分アニメでサクッと理解（Shorts 一覧）
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                      文字を読む前に、まずは Linux / C++ / 開発ツールの 1 分図解動画と横断コラムで全体像を掴めます。
                    </p>
                  </div>
                </div>
                <div className="pt-2.5 border-t border-slate-800 flex items-center justify-between gap-2 px-0.5">
                  <span className="text-[10px] font-mono text-cyan-300">クリックでそのまま再生可</span>
                  <span className="text-xs font-extrabold text-cyan-300 group-hover:translate-x-0.5 transition-transform whitespace-nowrap shrink-0">
                    一覧を開く →
                  </span>
                </div>
              </a>
            )}
          </div>
        )}
      </section>

      {/* 補助ツール：ブラウザ対話ターミナルの案内（控えめ配置） */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
            <Terminal size={15} className="text-cyan-700" />
            <span>補助ツール：ブラウザ対話コマンド練習（第1〜5・9章）</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            ローカルに Docker や Linux がない場合でも、CMake / GoogleTest / pytest / Valgrind のコマンド流れを疑似端末で試せます。
          </p>
        </div>
        <button
          type="button"
          onClick={() => openLab(1)}
          className="shrink-0 bg-white hover:bg-cyan-50 text-cyan-900 border border-cyan-300 font-bold px-4 py-2 rounded-xl text-xs transition cursor-pointer whitespace-nowrap"
        >
          対話ラボを開く →
        </button>
      </div>

      {/* 関連技術コラム（/column/） */}
      <div className="bg-emerald-50/80 border border-emerald-200 rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h3 className="text-sm sm:text-base font-extrabold text-emerald-950">あわせて読める横断トラブル解決コラム（/column/）</h3>
          <a href="/column/#cat=devtools" className="text-xs font-bold text-emerald-700 hover:underline">
            全14本を見る →
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
          <a href="/column/cmake-target-link-libraries-modern/" className="p-3 rounded-xl bg-white border border-emerald-200 hover:border-emerald-400 font-bold text-slate-800 block transition">
            モダンCMake：PUBLIC / PRIVATE / INTERFACE 設計 →
          </a>
          <a href="/column/cpp-undefined-reference-cmake/" className="p-3 rounded-xl bg-white border border-emerald-200 hover:border-emerald-400 font-bold text-slate-800 block transition">
            C++ undefined reference の原因5パターンとCMake解決 →
          </a>
          <a href="/column/git-rebase-vs-merge-conflict/" className="p-3 rounded-xl bg-white border border-emerald-200 hover:border-emerald-400 font-bold text-slate-800 block transition">
            git merge vs rebase 違いと安全コンフリクト解消 →
          </a>
          <a href="/column/utf8-bom-garbled-shift-jis/" className="p-3 rounded-xl bg-white border border-emerald-200 hover:border-emerald-400 font-bold text-slate-800 block transition">
            UTF-8 BOMあり/なし違いと文字化け対策比較 →
          </a>
        </div>
      </div>

      {/* 推奨書籍＆検証環境 */}
      <NewsletterSection />
    </div>
  );
}
