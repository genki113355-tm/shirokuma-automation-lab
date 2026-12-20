import { ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-100 border-t border-slate-200 text-slate-600 py-12 px-6 shrink-0 w-full">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* Brand & Ecosystem */}
        <div className="space-y-4">
          <h3 className="text-slate-900 font-bold text-base mb-2 flex items-center gap-2">
            <img src="/images/characters/shirokuma_sensei.webp" alt="シロクマ先生" width={24} height={24} className="w-6 h-6 rounded-full object-cover border border-cyan-400/50 inline-block" />
            <span>シロクマ技術学習エコシステム</span>
          </h3>
          <p className="text-sm leading-relaxed text-slate-600">
            C++開発者のための、基礎から応用・自動化までを網羅する実践的な学習プラットフォーム群です。
          </p>
          <ul className="space-y-2.5 mt-4 text-sm font-medium">
            <li>
              <a href="/" className="text-slate-900 font-bold hover:text-cyan-700 transition-colors flex items-center gap-2">
                <ExternalLink size={14} className="text-cyan-600" /> シロクマ技術総合ポータル (全ラボ統括)
              </a>
            </li>
            <li>
              <a href="/cpp/" className="text-slate-700 hover:text-cyan-700 transition-colors flex items-center gap-2">
                <ExternalLink size={14} className="text-cyan-600" /> シロクマC++ラボ (コア設計)
              </a>
            </li>
            <li>
              <a href="/qt/" className="text-slate-700 hover:text-emerald-700 transition-colors flex items-center gap-2">
                <ExternalLink size={14} className="text-emerald-600" /> シロクマQt×C++ラボ (GUI開発)
              </a>
            </li>
            <li>
              <a href="/sonar/" className="text-slate-700 hover:text-blue-700 transition-colors flex items-center gap-2">
                <ExternalLink size={14} className="text-blue-600" /> 水中音響・ソナー技術入門 (ドメイン応用)
              </a>
            </li>
            <li>
              <a href="/nw/" className="text-slate-700 hover:text-sky-700 transition-colors flex items-center gap-2">
                <ExternalLink size={14} className="text-sky-600" /> ネットワーク技術＆新試験ラボ (NW・実務)
              </a>
            </li>
            <li>
              <a href="/ai-passport/" className="text-slate-700 hover:text-purple-700 transition-colors flex items-center gap-2">
                <ExternalLink size={14} className="text-purple-600" /> AIパスポートラボ (生成AI対策)
              </a>
            </li>
            <li>
              <a href="/es/" className="text-slate-700 hover:text-teal-700 transition-colors flex items-center gap-2">
                <ExternalLink size={14} className="text-teal-600" /> 組込みES対策ラボ (RTOS / マイコン)
              </a>
            </li>
            <li>
              <a href="/linux/" className="text-slate-700 hover:text-orange-700 transition-colors flex items-center gap-2">
                <ExternalLink size={14} className="text-orange-600" /> シロクマLinux実践ラボ (LinuC / Git)
              </a>
            </li>
            <li>
              <a href="/sonarsim/" className="text-slate-700 hover:text-cyan-700 transition-colors flex items-center gap-2">
                <ExternalLink size={14} className="text-cyan-600" /> シロクマTech 動画講座・SonarSim (MIT配布)
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/@sonarsim-lab" target="_blank" rel="noopener noreferrer" className="text-slate-700 hover:text-rose-600 transition-colors flex items-center gap-2">
                <ExternalLink size={14} className="text-rose-600" /> YouTube｜シロクマTech
              </a>
            </li>
            <li>
              <a href="https://x.com/shirokuma_tech" target="_blank" rel="noopener noreferrer" className="text-slate-700 hover:text-sky-700 transition-colors flex items-center gap-2">
                <ExternalLink size={14} className="text-sky-600" /> 𝕏 @shirokuma_tech
              </a>
            </li>
          </ul>
        </div>

        {/* E-E-A-T Info */}
        <div className="space-y-4">
          <h3 className="text-slate-900 font-bold text-base mb-2">運営者情報・監修</h3>
          <div className="text-sm space-y-2 text-slate-600">
            <p><strong className="text-slate-900 font-semibold">運営チーム:</strong> シロクマ技術開発室</p>
            <p><strong className="text-slate-900 font-semibold">専門領域:</strong> 組込みLinux / C++ / Qt / 音響信号処理 (Sonar)</p>
            <p className="leading-relaxed mt-2 text-xs text-slate-600">
              実務経験に基づいた「現場で使える自動化・品質保証」のノウハウを提供しています。
            </p>
          </div>
        </div>

        {/* Legal & Contact */}
        <div className="space-y-4">
          <h3 className="text-slate-900 font-bold text-base mb-2">法的情報・お問い合わせ</h3>
          <ul className="text-sm space-y-2 text-slate-700 font-medium">
            <li><a href="/privacy/" className="hover:text-cyan-700 hover:underline transition-colors">プライバシーポリシー</a></li>
            <li><a href="/privacy/" className="hover:text-cyan-700 hover:underline transition-colors">免責事項</a></li>
            <li><a href="/privacy/" className="hover:text-cyan-700 hover:underline transition-colors">運営者情報・お問い合わせ</a></li>
          </ul>
          <p className="text-xs text-slate-600 mt-6">
            © {new Date().getFullYear()} Shirokuma Auto C++ Lab. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
