import type { TabId } from '../types';
import { Icon } from './Icon';

interface BottomNavProps {
  activeTab: TabId;
  onNavigate: (tab: TabId) => void;
}

const NAV_ITEMS: { id: TabId; label: string; icon: string; raised?: boolean }[] = [
  { id: 'home', label: '首頁', icon: 'home' },
  { id: 'explore', label: '探索', icon: 'explore' },
  { id: 'upload', label: '上傳', icon: 'add_a_photo', raised: true },
  { id: 'community', label: '交流', icon: 'forum' },
  { id: 'profile', label: '我的', icon: 'person' },
];

export function BottomNav({ activeTab, onNavigate }: BottomNavProps) {
  return (
    <nav
      aria-label="主要導覽"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 max-w-lg mx-auto bg-light-surface-container-lowest/95 backdrop-blur-md border-t border-light-outline-variant px-2 py-2 shadow-md"
    >
      <div className="grid grid-cols-5 items-end">
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          if (item.raised) {
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className="flex flex-col items-center justify-center gap-1 -mt-5 text-light-primary cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-full"
              >
                <span className="w-12 h-12 rounded-full bg-light-primary hover:bg-light-primary-container active:scale-95 transition-transform duration-150 text-light-on-primary shadow-md border-4 border-light-surface flex items-center justify-center">
                  <Icon name={item.icon} filled={isActive} className="text-[22px]" />
                </span>
                <span className="text-label-md whitespace-nowrap">{item.label}</span>
              </button>
            );
          }

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-1 py-1 min-h-[44px] cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-lg ${
                isActive
                  ? 'text-light-primary'
                  : 'text-light-on-surface-variant hover:text-light-primary'
              }`}
            >
              <Icon name={item.icon} filled={isActive} className="text-[22px]" />
              <span className="text-label-md whitespace-nowrap">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
