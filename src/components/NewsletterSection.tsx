import React, { useState } from 'react';
import { ExternalLink, ShoppingCart, GraduationCap, HelpCircle } from 'lucide-react';
import { AFFILIATE_ITEMS, AUTO_RECOMMENDED_PRODUCTS } from '../data/newsletterAndAffiliate';
import { AffiliateProductCard } from './AffiliateProductCard';

export const NewsletterSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'books' | 'services'>('books');

  return (
    <details
      id="auto-books"
      style={{ scrollMarginTop: '76px' }}
      className="mt-6 rounded-2xl border border-slate-200 bg-white/85 px-4 py-3 shadow-2xs group"
    >
      <summary className="cursor-pointer list-none select-none flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <HelpCircle className="w-4 h-4 text-amber-600 shrink-0" />
          <span className="text-xs sm:text-sm font-bold text-slate-700 truncate">
            書籍・検証環境サポート（CMake / Docker / CI・Linux実機）を見る [PR]
          </span>
        </div>
        <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200 shrink-0">開く ▼</span>
      </summary>
    <section
      className="mt-4 pt-4 border-t border-slate-200/80 space-y-5"
      aria-label="学習補助サポートと推奨開発自動化教材"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 font-mono">
            <HelpCircle className="w-3.5 h-3.5 text-amber-600" />
            <span>Recommended Books & Dev Environments [PR]</span>
          </div>
          <h3 className="text-base sm:text-lg font-black text-slate-900">
            書籍・検証環境サポート（CMake / Docker / CI・Linux実機）[PR]
          </h3>
        </div>

        <div className="flex bg-slate-100 p-1 rounded-xl gap-1 shrink-0 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setActiveTab('books')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'books' ? 'bg-white text-amber-800 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ShoppingCart className="w-3.5 h-3.5 text-amber-600" />
            <span>推奨書籍・教材</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('services')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'services' ? 'bg-white text-amber-800 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5 text-amber-600" />
            <span>検証VPS・技術キャリア</span>
          </button>
        </div>
      </div>

      {activeTab === 'books' && (
        <div className="space-y-3">
          <p className="text-xs text-slate-600">
            CMake・Docker・pytest によるテスト自動化を体系的に深めたい方向けの定番書籍です。（※Amazon・楽天アフィリエイト広告を含みます）
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {AUTO_RECOMMENDED_PRODUCTS.map((prod) => (
              <AffiliateProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </div>
      )}

      {activeTab === 'services' && (
        <div className="space-y-3">
          <p className="text-xs text-slate-600">
            CI/CD・Linux コンテナ検証環境や技術キャリア向けの提携サービスです。（※A8.net アフィリエイト広告を含みます）
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {AFFILIATE_ITEMS.map((service) => (
              <div
                key={service.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between shadow-xs hover:border-amber-400 hover:shadow-md transition-all group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-mono font-bold tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                      PR
                    </span>
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                      {service.badge}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-slate-900 group-hover:text-amber-700 transition-colors mb-1.5">
                    {service.name}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed mb-3">{service.description}</p>
                  <div className="text-xs bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-slate-700">
                    <span className="font-bold block text-xs text-slate-800 mb-0.5">活用ポイント:</span>
                    {service.recommendPoint}
                  </div>
                </div>

                <div className="pt-4 mt-3 border-t border-slate-100 flex items-center justify-between">
                  {service.priceNote && (
                    <span className="text-xs font-mono font-bold text-rose-600">{service.priceNote}</span>
                  )}
                  <a
                    href={service.linkUrl}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    data-affiliate-slot="auto-newsletter"
                    data-a8-program={service.a8ProgramId || service.id}
                    className="ml-auto inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow-xs hover:shadow transition-all cursor-pointer font-mono"
                  >
                    <span>{service.officialAnchorText || '公式サイトを見る'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                {service.trackingPixelUrl && (
                  <img
                    src={service.trackingPixelUrl}
                    width="1"
                    height="1"
                    alt=""
                    className="hidden"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
    </details>
  );
};
