import { useCallback, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { Header } from './components/Header';
import { Toast } from './components/Toast';
import { AppProvider } from './context/AppContext';
import { CommunityScreen } from './screens/CommunityScreen';
import { ExploreScreen } from './screens/ExploreScreen';
import { HomeScreen } from './screens/HomeScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { UploadScreen } from './screens/UploadScreen';
import type { FriesShop, TabId } from './types';

function FriesClubShell() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [prefillShop, setPrefillShop] = useState<FriesShop | null>(null);
  const [selectedShopId, setSelectedShopId] = useState<string | null>(null);

  const navigate = useCallback((tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectShop = useCallback(
    (shop: FriesShop) => {
      setSelectedShopId(shop.id);
      navigate('explore');
    },
    [navigate]
  );

  const handleReviewShop = useCallback(
    (shop: FriesShop) => {
      setPrefillShop(shop);
      navigate('upload');
    },
    [navigate]
  );

  const clearPrefill = useCallback(() => {
    setPrefillShop(null);
  }, []);

  const clearSelectedShop = useCallback(() => {
    setSelectedShopId(null);
  }, []);

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col pb-24 lg:pb-10">
      <Header activeTab={activeTab} onNavigate={navigate} />

      <main className="flex-1 w-full">
        {activeTab === 'home' && (
          <HomeScreen onNavigate={navigate} onSelectShop={handleSelectShop} />
        )}
        {activeTab === 'explore' && (
          <ExploreScreen
            initialShopId={selectedShopId}
            onClearInitialShop={clearSelectedShop}
            onReviewShop={handleReviewShop}
          />
        )}
        {activeTab === 'upload' && (
          <UploadScreen
            prefillShop={prefillShop}
            onClearPrefill={clearPrefill}
            onPublished={() => navigate('home')}
          />
        )}
        {activeTab === 'community' && <CommunityScreen />}
        {activeTab === 'profile' && <ProfileScreen />}
      </main>

      <footer className="hidden lg:block max-w-6xl w-full mx-auto px-8 pt-6 mt-8 border-t border-light-outline-variant text-label-md text-light-on-surface-variant">
        <div className="flex items-center justify-between">
          <span>© 2026 FriesClub · 薯條同好社群</span>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="hover:text-light-primary transition-colors cursor-pointer"
            >
              首頁
            </button>
            <button
              type="button"
              onClick={() => navigate('explore')}
              className="hover:text-light-primary transition-colors cursor-pointer"
            >
              探索
            </button>
            <button
              type="button"
              onClick={() => navigate('community')}
              className="hover:text-light-primary transition-colors cursor-pointer"
            >
              交流
            </button>
            <button
              type="button"
              onClick={() => navigate('profile')}
              className="hover:text-light-primary transition-colors cursor-pointer"
            >
              我的
            </button>
          </div>
        </div>
      </footer>

      <BottomNav activeTab={activeTab} onNavigate={navigate} />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <FriesClubShell />
    </AppProvider>
  );
}
