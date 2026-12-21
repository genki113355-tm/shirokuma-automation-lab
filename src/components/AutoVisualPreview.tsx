import React from 'react';

interface AutoVisualPreviewProps {
  id: string;
}

function StageShell({
  label,
  tag,
  accent = '#38bdf8',
  children,
}: {
  label: string;
  tag: string;
  accent?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="relative h-32 w-full rounded-xl overflow-hidden border border-slate-700/80 bg-[#0b1220] select-none"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.06) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}
    >
      <div className="flex items-center justify-between px-2.5 py-1.5 bg-slate-900/90 border-b border-slate-800 text-[10px] font-mono">
        <span className="flex items-center gap-1.5 text-slate-300 font-bold truncate">
          <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: accent }} />
          <span className="truncate">{label}</span>
        </span>
        <span
          className="px-1.5 py-0.5 rounded text-[9px] font-extrabold shrink-0"
          style={{ color: accent, background: 'rgba(15,23,42,0.9)', border: `1px solid ${accent}44` }}
        >
          {tag}
        </span>
      </div>
      <div className="h-[calc(100%-26px)] w-full flex items-center justify-center px-3 py-2">{children}</div>
    </div>
  );
}

export const AutoVisualPreview: React.FC<AutoVisualPreviewProps> = ({ id }) => {
  switch (id) {
    case 'googletest':
      return (
        <StageShell label="gtest --gtest_filter=*" tag="4 TESTS PASS" accent="#34d399">
          <div className="w-full space-y-1.5 font-mono text-[10px]">
            {[
              { name: 'EXPECT_NEAR(0.1+0.2, 0.3)', cls: 'anim-bar-race-1' },
              { name: 'TEST_F(SensorFixture, Init)', cls: 'anim-bar-race-2' },
              { name: 'TEST_P(BoundarySuite, Cases)', cls: 'anim-bar-race-3' },
            ].map((row) => (
              <div key={row.name} className="flex items-center gap-2 bg-slate-900/80 border border-emerald-500/30 rounded px-2 py-1">
                <span className="text-emerald-400 font-black shrink-0">[ OK ]</span>
                <span className="text-slate-200 truncate flex-1">{row.name}</span>
                <span className={`w-8 h-1.5 rounded-full bg-emerald-400 shrink-0 ${row.cls}`} />
              </div>
            ))}
          </div>
        </StageShell>
      );

    case 'ctest':
      return (
        <StageShell label="ctest -j4 --output-on-failure" tag="4x PARALLEL" accent="#38bdf8">
          <div className="w-full space-y-1.5 font-mono text-[10px]">
            {[
              { label: 'Core#1', color: 'bg-sky-400', cls: 'anim-bar-race-1' },
              { label: 'Core#2', color: 'bg-cyan-400', cls: 'anim-bar-race-2' },
              { label: 'Core#3', color: 'bg-emerald-400', cls: 'anim-bar-race-3' },
            ].map((lane) => (
              <div key={lane.label} className="flex items-center gap-2">
                <span className="text-slate-400 w-11 shrink-0">{lane.label}</span>
                <div className="flex-1 h-3 rounded bg-slate-800 overflow-hidden p-0.5 border border-slate-700">
                  <div className={`h-full rounded-sm ${lane.color} ${lane.cls}`} />
                </div>
                <span className="text-emerald-300 font-bold shrink-0">PASS</span>
              </div>
            ))}
          </div>
        </StageShell>
      );

    case 'chap9':
      return (
        <StageShell label="-fsanitize=address,undefined" tag="LEAK / OOB CATCH" accent="#fb7185">
          <div className="w-full flex flex-col gap-2 font-mono text-[10px]">
            <div className="grid grid-cols-5 gap-1">
              {['[0]', '[1]', '[2]', '[3]', 'RED!'].map((cell, i) => (
                <div
                  key={cell}
                  className={`py-1.5 text-center rounded border font-bold ${
                    i === 4
                      ? 'bg-rose-500/25 border-rose-400 text-rose-200 anim-pulse-glow'
                      : 'bg-slate-800 border-slate-600 text-slate-200'
                  }`}
                >
                  {cell}
                </div>
              ))}
            </div>
            <div className="text-center text-rose-300 bg-rose-950/60 border border-rose-500/40 rounded py-0.5 font-bold">
              ASan: heap-buffer-overflow を即座に特定!
            </div>
          </div>
        </StageShell>
      );

    case 'jtag-ice-debug':
      return (
        <StageShell label="SWD / JTAG Hardware Probe" tag="WATCHPOINT" accent="#a78bfa">
          <div className="w-full flex items-center justify-between gap-2 font-mono text-[10px]">
            <div className="px-2.5 py-2 rounded-lg bg-violet-950/70 border border-violet-400/50 text-violet-200 text-center">
              <div className="font-black">ICE Probe</div>
              <div className="text-[9px] text-violet-300">SWDIO/CLK</div>
            </div>
            <svg viewBox="0 0 80 24" className="w-16 h-6 shrink-0">
              <line x1="2" y1="12" x2="78" y2="12" stroke="#a78bfa" strokeWidth="2.5" className="anim-auto-flow" />
              <circle cx="40" cy="12" r="4" fill="#c4b5fd" className="anim-pulse-glow" />
            </svg>
            <div className="px-2.5 py-2 rounded-lg bg-slate-800 border border-amber-400/60 text-amber-200 text-center anim-pulse-glow">
              <div className="font-black">MCU Core</div>
              <div className="text-[9px] text-amber-300">BP#1 Halt</div>
            </div>
          </div>
        </StageShell>
      );

    case 'oscilloscope-logic-analyzer':
      return (
        <StageShell label="Analog (Scope) vs Digital (Logic)" tag="LIVE WAVE" accent="#22d3ee">
          <svg viewBox="0 0 240 76" className="w-full h-full">
            <text x="4" y="14" fill="#38bdf8" fontSize="9" fontFamily="monospace" fontWeight="bold">
              CH1: アナログ (リンギング観測)
            </text>
            <g className="anim-wave-slide">
              <path
                d="M 0 28 Q 12 10 24 28 T 48 28 T 72 28 T 96 28 T 120 28 T 144 28 T 168 28 T 192 28 T 216 28 T 240 28 T 264 28 T 288 28"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2.2"
              />
            </g>
            <text x="4" y="50" fill="#34d399" fontSize="9" fontFamily="monospace" fontWeight="bold">
              D0: 論理デコード (0x55 UART)
            </text>
            <g className="anim-wave-slide">
              <path
                d="M 0 68 H 16 V 54 H 32 V 68 H 48 V 54 H 64 V 68 H 80 V 54 H 96 V 68 H 112 V 54 H 128 V 68 H 144 V 54 H 160 V 68 H 176 V 54 H 192 V 68 H 208 V 54 H 224 V 68 H 240 V 54 H 256 V 68 H 272 V 54 H 288"
                fill="none"
                stroke="#34d399"
                strokeWidth="2.2"
              />
            </g>
          </svg>
        </StageShell>
      );

    case 'binary-endian-crlf-tools':
      return (
        <StageShell label="0x12345678 / 0D 0A (CRLF)" tag="BYTE SWAP" accent="#fbbf24">
          <div className="w-full space-y-2 font-mono text-[10px]">
            <div className="flex items-center justify-center gap-1.5">
              <span className="px-2 py-1 rounded bg-sky-500/20 border border-sky-400 text-sky-200 font-black anim-flip-l">
                12 34
              </span>
              <span className="text-amber-300 font-black">⇄</span>
              <span className="px-2 py-1 rounded bg-amber-500/20 border border-amber-400 text-amber-200 font-black anim-flip-r">
                78 56
              </span>
              <span className="px-2 py-1 rounded bg-rose-500/20 border border-rose-400 text-rose-200 font-bold">
                0D 0A
              </span>
            </div>
            <div className="text-center text-slate-300 text-[9.5px]">
              Little Endian 逆順 ＆ CRLF 改行ズレを Hex で発見
            </div>
          </div>
        </StageShell>
      );

    case 'chap10':
      return (
        <StageShell label=".github/workflows/ci.yml" tag="ON: PUSH" accent="#34d399">
          <div className="w-full flex items-center justify-between gap-1 font-mono text-[10px]">
            {['Build', 'CTest', 'ASan'].map((step, idx) => (
              <React.Fragment key={step}>
                <div className="px-2.5 py-2 rounded-lg bg-emerald-950/70 border border-emerald-400/60 text-emerald-200 font-bold text-center anim-pulse-glow">
                  ✓ {step}
                </div>
                {idx < 2 && (
                  <svg viewBox="0 0 28 16" className="w-6 h-4 shrink-0">
                    <line x1="0" y1="8" x2="28" y2="8" stroke="#34d399" strokeWidth="2.5" className="anim-auto-flow" />
                  </svg>
                )}
              </React.Fragment>
            ))}
          </div>
        </StageShell>
      );

    case 'chap3':
      return (
        <StageShell label="target_link_libraries()" tag="TARGET GRAPH" accent="#38bdf8">
          <div className="w-full flex items-center justify-between gap-1 font-mono text-[10px]">
            <div className="px-2 py-1.5 rounded bg-sky-950/80 border border-sky-400 text-sky-200 font-bold">libcore</div>
            <svg viewBox="0 0 32 16" className="w-7 h-4 shrink-0">
              <line x1="0" y1="8" x2="32" y2="8" stroke="#38bdf8" strokeWidth="2" className="anim-auto-flow" />
            </svg>
            <div className="px-2 py-1.5 rounded bg-indigo-950/80 border border-indigo-400 text-indigo-200 font-bold">app_test</div>
            <svg viewBox="0 0 32 16" className="w-7 h-4 shrink-0">
              <line x1="0" y1="8" x2="32" y2="8" stroke="#34d399" strokeWidth="2" className="anim-auto-flow" />
            </svg>
            <div className="px-2 py-1.5 rounded bg-emerald-950/80 border border-emerald-400 text-emerald-200 font-bold">CTest</div>
          </div>
        </StageShell>
      );

    case 'chap4':
      return (
        <StageShell label="ISensor Interface (Mock)" tag="LOOSE COUPLE" accent="#38bdf8">
          <div className="w-full flex items-center justify-center gap-2 font-mono text-[10px]">
            <div className="px-2.5 py-2 rounded-lg bg-amber-950/60 border border-amber-400/70 text-amber-200 font-bold text-center">
              MockSensor
            </div>
            <span className="text-cyan-300 font-black text-sm anim-packet-x">⇒</span>
            <div className="px-2.5 py-2 rounded-lg bg-sky-950/70 border border-sky-400/70 text-sky-200 font-bold text-center">
              Logic Class
            </div>
          </div>
        </StageShell>
      );

    case 'chap2':
      return (
        <StageShell label="Dockerfile + docker-compose" tag="SAME ENV" accent="#60a5fa">
          <div className="w-full max-w-[210px] space-y-1 font-mono text-[9.5px]">
            <div className="px-2.5 py-1 rounded bg-blue-500/20 border border-blue-400/60 text-blue-200 text-center font-bold anim-bar-race-1">
              Layer 3: /workspace マウント
            </div>
            <div className="px-2.5 py-1 rounded bg-cyan-500/20 border border-cyan-400/60 text-cyan-200 text-center font-bold anim-bar-race-2">
              Layer 2: gcc + cmake + gtest
            </div>
            <div className="px-2.5 py-1 rounded bg-slate-800 border border-slate-600 text-slate-300 text-center font-bold">
              Base: Ubuntu 24.04 LTS
            </div>
          </div>
        </StageShell>
      );

    case 'chap8':
      return (
        <StageShell label="set -euo pipefail" tag="FAIL GUARD" accent="#f59e0b">
          <div className="w-full flex items-center justify-between gap-1.5 font-mono text-[10px]">
            <div className="px-2 py-1.5 rounded bg-slate-800 border border-slate-600 text-slate-200">sweep.sh</div>
            <span className="text-amber-300 font-bold">2&gt;&amp;1</span>
            <div className="px-2 py-1.5 rounded bg-rose-500/20 border border-rose-400 text-rose-200 font-black anim-pulse-glow">
              ERR=1 即停止!
            </div>
          </div>
        </StageShell>
      );

    case 'chap5':
      return (
        <StageShell label="PYBIND11_MODULE(engine, m)" tag="C++ ⇄ PY" accent="#34d399">
          <div className="w-full flex items-center justify-center gap-3 font-mono text-[10px]">
            <div className="px-2.5 py-2 rounded-lg bg-sky-950/80 border border-sky-400 text-sky-200 font-black">C++ .so</div>
            <div className="flex flex-col items-center">
              <span className="text-emerald-300 font-black anim-packet-x">●</span>
              <span className="text-[9px] text-slate-400">bind</span>
            </div>
            <div className="px-2.5 py-2 rounded-lg bg-amber-950/70 border border-amber-400 text-amber-200 font-black">Python</div>
          </div>
        </StageShell>
      );

    case 'chap6':
      return (
        <StageShell label="py::array_t<double> zero-copy" tag="0 COPY RAM" accent="#22d3ee">
          <div className="w-full flex flex-col items-center gap-1.5 font-mono text-[10px]">
            <div className="flex items-center gap-4 text-[9.5px] font-bold">
              <span className="text-amber-300">NumPy ndarray</span>
              <span className="text-cyan-300">⇄ 同一ポインタ参照 ⇄</span>
              <span className="text-sky-300">C++ Span</span>
            </div>
            <div className="w-full max-w-[230px] grid grid-cols-6 gap-1">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-5 rounded bg-cyan-500/20 border border-cyan-400/70 flex items-center justify-center text-[9px] text-cyan-200 font-bold">
                  [{i}]
                </div>
              ))}
            </div>
          </div>
        </StageShell>
      );

    case 'chap7':
      return (
        <StageShell label="pytest × Matplotlib (Agg)" tag="AUTO PLOT" accent="#fb7185">
          <svg viewBox="0 0 220 72" className="w-full h-full">
            <line x1="16" y1="24" x2="206" y2="24" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="4 4" />
            <text x="142" y="18" fill="#fda4af" fontSize="8.5" fontFamily="monospace">RMSE 上限</text>
            <polyline points="20,56 54,48 88,52 122,42 156,14 190,46" fill="none" stroke="#38bdf8" strokeWidth="2.2" />
            <circle cx="156" cy="14" r="5" fill="#fb7185" className="anim-pulse-glow" />
            <text x="164" y="14" fill="#fda4af" fontSize="8.5" fontFamily="monospace">FAIL保存!</text>
          </svg>
        </StageShell>
      );

    case 'chap11':
      return (
        <StageShell label="Python UDP Mock → C++ HIL" tag="SIL / HIL" accent="#38bdf8">
          <div className="w-full flex items-center justify-center gap-2 font-mono text-[10px]">
            <div className="px-2 py-2 rounded-lg bg-amber-950/70 border border-amber-400 text-amber-200 font-bold text-center">
              疑似センサ
            </div>
            <div className="flex flex-col items-center">
              <span className="text-sky-300 font-black anim-packet-x">UDP ▶</span>
            </div>
            <div className="px-2 py-2 rounded-lg bg-emerald-950/70 border border-emerald-400 text-emerald-200 font-bold text-center">
              C++ 制御器
            </div>
          </div>
        </StageShell>
      );

    case 'chap1':
      return (
        <StageShell label="2-Layer Test Architecture" tag="OVERVIEW" accent="#34d399">
          <div className="w-full max-w-[215px] space-y-1.5 font-mono text-[10px]">
            <div className="mx-auto w-3/4 py-1 px-2 rounded bg-amber-500/20 border border-amber-400 text-amber-200 text-center font-bold">
              上層: pytest (シナリオ / HIL)
            </div>
            <div className="w-full py-1 px-2 rounded bg-emerald-500/20 border border-emerald-400 text-emerald-200 text-center font-bold anim-pulse-glow">
              下層: GoogleTest (高速単体 ms)
            </div>
          </div>
        </StageShell>
      );

    case 'chap12':
    default:
      return (
        <StageShell label="Standard C++ Auto Template" tag="READY TREE" accent="#38bdf8">
          <div className="w-full font-mono text-[10px] space-y-1 text-slate-200">
            <div className="flex items-center justify-between px-2 py-0.5 rounded bg-slate-800/90 border border-slate-700">
              <span>├─ CMakePresets.json</span>
              <span className="text-emerald-400 font-bold">✓</span>
            </div>
            <div className="flex items-center justify-between px-2 py-0.5 rounded bg-slate-800/90 border border-slate-700">
              <span>├─ Dockerfile / tests/</span>
              <span className="text-emerald-400 font-bold">✓</span>
            </div>
            <div className="flex items-center justify-between px-2 py-0.5 rounded bg-slate-800/90 border border-slate-700">
              <span>└─ .github/workflows/ci.yml</span>
              <span className="text-sky-400 font-bold">CI</span>
            </div>
          </div>
        </StageShell>
      );
  }
};
