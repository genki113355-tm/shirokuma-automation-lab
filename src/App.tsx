import { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Footer from './components/Footer';
import { ArcticBackground } from './components/ArcticBackground';
import { LabProvider } from './contexts/LabContext';
import TopPage from './components/TopPage';

// Code Splitting: 詳細章・ラボモーダルのみ遅延読み込み（トップ初期描画CLSを防止）
const ChapterContent = lazy(() => import('./components/ChapterContent'));
const AppendixContent = lazy(() => import('./components/AppendixContent'));
const CodeLab = lazy(() => import('./components/CodeLab'));

// ローディングフォールバックUI
const PageLoader = () => (
  <div className="flex-1 flex items-center justify-center min-h-[75vh]">
    <div className="flex flex-col items-center gap-4">
      <div className="w-8 h-8 border-4 border-cyan-200 border-t-cyan-600 rounded-full animate-spin"></div>
      <div className="text-cyan-800 font-bold font-mono text-sm animate-pulse">LOADING MODULE...</div>
    </div>
  </div>
);

const CanonicalSync = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    const clean = pathname.replace(/\/+$/, '');
    const norm = clean ? `${clean}/` : '/';
    const canonicalUrl = `https://shirokuma-tech.jp/auto${norm}`;
    const link = document.querySelector('link[rel="canonical"]');
    if (link) link.setAttribute('href', canonicalUrl);
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', canonicalUrl);
  }, [pathname]);
  return null;
};

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isSubdirectory = window.location.pathname.startsWith('/auto');
  const basename = isSubdirectory ? '/auto' : '/';

  return (
    <LabProvider>
      <Router basename={basename}>
        <CanonicalSync />
        <div className="flex h-screen overflow-hidden bg-[#f8fafc] text-slate-800 font-sans relative">
          <ArcticBackground />
          <Sidebar isOpen={isMobileMenuOpen} setIsOpen={setIsMobileMenuOpen} />
          <div className="flex-1 flex flex-col h-screen overflow-hidden relative min-w-0 z-10">
            {/* subtle background glow */}
            <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-900/20 blur-[120px] pointer-events-none"></div>
            
            <Header toggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />
            
            <main className="flex-1 min-w-0 w-full overflow-y-auto overflow-x-hidden relative z-0 flex flex-col justify-between">
              <div className="flex-none w-full min-w-0">
                <Suspense fallback={<PageLoader />}>
                  <Routes>
                    <Route path="/" element={<TopPage />} />
                    <Route path="/lab/*" element={<TopPage />} />
                    <Route path="/chapter/:id" element={<ChapterContent />} />
                    <Route path="/appendix/:id" element={<AppendixContent />} />
                    <Route path="*" element={<TopPage />} />
                  </Routes>
                </Suspense>
                <Suspense fallback={null}>
                  <CodeLab />
                </Suspense>
              </div>
              <Footer />
            </main>
          </div>
        </div>
      </Router>
    </LabProvider>
  );
}

export default App;
