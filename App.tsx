import { useCallback, useEffect, useState } from 'react';
import { Sidebar, BottomNav, TopBar } from './components/Layout';
import { ToastProvider } from './components/ToastProvider';
import { Home } from './pages/Home';
import { Studio, type StudioTab } from './pages/Studio';
import { VideoStudio } from './pages/VideoStudio';
import { TrendingEffects } from './pages/TrendingEffects';
import { MyCreations } from './pages/MyCreations';
import { Pricing } from './pages/Pricing';
import { Profile } from './pages/Profile';
import type { Page } from './lib/pages';
import { TRENDING_EFFECTS } from './lib/content';

function readPageFromHash(): Page {
  const hash = window.location.hash.replace('#/', '');
  const valid: Page[] = ['home', 'image', 'video', 'photo', 'effects', 'creations', 'pricing', 'profile'];
  return (valid.includes(hash as Page) ? hash : 'home') as Page;
}

const MODE_PAGE: Record<StudioTab, Page> = {
  'text-to-image': 'image',
  'photo-to-image': 'photo',
  'photo-to-video': 'video',
};

function App() {
  const [page, setPage] = useState<Page>(readPageFromHash);
  const [studioTab, setStudioTab] = useState<StudioTab>('text-to-image');
  const [presetEffectId, setPresetEffectId] = useState<string | null>(null);

  useEffect(() => {
    const onHash = () => setPage(readPageFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = useCallback((p: Page) => {
    window.location.hash = `#/${p}`;
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openStudioTab = useCallback((tab: StudioTab) => {
    setStudioTab(tab);
    navigate(MODE_PAGE[tab]);
  }, [navigate]);

  const setStudioTabAndSync = useCallback((tab: StudioTab) => {
    setStudioTab(tab);
    const p = MODE_PAGE[tab];
    if (p !== page) {
      window.location.hash = `#/${p}`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [page]);

  const tryEffect = useCallback((effectId: string) => {
    const effect = TRENDING_EFFECTS.find((e) => e.id === effectId);
    const isVideo = effect?.mode === 'photo-to-video';
    setPresetEffectId(effectId);
    setStudioTab(isVideo ? 'photo-to-video' : 'photo-to-image');
    navigate(isVideo ? 'video' : 'photo');
  }, [navigate]);

  const studioProps = { tab: studioTab, onTabChange: setStudioTabAndSync, presetEffectId, navigate };

  return (
    <ToastProvider>
      <div className="min-h-screen bg-base-900 text-slate-200">
        <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
          <div className="glow-orb absolute -top-40 right-[-10%] h-96 w-96 rounded-full bg-primary-600/15" />
          <div className="glow-orb absolute bottom-[-15%] left-[-8%] h-96 w-96 rounded-full bg-accent-500/10" />
        </div>

        <Sidebar page={page} navigate={navigate} />

        <div className="relative lg:pl-64">
          <TopBar navigate={navigate} />
          <main className="pb-28 lg:pb-10">
            {page === 'home' && <Home navigate={navigate} />}
            {page === 'image' && <Studio {...studioProps} />}
            {page === 'video' && <VideoStudio navigate={navigate} />}
            {page === 'photo' && <Studio {...studioProps} />}
            {page === 'effects' && <TrendingEffects navigate={navigate} onTryEffect={tryEffect} />}
            {page === 'creations' && <MyCreations />}
            {page === 'pricing' && <Pricing />}
            {page === 'profile' && <Profile navigate={navigate} />}
          </main>

          <footer className="border-t border-white/[0.06] px-6 py-8 pb-28 text-center lg:pb-8">
            <p className="font-display text-sm font-semibold text-white">MomentMix <span className="gradient-text">AI</span></p>
            <p className="mt-1 text-xs text-slate-500">Your imagination. One click away.</p>
            <p className="mx-auto mt-3 max-w-md text-[11px] leading-relaxed text-slate-600">
              Frontend prototype with demonstration content. No AI generation, accounts or payments are connected; sample visuals are stock photography from Pexels.
            </p>
          </footer>
        </div>

        <BottomNav page={page} navigate={navigate} />
      </div>
    </ToastProvider>
  );
}

export default App;
