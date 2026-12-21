import { useState } from 'react';
import { NewsletterSection } from './NewsletterSection';
import { Link } from 'react-router-dom';
import { ArrowRight, Terminal, BookOpen, Bug, TestTube, Box, GitBranch, Workflow, Rocket, CheckCircle2, Play } from 'lucide-react';
import { useLab } from '../contexts/LabContext';

const CI_PREVIEW_STAGES = [
  {
    id: 'cmake',
    label: 'CMake+CTest',
    cmd: 'cmake -B build && ctest --test-dir build --output-on-failure',
    steps: [
      '[CMAKE] Configuring Release targets + gtest_discover_tests',
      '[BUILD] Compiled core_lib.a & sonar_tests in 1.4s',
      '[CTEST] 12/12 tests passed (0.08s)',
    ],
    summary: '✓ Makefile手書き卒業：1コマンドで全ビルド＆並列テスト',
  },
  {
    id: 'gtest',
    label: 'GoogleTest',
    cmd: './build/sonar_tests --gtest_filter=SignalTest.*',
    steps: [
      '[ RUN      ] SignalTest.FloatingPointNearExpectation',
      '[       OK ] SignalTest.FloatingPointNearExpectation (0 ms)',
      '[  PASSED  ] 8 tests from 2 parameterized suites (TEST_P)',
    ],
    summary: '✓ EXPECT_NEAR と TEST_P で数値計算の境界を網羅検証',
  },
  {
    id: 'asan',
    label: 'ASan+LSan',
    cmd: 'g++ -fsanitize=address,undefined -g main.cpp && ./a.out',
    steps: [
      '[ASAN] Shadow memory initialized (stack/heap/UAF guard)',
      '[LSAN] Checking heap allocations at process exit...',
      '[SAFE] Zero buffer overflows or memory leaks detected',
    ],
    summary: '✓ 本番障害前にUse-After-Free・メモリリークをCIで即死検知',
  },
  {
    id: 'actions',
    label: 'GitHub Actions',
    cmd: 'git push origin main',
    steps: [
      '[DOCKER] ubuntu:24.04 cached layer restored (0.9s)',
      '[PYTEST] 24 pybind11 boundary cases verified',
      '[GATE] PR merge check passed (build + gtest + ASan)',
    ],
    summary: '✓ Pushと同時にDocker・CMake・ASanを自動判定',
  },
] as const;

export default function TopPage() {
  const { openLab } = useLab();
  const [activeStageId, setActiveStageId] = useState<(typeof CI_PREVIEW_STAGES)[number]['id']>('cmake');
  const currentStage = CI_PREVIEW_STAGES.find((s) => s.id === activeStageId) || CI_PREVIEW_STAGES[0];

  return (
    <div className="w-full min-w-0 shrink-0 p-3 sm:p-5 md:p-6 lg:p-7 max-w-[1600px] mx-auto space-y-6 md:space-y-10 pb-16 overflow-x-clip">
      
      {/* Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center bg-gradient-to-br from-sky-100/90 via-cyan-50/70 to-white p-4 sm:p-6 md:p-7 lg:p-8 rounded-2xl md:rounded-3xl border border-sky-200/80 shadow-lg gap-5 md:gap-7 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 md:w-96 h-64 md:h-96 bg-cyan-500/10 blur-[80px] md:blur-[100px] rounded-full pointer-events-none"></div>
        
        {/* 左：タイトルと価値提案＋即断導線 */}
        <div className="lg:col-span-7 w-full space-y-3 md:space-y-4 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 bg-cyan-100 border border-cyan-300 px-3 py-1 rounded-full text-cyan-900 text-xs font-bold shadow-xs max-w-full">
              <Rocket size={14} className="shrink-0 text-cyan-700" />
              <span className="leading-snug">シロクマC++開発自動化ラボ • 実務ビルド・CI/CD実践</span>
            </div>
            <h1
              className="text-2xl sm:text-3xl lg:text-4xl xl:text-[42px] font-black text-slate-900 leading-[1.2] tracking-tight"
              style={{ wordBreak: 'auto-phrase' }}
            >
              C++のビルドとテストを、<span className="text-cyan-700">全自動化する。</span>
            </h1>
          </div>

          <p className="text-slate-800 text-xs sm:text-base font-medium leading-relaxed max-w-2xl">
            「私のPCでは動いたのに」「毎回テストが手動で辛い」を卒業。<strong>CMake / GoogleTest / Python (pytest) / AddressSanitizer / Docker / GitHub Actions</strong> まで、実務の自動化パイプラインを1コマンドずつ手を動かして習得します。
          </p>

          {/* ファーストビュー CTA */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-0.5">
            <Link
              to="/chapter/1/"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-black px-5 sm:px-6 py-3 rounded-xl text-sm sm:text-base shadow-lg shadow-cyan-600/25 transition-all hover:-translate-y-0.5 active:scale-95"
            >
              <span>第1章から学ぶ（無料）</span>
              <ArrowRight size={18} />
            </Link>
            <button
              type="button"
              onClick={openLab}
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-sky-50 text-cyan-900 border-2 border-cyan-300 hover:border-cyan-400 font-bold px-4 sm:px-5 py-3 rounded-xl text-sm sm:text-base shadow-sm transition-all active:scale-95 cursor-pointer"
            >
              <Play size={16} fill="currentColor" className="text-cyan-700 shrink-0" />
              <span>対話ターミナルを試す</span>
            </button>
          </div>

          {/* すぐ使える逆引き・主要トピック直行バー */}
          <div className="pt-1">
            <span className="block text-xs font-mono font-bold text-slate-700 mb-1.5">知りたい技術からすぐ開始：</span>
            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              <Link to="/chapter/3/" className="px-3 py-1.5 rounded-lg bg-white hover:bg-cyan-50 text-slate-800 hover:text-cyan-900 border border-slate-300 hover:border-cyan-400 shadow-2xs transition">
                Chap 3: CMake＋CTest統合
              </Link>
              <Link to="/appendix/googletest/" className="px-3 py-1.5 rounded-lg bg-cyan-50/90 hover:bg-cyan-100 text-cyan-950 border border-cyan-300 hover:border-cyan-500 shadow-2xs transition">
                付録: GoogleTest逆引き
              </Link>
              <Link to="/chapter/9/" className="px-3 py-1.5 rounded-lg bg-white hover:bg-cyan-50 text-slate-800 hover:text-cyan-900 border border-slate-300 hover:border-cyan-400 shadow-2xs transition">
                Chap 9: ASanメモリ検知
              </Link>
              <Link to="/chapter/10/" className="px-3 py-1.5 rounded-lg bg-white hover:bg-cyan-50 text-slate-800 hover:text-cyan-900 border border-slate-300 hover:border-cyan-400 shadow-2xs transition">
                Chap 10: GitHub Actions
              </Link>
            </div>
          </div>
        </div>

        {/* 右：1クリック切替できるインタラクティブ CI パイプラインプレビュー */}
        <div className="lg:col-span-5 w-full relative z-10 flex flex-col gap-3">
          <div className="w-full rounded-2xl bg-[#0d1117] border border-slate-700 shadow-2xl overflow-hidden font-mono text-xs sm:text-sm">
            <div className="flex items-center justify-between px-3.5 py-2 bg-[#161b22] border-b border-slate-700 gap-2">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="ml-1.5 text-slate-200 font-bold text-xs">MISSION: CI/CD体験プレビュー</span>
              </div>
              <button
                type="button"
                onClick={openLab}
                className="text-[11px] px-2.5 py-1 rounded-md bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-400/40 font-bold cursor-pointer transition whitespace-nowrap"
              >
                ラボで実操作 →
              </button>
            </div>

            {/* ステージ切替タブ */}
            <div className="flex flex-wrap gap-1.5 px-3.5 pt-2.5 pb-1.5 bg-[#0f1621] border-b border-slate-800">
              {CI_PREVIEW_STAGES.map((stage) => {
                const active = stage.id === activeStageId;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActiveStageId(stage.id)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition cursor-pointer ${
                      active
                        ? 'bg-cyan-500 text-slate-950 shadow-xs'
                        : 'bg-slate-800/90 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700'
                    }`}
                  >
                    {stage.label}
                  </button>
                );
              })}
            </div>

            <div className="p-3.5 space-y-2 text-slate-100">
              <div className="flex items-start gap-2 bg-slate-900/90 px-2.5 py-1.5 rounded-lg border border-slate-800">
                <span className="text-emerald-400 shrink-0">$</span>
                <span className="text-cyan-200 break-all text-xs">{currentStage.cmd}</span>
              </div>

              <div className="pt-1 border-l-2 border-slate-700 pl-3 ml-0.5 space-y-1 text-xs">
                {currentStage.steps.map((line, i) => (
                  <div key={i} className="flex items-start gap-2 text-slate-200 leading-snug">
                    <CheckCircle2 size={13} className="text-emerald-400 shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </div>
                ))}
              </div>

              <div className="text-emerald-300 font-bold text-xs pt-2 border-t border-slate-800 leading-snug">
                {currentStage.summary}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* What we automate Section */}
      <div className="space-y-6 sm:space-y-10 relative z-10">
        <div className="text-center space-y-3 sm:space-y-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight">このサイトで実現できる「自動化」</h2>
          <p className="text-slate-600 text-sm sm:text-base md:text-lg">C++の面倒な作業を、様々なツールを組み合わせて効率化します。</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <AutomationCard 
            icon={<Box size={28} />}
            title="ビルド環境の自動化"
            tech="Docker / CMake"
            description="「私のPCでは動くのに...」をなくすため、Dockerでコンパイル環境をパッケージ化。全員が同じ環境で一瞬でビルドできるようにします。"
          />
          <AutomationCard 
            icon={<TestTube size={28} />}
            title="単体テストの自動化"
            tech="Google Test / CTest"
            description="手動でポチポチ確認する時代は終わり。テストコードを書き、CMakeと連携してコマンド一発で全機能を検証する基盤を作ります。"
          />
          <AutomationCard 
            icon={<GitBranch size={28} />}
            title="ビルド・検査の自動化"
            tech="GitHub Actions"
            description="コードをPushするだけで、クラウド上で全自動でビルドとテストを実行。バグが混入した瞬間に検知できるCI/CDパイプラインを構築します。"
          />
          <AutomationCard 
            icon={<Bug size={28} />}
            title="メモリ漏れ検知の自動化"
            tech="AddressSanitizer"
            description="C++最大の敵であるメモリリークや不正アクセス。コンパイラの機能を使って、実行時に自動でバグをあぶり出します。"
          />
          <AutomationCard 
            icon={<Terminal size={28} />}
            title="ローカル作業の自動化"
            tech="Bash スクリプト"
            description="長くて複雑なビルドコマンドや、テストの繰り返し実行。強力なシェルスクリプトを書き、コマンド一発で作業を終わらせます。"
          />
          <AutomationCard 
            icon={<Workflow size={28} />}
            title="実機テストの自動化"
            tech="UDP / HILシミュレーション"
            description="ハードウェアが手元になくても大丈夫。ネットワーク通信を模倣し、PC上だけで組み込み処理やソナーロジックを検証します。"
          />
        </div>

        {/* 付録・逆引き実践リファレンス バナー */}
        <div className="mt-8 bg-gradient-to-r from-sky-50 via-cyan-50 to-white border border-sky-300 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-2 text-center md:text-left">
            <span className="bg-cyan-100 text-cyan-900 border border-cyan-300 text-xs px-2.5 py-0.5 rounded-full font-bold">
              開発者向け逆引き実践ガイド
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center justify-center md:justify-start gap-2">
              <BookOpen className="text-cyan-600" size={24} />
              【付録】GoogleTest 逆引き実践リファレンス
            </h3>
            <p className="text-slate-700 text-sm max-w-2xl leading-relaxed">
              EXPECT vs ASSERT の使い分け、フィクスチャ（TEST_F）、パラメータ化テスト（TEST_P）、例外テスト、コマンドライン引数（--gtest_filter）など、実務で必須のGoogleTest全構文を網羅整理！
            </p>
          </div>
          <Link
            to="/appendix/googletest/"
            className="shrink-0 bg-cyan-600 hover:bg-cyan-500 text-white font-bold px-6 py-3.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-sm sm:text-base group"
          >
            リファレンスを読む ➔
          </Link>
        </div>

        <div className="flex justify-center mt-8 sm:mt-10 pb-2">
          <Link to="/chapter/1/" className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-black px-8 sm:px-12 py-4 sm:py-5 rounded-2xl text-base sm:text-xl transition-all hover:-translate-y-0.5 shadow-lg shadow-cyan-600/25 w-full sm:w-auto">
            自動化チュートリアルを始める <ArrowRight size={22} />
          </Link>
        </div>
      </div>

      {/* Sister Sites Navigation（折りたたみ可能） */}
      <details className="bg-white/95 rounded-2xl p-4 sm:p-6 border border-sky-200/80 shadow-md relative overflow-hidden group">
        <summary className="cursor-pointer list-none select-none flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="inline-block bg-cyan-100 border border-cyan-300 text-cyan-900 text-xs px-3 py-0.5 rounded-full font-bold">
              姉妹サイト（全4ラボ連携）
            </span>
            <span className="text-base sm:text-lg font-black text-slate-900">
              目的に合わせた他ラボ・学習ルートを見る
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-800 bg-cyan-50 px-3 py-1 rounded-lg border border-cyan-200 shrink-0 self-start sm:self-auto">
            <span>開く</span>
            <span className="group-open:rotate-180 transition-transform">▼</span>
          </span>
        </summary>

        <div className="relative z-10 space-y-5 mt-5 pt-5 border-t border-slate-200">
          <p className="text-slate-600 text-sm leading-relaxed">
            当サイト（自動化ラボ）は、シロクマ技術学習エコシステムの「STEP 2」にあたります。C++の設計基礎、GUI開発、音響応用も横断して学べます。
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <a href="/cpp/" className="block group/card">
              <div className="bg-slate-50 hover:bg-white p-5 rounded-xl border border-slate-200 transition-all group-hover/card:border-cyan-300 group-hover/card:shadow-md h-full flex flex-col justify-between">
                <div>
                  <div className="text-cyan-800 text-xs sm:text-sm font-bold mb-2">STEP 1: 設計のコア技術を学ぶ</div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover/card:text-cyan-700 transition-colors">シロクマC++ラボ</h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    インベーダーゲーム開発を通じて、オブジェクト指向やモダンC++の設計力とアルゴリズム実装基盤を体系的に習得。
                  </p>
                </div>
                <div className="mt-4 text-xs font-mono text-cyan-700 font-bold flex items-center gap-1">
                  <span>サイトを見る</span> <span>➔</span>
                </div>
              </div>
            </a>

            <div className="bg-cyan-50/80 p-5 rounded-xl border-2 border-cyan-400 relative h-full flex flex-col justify-between shadow-sm">
              <div className="absolute -top-3 -right-2 sm:-right-3 bg-cyan-600 text-white text-xs font-black px-3 py-0.5 rounded-full shadow-md">現在地</div>
              <div>
                <div className="text-cyan-900 text-xs sm:text-sm font-bold mb-2">STEP 2: 実務・自動化で使いこなす</div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">シロクマC++開発自動化ラボ</h3>
                <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">
                  Python/Docker/CMake/CIを活用し、泥臭い手動ビルドやテストを完全自動化。開発者のための効率化エコシステムを構築します。
                </p>
              </div>
              <div className="mt-4 text-xs font-mono text-cyan-800 font-bold">
                <span>当メディアで学習中</span>
              </div>
            </div>

            <a href="/qt/" className="block group/card">
              <div className="bg-slate-50 hover:bg-white p-5 rounded-xl border border-slate-200 transition-all group-hover/card:border-emerald-300 group-hover/card:shadow-md h-full flex flex-col justify-between">
                <div>
                  <div className="text-emerald-800 text-xs sm:text-sm font-bold mb-2">STEP 3: Linux GUI・リアルタイム計器</div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover/card:text-emerald-700 transition-colors">シロクマQt×C++ラボ</h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    Qtフレームワークを活用し、Linux環境で動くプロ仕様のHMIやリアルタイム計器GUIダッシュボードを創り出します。
                  </p>
                </div>
                <div className="mt-4 text-xs font-mono text-emerald-700 font-bold flex items-center gap-1">
                  <span>サイトを見る</span> <span>➔</span>
                </div>
              </div>
            </a>

            <a href="/sonar/" className="block group/card">
              <div className="bg-slate-50 hover:bg-white p-5 rounded-xl border border-slate-200 transition-all group-hover/card:border-blue-300 group-hover/card:shadow-md h-full flex flex-col justify-between">
                <div>
                  <div className="text-blue-800 text-xs sm:text-sm font-bold mb-2">STEP 4: ドメイン応用・音響信号処理</div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover/card:text-blue-700 transition-colors">水中音響・ソナー技術入門</h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    波の物理、FFT、LOFAR・DEMON信号処理など、C++の高速計算力を活かす水中音響工学の世界を探求。
                  </p>
                </div>
                <div className="mt-4 text-xs font-mono text-blue-700 font-bold flex items-center gap-1">
                  <span>サイトを見る</span> <span>➔</span>
                </div>
              </div>
            </a>
          </div>
        </div>
      </details>

      {/* 関連技術コラム（CMake・Git・文字コード・Tera Term） */}
      <div className="bg-emerald-50/80 border border-emerald-200 rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h3 className="text-sm sm:text-base font-extrabold text-emerald-950">あわせて読める実務エラー解決コラム（/column/）</h3>
          <a href="/column/#cat=devtools" className="text-xs font-bold text-emerald-700 hover:underline">一覧を見る →</a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
          <a href="/column/cmake-target-link-libraries-modern/" className="p-3 rounded-xl bg-white border border-emerald-200 hover:border-emerald-400 font-bold text-slate-800 block transition">モダンCMake：PUBLIC / PRIVATE / INTERFACE 設計 →</a>
          <a href="/column/git-rebase-vs-merge-conflict/" className="p-3 rounded-xl bg-white border border-emerald-200 hover:border-emerald-400 font-bold text-slate-800 block transition">git merge vs rebase 違いと安全コンフリクト解消 →</a>
          <a href="/column/utf8-bom-garbled-shift-jis/" className="p-3 rounded-xl bg-white border border-emerald-200 hover:border-emerald-400 font-bold text-slate-800 block transition">UTF-8 BOMあり/なし違いと文字化け対策比較 →</a>
          <a href="/column/teraterm-serial-baudrate-garbled-log/" className="p-3 rounded-xl bg-white border border-emerald-200 hover:border-emerald-400 font-bold text-slate-800 block transition">Tera Term シリアル文字化け4原因と自動ログ設定 →</a>
        </div>
      </div>

      {/* メルマガ＆開発自動化教材セクション */}
      <NewsletterSection />

    </div>
  );
}

function AutomationCard({ icon, title, tech, description }: { icon: React.ReactNode, title: string, tech: string, description: string }) {
  return (
    <div className="bg-white/95 p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-sky-200/80 hover:border-cyan-400 hover:shadow-lg transition-all group shadow-sm">
      <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
        <div className="p-2.5 sm:p-3 bg-cyan-50 border border-cyan-200 rounded-lg text-cyan-700 group-hover:text-white group-hover:bg-cyan-600 transition-colors shrink-0">
          {icon}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">{title}</h3>
          <span className="text-xs font-bold text-cyan-900 bg-cyan-100 border border-cyan-200 px-2 py-0.5 rounded inline-block mt-1">{tech}</span>
        </div>
      </div>
      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
}
